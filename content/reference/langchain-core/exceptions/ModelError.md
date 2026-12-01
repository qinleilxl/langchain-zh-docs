---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelError"
title: "ModelError"
qualifiedName: "langchain_core.exceptions.ModelError"
descriptionZh: "模型调用失败的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L73"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型调用失败的基类。

不同提供商报告同类错误时，可统一捕获同一个 LangChain 异常类型。多数子类对应 HTTP 状态码；模型拒绝生成内容是例外，它可能发生在成功响应中，对应 `ModelRefusalError`。

对于 HTTP 错误，提供商集成可以抛出同时继承 LangChain 异常和 SDK 原生异常的类型，因此两套捕获方式仍可使用。

## 签名 {#signature}

~~~python
ModelError(*args: object)
~~~

## 继承关系 {#extends}

[`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)

## 属性 {#properties}

- <span id="member-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)：指示重试同一模型请求是否有可能成功。
