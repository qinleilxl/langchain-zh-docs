---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router/_ModelRouterConfig/choices"
title: "choices"
qualifiedName: "langchain.agents.middleware.model_router._ModelRouterConfig.choices"
descriptionZh: "按路由标签索引的候选项映射，至少要包含一个 `ModelChoice`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py#L51"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按路由标签索引的候选项映射，至少要包含一个 `ModelChoice`。

## 签名 {#signature}

```python
choices: dict[str, ModelChoice] = Field(min_length=1)
```
