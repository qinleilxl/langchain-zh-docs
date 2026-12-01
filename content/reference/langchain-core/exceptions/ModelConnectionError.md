---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelConnectionError"
title: "ModelConnectionError"
qualifiedName: "langchain_core.exceptions.ModelConnectionError"
descriptionZh: "无法连接到模型提供商时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L117"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

无法连接到模型提供商时抛出的异常。

连接问题可能是暂时的，因此重试同一模型请求有可能成功。

## 签名 {#signature}

~~~python
ModelConnectionError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

- <span id="member-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelConnectionError/is_retryable)：标记此类模型调用故障可考虑重试。
