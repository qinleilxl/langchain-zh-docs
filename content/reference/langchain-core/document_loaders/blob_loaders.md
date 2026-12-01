---
title: "blob_loaders"
kind: "module"
descriptionZh: "定义原始数据块及其惰性加载接口。"
qualifiedName: "langchain_core.document_loaders.blob_loaders"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/blob_loaders.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义原始数据块及其惰性加载接口。

`Blob` 表示待处理的原始数据；`BlobLoader` 定义如何按需产出原始数据块。这样，读取原始内容的代码可以独立于解析内容的代码，加载时默认也无需把所有内容同时读入内存。

## 类 {#classes}

- <span id="member-Blob-0"></span>[`Blob`](https://reference.langchain.com/python/langchain-core/documents/base/Blob)：封装用于加载文档和处理文件的原始字节或文本。
- <span id="member-BlobLoader-1"></span>[`BlobLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders/BlobLoader)：原始数据块加载器的抽象基类。

## 类型别名 {#type-aliases}

- <span id="member-PathLike-0"></span>[`PathLike`](https://reference.langchain.com/python/langchain-core/documents/base/PathLike)：用于表示文件路径的类型别名。
