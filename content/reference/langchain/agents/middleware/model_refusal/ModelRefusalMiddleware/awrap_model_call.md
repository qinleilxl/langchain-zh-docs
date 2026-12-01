---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware/awrap_model_call"
title: "awrap_model_call"
qualifiedName: "langchain.agents.middleware.model_refusal.ModelRefusalMiddleware.awrap_model_call"
descriptionZh: "检查已完成的异步模型响应是否包含拒绝内容。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_refusal.py#L66"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检查已完成的异步模型响应是否包含拒绝内容。

## 签名 {#signature}

```python
async def awrap_model_call(
    self,
    request: ModelRequest[ContextT],
    handler: Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]],
) -> ModelResponse[ResponseT]:
    ...
```
