---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError"
title: "ModelRateLimitError"
qualifiedName: "langchain_core.exceptions.ModelRateLimitError"
descriptionZh: "超过模型提供商的速率限制时抛出的异常（HTTP 429）。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L105"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

超过模型提供商的速率限制时抛出的异常（HTTP 429）。

这是提供商报告的限制，不是客户端令牌桶的状态。`is_retryable = True` 表示以后重试同一请求有可能成功。

## 签名 {#signature}

~~~python
ModelRateLimitError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

- <span id="member-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError/is_retryable)：标记此类模型调用故障可考虑重试。
