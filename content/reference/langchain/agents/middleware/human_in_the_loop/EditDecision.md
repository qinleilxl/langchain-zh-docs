---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/EditDecision"
title: "EditDecision"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.EditDecision"
descriptionZh: "人工编辑操作时的响应。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L124"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

人工编辑操作时的响应。

## 签名 {#signature}

```python
class EditDecision(TypedDict):
    type: Literal['edit']
    edited_action: Action
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `type` | `Literal['edit']` |
| `edited_action` | `Action` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/EditDecision/type)：经人工编辑时的响应类型。
- <span id="member-edited_action-1"></span>[`edited_action`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/EditDecision/edited_action)：供智能体执行的、经人工编辑的操作。
