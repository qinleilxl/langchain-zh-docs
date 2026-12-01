---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelTimeoutError"
title: "ModelTimeoutError"
qualifiedName: "langchain_core.exceptions.ModelTimeoutError"
descriptionZh: "模型请求超时时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L123"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型请求超时时抛出的异常。

`is_retryable = True` 表示重试可能成功。此标记本身不执行重试。

## 签名 {#signature}

~~~python
ModelTimeoutError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

- <span id="member-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelTimeoutError/is_retryable)：标记此类模型调用故障可考虑重试。

## 相关文档 {#related-docs}

- [模型](https://docs.langchain.com/oss/python/langchain/models)
