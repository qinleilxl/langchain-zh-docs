---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base"
title: "base"
qualifiedName: "langchain_core.vectorstores.base"
descriptionZh: "向量存储保存嵌入后的数据，并提供向量搜索。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向量存储保存嵌入后的数据，并提供向量搜索。

存储和搜索非结构化数据的一种常见做法是：先将数据转换为嵌入向量并存入向量存储，再将查询转换为向量，检索与查询向量最相似的数据。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/vectorstores/base/logger)：由 `logging.getLogger(__name__)` 获取的模块日志记录器。
- <span id="member-VST-1"></span>[`VST`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VST)：绑定到 `VectorStore` 的类型变量，用于表达构造方法返回的具体向量存储类型。

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)

## 类 {#classes}

- <span id="member-Document-0"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：保存一段文本及其元数据。
- <span id="member-Embeddings-1"></span>[`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings)
- <span id="member-BaseRetriever-2"></span>[`BaseRetriever`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever)：文档检索系统的抽象基类。
- <span id="member-LangSmithRetrieverParams-3"></span>[`LangSmithRetrieverParams`](https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams)：用于 LangSmith 跟踪的参数。
- <span id="member-AsyncCallbackManagerForRetrieverRun-4"></span>[`AsyncCallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForRetrieverRun)
- <span id="member-CallbackManagerForRetrieverRun-5"></span>[`CallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForRetrieverRun)
- <span id="member-VectorStore-6"></span>[`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore)：向量存储和搜索的抽象接口。
- <span id="member-VectorStoreRetriever-7"></span>[`VectorStoreRetriever`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever)：将向量存储作为标准的文档检索器使用。
