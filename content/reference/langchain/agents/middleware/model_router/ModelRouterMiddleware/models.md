---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/models"
title: "models"
qualifiedName: "langchain.agents.middleware.model_router.ModelRouterMiddleware.models"
descriptionZh: "按路由标签索引的聊天模型映射。实例化时会加载以字符串提供的模型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py#L132"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按路由标签索引的聊天模型映射。实例化时会加载以字符串提供的模型。

## 签名 {#signature}

```python
self.models = {route: init_chat_model(choice.model) if isinstance(choice.model, str) else choice.model for route, choice in self.config.choices.items()}
```
