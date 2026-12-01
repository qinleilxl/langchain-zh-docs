---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelInvalidRequestError"
title: "ModelInvalidRequestError"
qualifiedName: "langchain_core.exceptions.ModelInvalidRequestError"
descriptionZh: "模型提供商拒绝无效请求时抛出的异常，例如 HTTP 400。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L97"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型提供商拒绝无效请求时抛出的异常，例如 HTTP 400。

应检查请求字段和提供商支持的参数，修正后再提交。

## 签名 {#signature}

~~~python
ModelInvalidRequestError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

自身没有声明新属性；可使用下列继承属性。

## 继承自 `ModelError` {#inherited-modelerror}

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)：指示重试同一模型请求是否有可能成功。
