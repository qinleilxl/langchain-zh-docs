---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/retry_on"
title: "retry_on"
qualifiedName: "langchain.agents.middleware.model_retry.ModelRetryMiddleware.retry_on"
descriptionZh: "判断哪些异常可重试的条件，可以是异常类型元组或谓词。默认使用 `default_retry_on` 根据模型错误的可重试性和异常类型判断。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_retry.py#L171"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

判断哪些异常可重试的条件，可以是异常类型元组或谓词。默认使用 `default_retry_on` 根据模型错误的可重试性和异常类型判断。

## 签名 {#signature}

```python
self.retry_on = retry_on
```
