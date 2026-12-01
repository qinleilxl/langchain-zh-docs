---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware/edits"
title: "edits"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEditingMiddleware.edits"
descriptionZh: "依次应用的上下文编辑策略。未提供策略或提供空序列时，使用一个默认的 `ClearToolUsesEdit`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L229"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

依次应用的上下文编辑策略。未提供策略或提供空序列时，使用一个默认的 `ClearToolUsesEdit`。

## 签名 {#signature}

```python
self.edits: list[ContextEdit] = list(edits or (ClearToolUsesEdit(),))
```
