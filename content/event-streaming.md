---
title: Event streaming
titleZh: 事件流
descriptionZh: 用统一的事件流读取智能体消息、工具调用和状态。
status: translated
source: https://docs.langchain.com/oss/python/langchain/event-streaming
---

# 事件流

> 实时传输 LangChain 智能体运行产生的更新。

LangChain 智能体基于 LangGraph，因而支持同一套流式传输机制，并提供针对智能体消息、工具调用、状态和自定义更新的投影视图。

大多数应用和前端场景建议通过 `stream_events(..., version="v3")` 使用**事件流**。它返回一个带类型化投影的运行对象，可独立读取各投影，无需手动解析流模式元组。

```py
from langchain.agents import create_agent


def get_weather(city: str) -> str:
    """Get weather for a city."""
    return f"It's always sunny in {city}!"


agent = create_agent(
    model="gpt-5-nano",
    tools=[get_weather],
)

stream = agent.stream_events({
    "messages": [{"role": "user", "content": "What is the weather in SF?"}],
}, version="v3")

for message in stream.messages:
    for delta in message.text:
        print(delta, end="", flush=True)

final_state = stream.output
```

## 可以流式传输什么 {#what-you-can-stream}

| 投影 | 用途 |
| - | - |
| `for event in stream` | 获取含完整封装的原始协议事件，可访问所有频道。 |
| `stream.messages` | 模型消息流，每次 LLM 调用对应一条流。 |
| `message.text` | 单条消息的文本增量和最终文本。 |
| `message.reasoning` | 模型对外提供推理内容时，获取推理增量。 |
| `message.tool_calls` | 工具调用的参数片段和完整的工具调用。 |
| `message.output` | 模型调用完成后的最终消息对象。 |
| `stream.values` | 智能体状态快照。 |
| `stream.output` | 智能体的最终状态。 |
| `stream.subgraphs` | 嵌套图的运行，包括子智能体和普通子图。 |
| `stream.extensions` | 自定义转换器提供的投影。 |
| `stream.tool_calls` | 工具执行的生命周期、输入、输出增量、最终输出和错误。 |

`stream.messages` 产出 `ChatModelStream` 对象。每条消息流提供 `.text`、`.reasoning`、`.tool_calls` 和 `.output`。同步投影支持迭代读取实时增量，也可读取到结束来取得最终值：用 `str(message.text)` 取得最终文本，用 `message.tool_calls.get()` 取得完整工具调用。

## 智能体消息 {#agent-messages}

想取得每次 LLM 调用的模型输出时，使用 `stream.messages`。

```py
stream = agent.stream_events(input, version="v3")

for message in stream.messages:
    print(f"[{message.node}] ", end="")
    for delta in message.text:
        print(delta, end="", flush=True)

    full_message = message.output
    usage = full_message.usage_metadata
    if usage:
        print(usage)
```

`message.output` 返回最终的 AI 消息，包括提供商专有的内容块。只需要 token 计数或其他用量元数据时，TypeScript 可使用 `message.usage`；在 Python 中，通过 `message.output.usage_metadata` 读取。

## 推理内容 {#reasoning-content}

推理内容的形式与文本内容相同，但只有所选模型会输出推理块时才可用。

```py
stream = agent.stream_events(input, version="v3")

for message in stream.messages:
    for delta in message.reasoning:
        print(f"[thinking] {delta}", end="", flush=True)

    for delta in message.text:
        print(delta, end="", flush=True)
```

