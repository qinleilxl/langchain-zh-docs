---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelAuthenticationError"
title: "ModelAuthenticationError"
qualifiedName: "langchain_core.exceptions.ModelAuthenticationError"
descriptionZh: "模型提供商认证失败时抛出的异常（HTTP 401）。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型提供商认证失败时抛出的异常（HTTP 401）。

应先检查提供商使用的凭据；重试同一请求不会修复认证信息。

## 签名 {#signature}

~~~python
ModelAuthenticationError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

自身没有声明新属性；可使用下列继承属性。

## 继承自 `ModelError` {#inherited-modelerror}

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)：指示重试同一模型请求是否有可能成功。
