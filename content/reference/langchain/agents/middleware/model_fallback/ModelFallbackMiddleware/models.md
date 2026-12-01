---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware/models"
title: "models"
qualifiedName: "langchain.agents.middleware.model_fallback.ModelFallbackMiddleware.models"
descriptionZh: "按尝试顺序保存的备用模型列表，不包含初始请求使用的主模型。构造时传入的模型名称会转换为聊天模型实例。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_fallback.py#L383"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按尝试顺序保存的备用模型列表，不包含初始请求使用的主模型。构造时传入的模型名称会转换为聊天模型实例。

## 签名 {#signature}

```python
self.models: list[BaseChatModel] = []
```
