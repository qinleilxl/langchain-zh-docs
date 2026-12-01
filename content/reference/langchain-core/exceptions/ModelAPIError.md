---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelAPIError"
title: "ModelAPIError"
qualifiedName: "langchain_core.exceptions.ModelAPIError"
descriptionZh: "模型提供商报告服务器故障时抛出的异常（HTTP 5xx）。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L111"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型提供商报告服务器故障时抛出的异常（HTTP 5xx）。

这类服务器故障可能是暂时的，因此将 `is_retryable` 设为 `True`。

## 签名 {#signature}

~~~python
ModelAPIError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

- <span id="member-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelAPIError/is_retryable)：标记此类模型调用故障可考虑重试。
