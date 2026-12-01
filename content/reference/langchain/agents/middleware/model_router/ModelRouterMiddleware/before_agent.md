---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/before_agent"
title: "before_agent"
qualifiedName: "langchain.agents.middleware.model_router.ModelRouterMiddleware.before_agent"
descriptionZh: "对最新任务进行分类，并保存完整的路由结果。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py#L151"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对最新任务进行分类，并保存完整的路由结果。

## 签名 {#signature}

```python
def before_agent(
    self,
    state: _ModelRouterState,
    runtime: Runtime[ContextT],
) -> dict[str, ChoiceAnswer]:
    ...
```

## 相关指南 {#related-docs}

- [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [防护机制](https://docs.langchain.com/oss/python/langchain/guardrails)
