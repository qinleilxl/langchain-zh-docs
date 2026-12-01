---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/config"
title: "config"
qualifiedName: "langchain.agents.middleware.model_router.ModelRouterMiddleware.config"
descriptionZh: "经过校验的模型路由配置，包含候选模型和分类指令。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py#L129"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

经过校验的模型路由配置，包含候选模型和分类指令。

## 签名 {#signature}

```python
self.config = _ModelRouterConfig.model_validate({'choices': choices, 'instructions': instructions})
```
