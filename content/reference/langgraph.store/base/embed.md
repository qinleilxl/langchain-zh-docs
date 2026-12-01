---
source: https://reference.langchain.com/python/langgraph.store/base/embed
title: embed
kind: module
descriptionZh: 处理自定义嵌入函数和 LangChain 嵌入接口的工具。
qualifiedName: langgraph.store.base.embed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

处理自定义嵌入函数和 LangChain 嵌入接口的工具。

该模块可将任意同步或异步嵌入函数包装为 LangChain 的 `Embeddings`，供兼容 LangChain 的工具使用。这样可以接入自定义嵌入函数，同时保留同步和异步操作。

## 属性

- <span id="member-EmbeddingsFunc-0"></span>[`EmbeddingsFunc`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsFunc)：同步嵌入函数类型，把文本序列转成向量列表。
- <span id="member-AEmbeddingsFunc-1"></span>[`AEmbeddingsFunc`](https://reference.langchain.com/python/langgraph.store/base/embed/AEmbeddingsFunc)：异步嵌入函数类型，返回可等待的向量列表。

## 函数

- <span id="member-ensure_embeddings-0"></span>[`ensure_embeddings`](https://reference.langchain.com/python/langgraph.store/base/embed/ensure_embeddings)：把嵌入实现转换为 LangChain 的 `Embeddings` 接口。
- <span id="member-get_text_at_path-1"></span>[`get_text_at_path`](https://reference.langchain.com/python/langgraph.store/base/embed/get_text_at_path)：按路径表达式或已拆分的路径提取对象中的文本。
- <span id="member-tokenize_path-2"></span>[`tokenize_path`](https://reference.langchain.com/python/langgraph.store/base/embed/tokenize_path)：把路径拆分成各个组成部分。

## 类

- <span id="member-EmbeddingsLambda-0"></span>[`EmbeddingsLambda`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda)：把嵌入函数包装成 LangChain 的 `Embeddings` 接口。