模型的配置方式见[推理指南](https://docs.langchain.com/oss/python/langchain/models.md#reasoning)及所选提供商的集成页面。

## 工具调用 {#tool-calls}

工具调用有两个实用的投影：

* `message.tool_calls`：模型生成工具调用的同时，流式传输调用参数的片段。
* `stream.tool_calls`：工具开始执行后，流式传输工具执行的整个生命周期。

```py
stream = agent.stream_events(input, version="v3")

for message in stream.messages:
    for chunk in message.tool_calls:
        print(f"tool call chunk: {chunk}")

    finalized = message.tool_calls.get()
    if finalized:
        print(f"finalized tool calls: {finalized}")

for call in stream.tool_calls:
    print(f"{call.tool_name}({call.input})")
    for delta in call.output_deltas:
        print(delta, end="", flush=True)
    print(call.output, call.error)
```

`message.tool_calls` 的每个片段都是一个 `tool_call_chunk`，包含调用的 `id`、`name` 和 `args` 的新增部分。拼接各片段即可得到完整参数，调用 `message.tool_calls.get()` 则会返回解析后的工具调用。

> [!NOTE]
>
> 只在片段中包含参数增量需要 `langchain-core>=1.6.13`。较早版本的每个片段都会带上截至当前的全部参数。

## 流式读取子智能体 {#streaming-sub-agents}

一个 `create_agent` 调用另一个具名的 `create_agent` 时（通常通过包装工具），内部智能体的事件会在嵌套命名空间下传输。传给 `create_agent` 的 `name=` 是内部智能体在流中的标识，便于按智能体筛选和标记。

具名的子智能体会显示在专用投影 `stream.subagents` 中。每个引用对象会公开内部智能体的 `.messages`、`.values`、`.tool_calls` 和 `.output`，以及 `.name`（传入的 `name=`）和 `.cause`（触发子智能体的工具调用）。这里仅包含具名的 `create_agent` 运行，无需再过滤普通子图。

```py
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model


def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"


weather_agent = create_agent(
    model=init_chat_model("openai:gpt-6.1-sol"),
    tools=[get_weather],
    name="weather_agent",
)


def call_weather(query: str) -> str:
    """Query the weather agent."""
    result = weather_agent.invoke({"messages": [{"role": "user", "content": query}]})
    return result["messages"][-1].text


supervisor = create_agent(
    model=init_chat_model("openai:gpt-6.1-sol"),
    tools=[call_weather],
    name="supervisor",
)

stream = supervisor.stream_events(
    {"messages": [{"role": "user", "content": "What's the weather in Boston?"}]},
    version="v3",
)

for subagent in stream.subagents:
    print(f"{subagent.name}: ", end="")
    for message in subagent.messages:
        for token in message.text:
            print(token, end="", flush=True)
    print()
```

通过工具调用的普通 `StateGraph` 子图也会出现在 `stream.subgraphs` 上。用 `.compile(name=...)` 指定名称，就能在 `subagent.graph_name` 中取得标签。

`stream.subagents` 专用于具名的 `create_agent` 子智能体，而 `stream.subgraphs` 覆盖所有嵌套图。请根据界面需求选择。

## 状态和最终输出 {#state-and-final-output}

使用 `stream.values` 获取状态快照，使用 `stream.output` 获取最终状态。

```py
stream = agent.stream_events(input, version="v3")

for snapshot in stream.values:
    print(snapshot)

final_state = stream.output
```

## 多个投影 {#multiple-projections}

在异步代码中，可以结合 `astream_events` 和 `asyncio.gather` 并发读取多个投影：

```py
import asyncio

stream = await agent.astream_events(input, version="v3")

async def consume_messages():
    async for message in stream.messages:
        print(await message.text)

async def consume_tool_calls():
    async for call in stream.tool_calls:
        print(call.tool_name, call.input)

await asyncio.gather(consume_messages(), consume_tool_calls())
```

在同步代码中，改用 `stream.interleave(...)`：

```py
stream = agent.stream_events(input, version="v3")

for name, item in stream.interleave("messages", "tool_calls", "values"):
    if name == "messages":
        print(item.text)
    elif name == "tool_calls":
        print(item.tool_name, item.input)
    elif name == "values":
        print(item)
```

如果要访问尚未作为类型化投影公开的频道，或者检查完整的事件封装，可迭代原始协议事件：

```py
for event in stream:
    print(event["method"], event["params"]["namespace"], event["params"]["data"])
```

## 自定义更新 {#custom-updates}

当应用需要内置投影以外的信息时，例如检索进度、产物或领域专有事件，请使用自定义流转换器。

```py
stream = agent.stream_events(
    input,
    version="v3",
    transformers=[ToolActivityTransformer],
)

for activity in stream.extensions["tool_activity"]:
    print(activity)
```

### 在中间件中注册转换器 {#register-transformers-on-middleware}

> [!NOTE]
>
> 在中间件中注册转换器需要 `langchain>=1.3.2`。

中间件除了声明钩子和工具，还可声明流转换器工厂。工厂形式因编程语言而异：

在 `AgentMiddleware` 子类的 `transformers` 属性中设置一组工厂。每个工厂的签名为 `Callable[[tuple[str, ...]], StreamTransformer]`，以 `factory(scope)` 的形式调用。`scope` 是小型多路复用器的作用域元组，根级为 `()`，子图为非空元组。每次调用都返回一个新转换器，以保持子图之间的隔离。

```py
from langchain.agents import create_agent
from langchain.agents.middleware import AgentMiddleware


class ToolActivityMiddleware(AgentMiddleware):
    transformers = (ToolActivityTransformer,)


agent = create_agent(
    model="gpt-5-nano",
    tools=[get_weather],
    middleware=[ToolActivityMiddleware()],
)
```

编译时，`create_agent` 会合并中间件注册的工厂和传给其 `transformers=` 参数的工厂。编译后，图中执行顺序为：

1. 内置的 `ToolCallTransformer`。
2. 中间件注册的工厂，按中间件顺序排列。
3. 调用方通过 `create_agent` 的 `transformers=` 传入的工厂。

这样，内置的工具调用投影在读取方的转换器之前处理，调用方提供的转换器最后处理。

内置的 `PIIMiddleware` 用此钩子对流式传输的输出做 PII 脱敏。设置 `apply_to_output=True` 后，注册的转换器会在文本增量、工具调用参数、工具输出和状态快照发出前清理其中检测到的 PII。如果只在 `after_model` 对状态脱敏，`stream_events(version="v3")` 的实时读取方可能提前收到原始 PII；此转换器可避免这个问题。

```py
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware

agent = create_agent(
    model="gpt-5-nano",
    tools=[],
    middleware=[
        PIIMiddleware("email", strategy="redact", apply_to_output=True),
    ],
)
```

完整配置见 [PII 检测](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#pii-detection)。

转换器接口见[构建自己的投影](https://docs.langchain.com/oss/python/langgraph/event-streaming.md#build-your-own-projection)。

## 相关文档 {#related}

* [流式传输](https://docs.langchain.com/oss/python/langchain/streaming.md)：底层 Pregel 流模式。
* [构建自己的投影](https://docs.langchain.com/oss/python/langgraph/event-streaming.md#build-your-own-projection)：编写应用专用的投影。
* [前端流式传输模式](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)：用流式状态构建界面的用例。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/event-streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
