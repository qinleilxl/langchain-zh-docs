---
title: "langsmith"
kind: "module"
descriptionZh: "从 LangSmith 数据集加载文档。"
qualifiedName: "langchain_core.document_loaders.langsmith"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/langsmith"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/langsmith.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 LangSmith 数据集加载文档。

[`LangSmithLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader)从 LangSmith 读取数据集示例，将示例的输入转换成文档正文，并用完整的示例生成文档元数据。

## 函数 {#functions}

- <span id="member-pydantic_to_dict-0"></span>[`pydantic_to_dict`](https://reference.langchain.com/python/langchain-core/tracers/_compat/pydantic_to_dict)：将 Pydantic 模型转换为字典。

## 类 {#classes}

- <span id="member-BaseLoader-0"></span>[`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)：文档加载器的基类。
- <span id="member-Document-1"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：封装正文与元数据的文档类型。
- <span id="member-LangSmithLoader-2"></span>[`LangSmithLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader)：将 LangSmith 数据集示例加载为 `Document` 对象。
