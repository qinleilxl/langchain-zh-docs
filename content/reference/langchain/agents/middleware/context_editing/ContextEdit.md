---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEdit"
title: "ContextEdit"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEdit"
descriptionZh: "描述上下文编辑策略的协议。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L44"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

描述上下文编辑策略的协议。

## 签名 {#signature}

```python
class ContextEdit(Protocol):
    ...
```

## 继承关系 {#extends}

- [`Protocol`](https://docs.python.org/3/library/typing.html#typing.Protocol)

## 方法 {#methods}

- <span id="member-apply-0"></span>[`apply()`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEdit/apply)：就地编辑消息列表。
