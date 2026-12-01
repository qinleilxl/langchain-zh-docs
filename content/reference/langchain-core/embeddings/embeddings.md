---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/embeddings/embeddings"
title: "embeddings"
qualifiedName: "langchain_core.embeddings.embeddings"
descriptionZh: "定义文本嵌入模型的接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/embeddings.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

该模块定义文本嵌入模型接口 `Embeddings`，分别处理文档列表和单条查询文本。同步方法由子类实现；默认异步方法通过执行器调用相应的同步方法。

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。该函数来自 `langchain_core.runnables.config`，供异步方法的默认实现调用。

## 类 {#classes}

- <span id="member-Embeddings-0"></span>[`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings)：定义如何将文本转换为向量，以及查询与文档所对应的同步和异步操作。
