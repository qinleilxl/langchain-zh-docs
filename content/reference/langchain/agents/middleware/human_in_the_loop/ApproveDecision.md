---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ApproveDecision"
title: "ApproveDecision"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.ApproveDecision"
descriptionZh: "人工批准操作时的响应。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L117"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

人工批准操作时的响应。

## 签名 {#signature}

```python
class ApproveDecision(TypedDict):
    type: Literal['approve']
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `type` | `Literal['approve']` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ApproveDecision/type)：经人工批准时的响应类型。
