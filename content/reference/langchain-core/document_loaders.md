---
title: "document_loaders"
kind: "module"
descriptionZh: "定义文档加载器和原始数据解析接口。"
qualifiedName: "langchain_core.document_loaders"
source: "https://reference.langchain.com/python/langchain-core/document_loaders"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义文档加载器和原始数据解析接口。

文档加载器产出 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)。一类实现直接提供文档；另一类先通过 `BlobLoader` 取得原始数据，再用 `BaseBlobParser` 解析。此模块处理文档和原始数据，不负责还原 [LangChain 序列化对象](https://reference.langchain.com/python/langchain-core/load)。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从包中的指定模块导入属性，供延迟导入使用。

## 类 {#classes}

- <span id="member-BaseBlobParser-0"></span>[`BaseBlobParser`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser)：原始数据解析器的抽象基类。
- <span id="member-BaseLoader-1"></span>[`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)：文档加载器的基类。
- <span id="member-Blob-2"></span>[`Blob`](https://reference.langchain.com/python/langchain-core/documents/base/Blob)：封装用于加载文档和处理文件的原始字节或文本。
- <span id="member-BlobLoader-3"></span>[`BlobLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders/BlobLoader)：原始数据块加载器的抽象基类。
- <span id="member-LangSmithLoader-4"></span>[`LangSmithLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader)：将 LangSmith 数据集示例加载为 `Document` 对象。

## 类型别名 {#type-aliases}

- <span id="member-PathLike-0"></span>[`PathLike`](https://reference.langchain.com/python/langchain-core/documents/base/PathLike)：用于表示文件路径的类型别名。

## 子模块 {#modules}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langchain-core/document_loaders/base)：定义文档加载器的抽象接口。
- <span id="member-blob_loaders-1"></span>[`blob_loaders`](https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders)：定义原始数据块及其惰性加载接口。
- <span id="member-langsmith-2"></span>[`langsmith`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith)：从 LangSmith 数据集加载文档。
