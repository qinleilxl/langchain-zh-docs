---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RejectDecision"
title: "RejectDecision"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.RejectDecision"
descriptionZh: "人工拒绝操作时的响应。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L137"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

人工拒绝操作时的响应。

## 签名 {#signature}

```python
class RejectDecision(TypedDict):
    type: Literal['reject']
    message: NotRequired[str]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `type` | `Literal['reject']` |
| `message` | `NotRequired[str]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RejectDecision/type)：经人工拒绝时的响应类型。
- <span id="member-message-1"></span>[`message`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RejectDecision/message)：审查者给出的拒绝理由。
