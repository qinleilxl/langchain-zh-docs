---
title: "BaseBlobParser"
kind: "class"
descriptionZh: "原始数据解析器的抽象基类。"
qualifiedName: "langchain_core.document_loaders.base.BaseBlobParser"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L117"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

原始数据解析器的抽象基类。

解析器将 [`Blob`](https://reference.langchain.com/python/langchain-core/documents/base/Blob) 中的原始数据转换为一个或多个 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)，可以同不同的 `BlobLoader` 组合使用，而不依赖原始数据的加载方式。

## 签名 {#signature}

~~~python
BaseBlobParser()
~~~

## 基类 {#extends}

`abc.ABC`

## 方法 {#methods}

- <span id="member-lazy_parse-0"></span>[`lazy_parse`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser/lazy_parse)：将原始数据块按需解析为文档。
- <span id="member-parse-1"></span>[`parse`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser/parse)：一次性解析原始数据块并返回文档列表。
