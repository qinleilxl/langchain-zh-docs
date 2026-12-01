---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/max_delay"
title: "max_delay"
qualifiedName: "langchain.agents.middleware.model_retry.ModelRetryMiddleware.max_delay"
descriptionZh: "对指数退避结果施加的上限，单位为秒，默认 `60.0`。启用随机抖动时，实际等待时间可能略高于该上限。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_retry.py#L175"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对指数退避结果施加的上限，单位为秒，默认 `60.0`。启用随机抖动时，实际等待时间可能略高于该上限。

## 签名 {#signature}

```python
self.max_delay = max_delay
```
