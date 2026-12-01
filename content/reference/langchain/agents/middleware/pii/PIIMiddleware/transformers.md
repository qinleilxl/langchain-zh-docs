---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/transformers"
title: "transformers"
qualifiedName: "langchain.agents.middleware.pii.PIIMiddleware.transformers"
descriptionZh: "中间件注册的流转换器。启用 `apply_to_output` 时，转换器会在事件传递给下游前对内容脱敏。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L673"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

中间件注册的流转换器。启用 `apply_to_output` 时，转换器会在事件传递给下游前对内容脱敏。

## 签名 {#signature}

```python
self.transformers = (partial(_PIIStreamTransformer, rule=self._resolved_rule),)
```
