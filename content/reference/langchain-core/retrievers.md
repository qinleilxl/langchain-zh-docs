---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/retrievers"
title: "retrievers"
qualifiedName: "langchain_core.retrievers"
descriptionZh: "用于文档检索的抽象接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/retrievers.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器接收文本**查询**并返回 `Document` 对象。检索器的适用范围比向量存储更广：它只须能返回文档，无须自己存储文档。向量存储可以作为检索器的后端，但也可使用其他类型的检索器。

## 类 {#section-classes}

- [`BaseRetriever`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever)：文档检索系统的抽象基类。

## 其他符号 {#additional-symbols}

- [`LangSmithRetrieverParams`](https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams)：用于 LangSmith 跟踪的参数。
- [`RetrieverInput`](https://reference.langchain.com/python/langchain-core/retrievers/RetrieverInput)：检索器输入类型，等同于 `str`。
- [`RetrieverLike`](https://reference.langchain.com/python/langchain-core/retrievers/RetrieverLike)：输入为文本查询、输出为文档列表的可运行对象类型。
- [`RetrieverOutput`](https://reference.langchain.com/python/langchain-core/retrievers/RetrieverOutput)：检索器输出类型，等同于 `list[Document]`。
- [`RetrieverOutputLike`](https://reference.langchain.com/python/langchain-core/retrievers/RetrieverOutputLike)：接受任意类型的输入并返回文档列表的可运行对象类型。
