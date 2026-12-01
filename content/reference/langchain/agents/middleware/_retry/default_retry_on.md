---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_retry/default_retry_on"
title: "default_retry_on"
qualifiedName: "langchain.agents.middleware._retry.default_retry_on"
descriptionZh: "判断默认策略是否会重试给定异常。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_retry.py#L70"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

判断默认策略是否会重试给定异常。

## 签名 {#signature}

```python
def default_retry_on(
    exc: BaseException,
) -> bool:
    ...
```

**说明：** `ModelError` 仅在其 `is_retryable` 属性为真时允许重试。其他 `Exception` 默认允许重试；仅继承自 `BaseException`、不继承自 `Exception` 的异常不会重试。

## 相关指南 {#related-docs}

- [容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance)
