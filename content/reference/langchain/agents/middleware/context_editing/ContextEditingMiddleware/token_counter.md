---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware/token_counter"
title: "token_counter"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEditingMiddleware.token_counter"
descriptionZh: "可选的 token 计数函数；提供后优先使用它，而忽略 `token_count_method`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L231"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可选的 token 计数函数；提供后优先使用它，而忽略 `token_count_method`。

## 签名 {#signature}

```python
self.token_counter: TokenCounter | None = token_counter
```
