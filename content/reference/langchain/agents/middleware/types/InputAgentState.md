---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/InputAgentState"
title: "InputAgentState"
qualifiedName: "langchain.agents.middleware.types.InputAgentState"
descriptionZh: "智能体的输入状态模式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L359"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体的输入状态模式。

## 签名 {#signature}

```python
class InputAgentState(TypedDict):
    messages: Required[Annotated[list[AnyMessage | dict[str, Any]], add_messages]]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `messages` | `Required[Annotated[list[AnyMessage \| dict[str, Any]], add_messages]]` |

## 属性 {#properties}

- <span id="member-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/InputAgentState/messages)：智能体的必填输入消息列表。每项可以是 `AnyMessage` 或字典；状态更新由 `add_messages` 归约器合并。
