---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/documents/base"
title: "base"
qualifiedName: "langchain_core.documents.base"
descriptionZh: "媒体与文档的基础类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

媒体与文档的基础类。

此模块包含面向**数据检索与处理流程**的核心抽象：

- `BaseMedia`：提供 `id` 和 `metadata` 字段的基类。
- `Blob`：用于加载原始数据（文件或二进制数据），供文档加载器使用。
- `Document`：用于检索的文本内容，适用于检索增强生成（RAG）、向量存储和语义搜索。

**不用于大语言模型的聊天消息**

这些类用于数据处理流程，而不是大语言模型的输入输出。处理聊天消息中的多模态内容（如对话中的图像或音频）时，请使用 `langchain.messages` 的内容块。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)
- <span id="member-BaseMedia-1"></span>[`BaseMedia`](https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia)：检索与数据处理流程所用内容的基类。
- <span id="member-Blob-2"></span>[`Blob`](https://reference.langchain.com/python/langchain-core/documents/base/Blob)：用于文档加载和文件处理的原始数据抽象。
- <span id="member-Document-3"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：保存一段文本及其元数据。

## 类型别名 {#type-aliases}

- <span id="member-PathLike-0"></span>[`PathLike`](https://reference.langchain.com/python/langchain-core/documents/base/PathLike)：接受字符串或 `pathlib.PurePath` 的路径类型别名。
