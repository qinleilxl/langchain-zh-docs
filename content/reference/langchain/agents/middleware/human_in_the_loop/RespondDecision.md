---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RespondDecision"
title: "RespondDecision"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.RespondDecision"
descriptionZh: "人工代替工具作答并跳过执行时的响应。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L152"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

人工代替工具作答并跳过执行时的响应。

适用于“询问用户”一类工具，这类工具实际依赖人工回答。系统不会执行工具，而是创建一条 `status="success"`、内容为所给 `message` 的 `ToolMessage` 并返回给模型。

## 签名 {#signature}

```python
class RespondDecision(TypedDict):
    type: Literal['respond']
    message: str
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `type` | `Literal['respond']` |
| `message` | `str` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RespondDecision/type)：人工代替工具作答时的响应类型。
- <span id="member-message-1"></span>[`message`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RespondDecision/message)：向模型返回的模拟 `ToolMessage` 的内容。
