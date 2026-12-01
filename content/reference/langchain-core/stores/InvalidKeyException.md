---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/stores/InvalidKeyException"
title: "InvalidKeyException"
qualifiedName: "langchain_core.stores.InvalidKeyException"
descriptionZh: "键无效时使用的 LangChain 异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L290"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在键无效时使用此异常，例如键包含存储后端不允许的字符。该类继承 [`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)，没有自定义构造方法，也不会自行验证键。

## 签名 {#signature}

~~~python
InvalidKeyException(*args)
~~~

构造参数沿用 Python 异常类的行为，可以传入一个描述无效键的消息。

## 继承关系 {#extends}

- [`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)
