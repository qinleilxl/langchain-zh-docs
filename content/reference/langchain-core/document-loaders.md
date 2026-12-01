---
title: "文档加载器"
kind: "module"
descriptionZh: "加载文档以及读取、解析原始数据的接口。"
source: "https://reference.langchain.com/python/langchain-core/document-loaders"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

可直接加载 `Document`，也可先将原始数据读取为 `Blob`，再交由解析器转换成文档。更多导出请查阅 [`langchain_core.document_loaders`](https://reference.langchain.com/python/langchain-core/document_loaders)。

## 类 {#section-classes}

- [`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)：文档加载器的基类。建议由子类实现基于生成器的 `lazy_load()`，避免将所有文档一次性读入内存。`load()` 是便捷接口，不应由子类重写。
- [`BaseBlobParser`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser)：原始数据解析器的抽象基类。将 `Blob` 中的数据解析为一个或多个 `Document` 对象。可以与不同的数据加载器组合使用，无需关心原始数据是如何读取的。
- [`BlobLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders/BlobLoader)：原始数据块加载器的抽象基类。实现按条件从存储系统读取内容，并以 `Blob` 迭代器的形式按需产出。
- [`LangSmithLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader)：将 LangSmith 数据集示例加载为 `Document` 对象。示例的输入作为文档正文，完整示例保存在元数据中，可用于构建少样本示例检索器。
