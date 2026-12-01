---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware/token_count_method"
title: "token_count_method"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEditingMiddleware.token_count_method"
descriptionZh: "未设置自定义计数函数时使用的 token 计数方式：`'approximate'` 使用近似计数，`'model'` 使用聊天模型提供的计数方法。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L230"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

未设置自定义计数函数时使用的 token 计数方式：`'approximate'` 使用近似计数，`'model'` 使用聊天模型提供的计数方法。

## 签名 {#signature}

```python
self.token_count_method: Literal['approximate', 'model'] = token_count_method
```
