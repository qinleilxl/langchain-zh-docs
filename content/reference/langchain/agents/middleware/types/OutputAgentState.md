---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState"
title: "OutputAgentState"
qualifiedName: "langchain.agents.middleware.types.OutputAgentState"
descriptionZh: "智能体的输出状态模式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L365"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体的输出状态模式。

## 签名 {#signature}

```python
class OutputAgentState(TypedDict, Generic[ResponseT]):
    messages: Required[Annotated[list[AnyMessage], add_messages]]
    structured_response: NotRequired[ResponseT]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)
- `Generic[ResponseT]`

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `messages` | `Required[Annotated[list[AnyMessage], add_messages]]` |
| `structured_response` | `NotRequired[ResponseT]` |

## 属性 {#properties}

- <span id="member-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState/messages)：智能体的必填输出消息列表。各项为 `AnyMessage`，状态更新通过 `add_messages` 归约器合并。
- <span id="member-structured_response-1"></span>[`structured_response`](https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState/structured_response)：智能体输出中的可选结构化响应字段，类型为 `ResponseT`。该键可以不存在。
