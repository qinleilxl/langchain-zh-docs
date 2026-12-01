---
title: "BlobLoader"
kind: "class"
descriptionZh: "原始数据块加载器的抽象基类。"
qualifiedName: "langchain_core.document_loaders.blob_loaders.BlobLoader"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders/BlobLoader"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/blob_loaders.py#L19"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

原始数据块加载器的抽象基类。

实现类按一定条件从存储系统读取原始内容，并以 `Blob` 迭代器按需产出。抽象方法 `yield_blobs()` 由子类实现。

## 签名 {#signature}

~~~python
BlobLoader()
~~~

## 基类 {#extends}

`abc.ABC`

## 方法 {#methods}

- <span id="member-yield_blobs-0"></span>[`yield_blobs`](https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders/BlobLoader/yield_blobs)：按需产出封装原始数据的 `Blob`。
