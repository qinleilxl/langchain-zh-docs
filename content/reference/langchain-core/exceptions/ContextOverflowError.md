---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ContextOverflowError"
title: "ContextOverflowError"
qualifiedName: "langchain_core.exceptions.ContextOverflowError"
descriptionZh: "模型输入超出上下文上限时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L129"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型输入超出上下文上限时抛出的异常。

当输入词元数超过聊天模型支持的最大上下文窗口时，可抛出此异常。应缩短输入或使用能容纳该输入的模型。

## 签名 {#signature}

~~~python
ContextOverflowError(*args: object)
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 属性 {#properties}

自身没有声明新属性；可使用下列继承属性。

## 继承自 `ModelError` {#inherited-modelerror}

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)：指示重试同一模型请求是否有可能成功。
