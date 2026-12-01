---
status: translated
---

# 单元测试（Unit testing）

> 不调用 API，使用替代聊天模型和内存持久化测试 Agent 逻辑。

单元测试（Unit tests）隔离测试智能体（Agent）中小而确定的部分。把真实大语言模型（LLM）换成内存中的模拟组件（Fake，也可用作测试夹具 Fixture），就能预先指定每一步的文本、工具调用或错误。这样测试跑得快、结果可复现，也不需要 API Key 或支付请求费用。

## 模拟聊天模型（Mock chat model） {#mock-chat-model}

LangChain 提供 [`GenericFakeChatModel`](https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/GenericFakeChatModel) 来模拟模型响应。它接收一个响应迭代器，元素可以是 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 或字符串。每调用一次就取出一项，支持普通调用和流式调用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.language_models.fake_chat_models import GenericFakeChatModel
from langchain.messages import AIMessage, ToolCall

model = GenericFakeChatModel(messages=iter([
    AIMessage(content="", tool_calls=[ToolCall(name="foo", args={"bar": "baz"}, id="call_1")]),
    "bar"
]))

model.invoke("hello")
# AIMessage(content='', ..., tool_calls=[{'name': 'foo', 'args': {'bar': 'baz'}, 'id': 'call_1', 'type': 'tool_call'}])
```

再次调用模型时，它会返回迭代器中的下一项：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model.invoke("hello, again!")
# AIMessage(content='bar', ...)
```

## 用 `FakeListChatModel` 返回纯文本 {#return-plain-text-with-fakelistchatmodel}

如果测试只需要纯文本响应，用 `FakeListChatModel` 即可。它直接接收字符串列表，无需构造 `AIMessage` 对象。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.language_models import FakeListChatModel

model = FakeListChatModel(responses=["Paris", "The Eiffel Tower"])

model.invoke("What is the capital of France?")
# AIMessage(content='Paris', ...)

model.invoke("What is a famous landmark there?")
# AIMessage(content='The Eiffel Tower', ...)
```

`FakeListChatModel` 会循环返回列表中的响应，读到末尾后从第一项重新开始。需要精确控制每轮响应（例如安排 Tool call，工具调用）时，请使用 `GenericFakeChatModel`。

## 测试工具调用循环（Tool-calling loop） {#test-a-tool-calling-loop}

Agent 通常先调用工具，再用结果回答。要测试这一流程，可以为模拟模型指定两个响应：先发出工具调用，再给出最终回答。

传入工具时，[ `create_agent` ](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 会调用 `bind_tools`。由于 `GenericFakeChatModel` 没有实现这个方法，需要定义子类，使它的 `bind_tools` 直接返回模型自身。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.messages import AIMessage, HumanMessage, ToolCall
from langchain.tools import tool
from langchain_core.language_models.fake_chat_models import GenericFakeChatModel


class FakeToolCallingModel(GenericFakeChatModel):
    def bind_tools(self, tools, **kwargs):
        return self


@tool
def get_weather(city: str) -> str:
    """Get the weather for a city."""
    return f"72°F and sunny in {city}"


def test_agent_calls_tool_then_answers():
    model = FakeToolCallingModel(messages=iter([
        # Turn 1: the model calls the tool
        AIMessage(
            content="",
            tool_calls=[ToolCall(name="get_weather", args={"city": "Tokyo"}, id="call_1")],
        ),
        # Turn 2: the model answers using the tool result
        AIMessage(content="It is 72°F and sunny in Tokyo."),
    ]))
    agent = create_agent(model, tools=[get_weather])

    result = agent.invoke({"messages": [HumanMessage(content="Weather in Tokyo?")]})

    tool_call_messages = [
        m for m in result["messages"] if isinstance(m, AIMessage) and m.tool_calls
    ]
    assert len(tool_call_messages) == 1
    assert tool_call_messages[0].tool_calls[0]["name"] == "get_weather"
    assert "Tokyo" in result["messages"][-1].text
```

## 用 pytest Fixture 复用模拟模型 {#share-fake-models-with-pytest-fixtures}

若要在多条测试间复用同一套模拟模型配置，可以让 `pytest` 的 Fixture 返回模型。下面沿用上一节的 `FakeToolCallingModel` 和 `get_weather`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest
from langchain.agents import create_agent
from langchain.messages import AIMessage, HumanMessage, ToolCall


@pytest.fixture
def weather_model():
    return FakeToolCallingModel(messages=iter([
        AIMessage(
            content="",
            tool_calls=[ToolCall(name="get_weather", args={"city": "Tokyo"}, id="call_1")],
        ),
        AIMessage(content="It is 72°F and sunny in Tokyo."),
    ]))


def test_tool_is_called(weather_model):
    agent = create_agent(weather_model, tools=[get_weather])
    result = agent.invoke({"messages": [HumanMessage(content="Weather in Tokyo?")]})
    tool_call_messages = [
        m for m in result["messages"] if isinstance(m, AIMessage) and m.tool_calls
    ]
    assert tool_call_messages[0].tool_calls[0]["name"] == "get_weather"


def test_final_response(weather_model):
    agent = create_agent(weather_model, tools=[get_weather])
    result = agent.invoke({"messages": [HumanMessage(content="Weather in Tokyo?")]})
    assert "Tokyo" in result["messages"][-1].text
```

> [!NOTE]
> `GenericFakeChatModel` 从迭代器读取响应。迭代器耗尽后不能复用。请保留 Fixture 默认的 `function` 作用域，让每条测试创建一个新模型。如果改为 `module` 或 `session` 作用域，测试会共享一个迭代器，响应耗尽后，后面的测试就会失败。

## 用 `InMemorySaver` 保存检查点 {#inmemorysaver-checkpointer}

测试时可以通过 [`InMemorySaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.memory.InMemorySaver) 持久化状态。这样就能模拟多轮交互，验证依赖前序状态的行为。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import InMemorySaver
from langchain.agents import create_agent
from langchain.messages import HumanMessage

agent = create_agent(
    model,
    tools=[],
    checkpointer=InMemorySaver()
)

# First invocation
agent.invoke(
    {"messages": [HumanMessage(content="I live in Sydney, Australia")]},
    config={"configurable": {"thread_id": "session-1"}}
)

# Second invocation: the first message is persisted (Sydney location), so the model returns GMT+10 time
agent.invoke(
    {"messages": [HumanMessage(content="What's my local time?")]},
    config={"configurable": {"thread_id": "session-1"}}
)
```

## 下一步（Next steps） {#next-steps}

参阅[集成测试（Integration testing）](/oss/python/langchain/test/integration-testing)，了解如何用真实的模型服务商 API 测试 Agent。

如需让 Agent 实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/unit-testing.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
