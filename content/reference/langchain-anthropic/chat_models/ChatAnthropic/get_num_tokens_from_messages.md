---
source: https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/get_num_tokens_from_messages
title: get_num_tokens_from_messages
kind: method
descriptionZh: 使用 Anthropic 的计数 API 计算消息序列的 token 数。
status: translated
qualifiedName: langchain_anthropic.chat_models.ChatAnthropic.get_num_tokens_from_messages
version: 1.7.10
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L3050
licenseSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE
---

计算输入消息序列中的 token 数。

使用 Anthropic 官方的 [token 计数 API](https://platform.claude.com/docs/en/build-with-claude/token-counting)。


## 签名 {#signature}



```python
get_num_tokens_from_messages(
    self,
    messages: list[BaseMessage],
    tools: Sequence[dict[str, Any] | type | Callable | BaseTool] | None = None,
    kwargs: Any = {},
) -> int
```


## 说明和示例 {#description}



### 基本用法



```python
from langchain_anthropic import ChatAnthropic
from langchain_core.messages import HumanMessage, SystemMessage

model = ChatAnthropic(model="claude-sonnet-4-5-20250929")

messages = [
    SystemMessage(content="You are a scientist"),
    HumanMessage(content="Hello, Claude"),
]
model.get_num_tokens_from_messages(messages)
```


```txt
14
```


### 传入工具架构



```python
from langchain_anthropic import ChatAnthropic
from langchain_core.messages import HumanMessage
from langchain_core.tools import tool

model = ChatAnthropic(model="claude-sonnet-4-5-20250929")

@tool(parse_docstring=True)
def get_weather(location: str) -> str:
    """Get the current weather in a given location

    Args:
        location: The city and state, e.g. San Francisco, CA
    """
    return "Sunny"

messages = [
    HumanMessage(content="What's the weather like in San Francisco?"),
]
model.get_num_tokens_from_messages(messages, tools=[get_weather])
```


```txt
403
```


## 参数 {#parameters}


| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| <span id="messages"></span>`messages` | `list[BaseMessage]` | 是 | 要分词并计数的输入消息。 |
| <span id="tools"></span>`tools` | `Sequence[dict[str, Any] \| type \| Callable \| BaseTool] \| None` | 否 | 如果提供，此参数是一组要转换为工具架构的 `dict`、`BaseModel`、函数或 `BaseTool` 对象。默认：`None`。 |
| <span id="kwargs"></span>`kwargs` | `Any` | 否 | 其他关键字参数会传给 Anthropic 的 `messages.count_tokens` 方法。默认：`{}`。 |


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L3050)
