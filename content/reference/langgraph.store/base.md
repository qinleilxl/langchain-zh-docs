---
source: https://reference.langchain.com/python/langgraph.store/base
title: base
kind: module
descriptionZh: 持久化键值存储的基础类型和接口。
qualifiedName: langgraph.store.base
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

持久化键值存储的基础类型和接口。

可跨线程和对话保存长期记忆。模块支持分层命名空间、键值读写，以及由具体存储实现提供的可选向量搜索。

## 属性

- <span id="member-AEmbeddingsFunc-0"></span>[`AEmbeddingsFunc`](https://reference.langchain.com/python/langgraph.store/base/embed/AEmbeddingsFunc)：异步嵌入函数类型，返回可等待的向量列表。
- <span id="member-EmbeddingsFunc-1"></span>[`EmbeddingsFunc`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsFunc)：同步嵌入函数类型，把文本序列转成向量列表。
- <span id="member-NOT_PROVIDED-2"></span>[`NOT_PROVIDED`](https://reference.langchain.com/python/langgraph.store/base/NOT_PROVIDED)：用来区分未传值与显式传入 `None` 的哨兵。
- <span id="member-NamespacePath-3"></span>[`NamespacePath`](https://reference.langchain.com/python/langgraph.store/base/NamespacePath)：表示分层命名空间的字符串元组类型。
- <span id="member-NamespaceMatchType-4"></span>[`NamespaceMatchType`](https://reference.langchain.com/python/langgraph.store/base/NamespaceMatchType)：指定按前缀或按后缀匹配命名空间的类型。

## 函数

- <span id="member-ensure_embeddings-0"></span>[`ensure_embeddings`](https://reference.langchain.com/python/langgraph.store/base/embed/ensure_embeddings)：把嵌入实现转换为 LangChain 的 `Embeddings` 接口。
- <span id="member-get_text_at_path-1"></span>[`get_text_at_path`](https://reference.langchain.com/python/langgraph.store/base/embed/get_text_at_path)：按路径表达式或已拆分的路径提取对象中的文本。
- <span id="member-tokenize_path-2"></span>[`tokenize_path`](https://reference.langchain.com/python/langgraph.store/base/embed/tokenize_path)：把路径拆分成各个组成部分。
- <span id="member-validate_op_namespace-3"></span>[`validate_op_namespace`](https://reference.langchain.com/python/langgraph.store/base/validate_op_namespace)：执行操作前验证其中的命名空间各段。

## 类

- <span id="member-NotProvided-0"></span>[`NotProvided`](https://reference.langchain.com/python/langgraph.store/base/NotProvided)：表示某个值未提供的单例哨兵类型。
- <span id="member-Item-1"></span>[`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)：包含元数据的存储条目。
- <span id="member-SearchItem-2"></span>[`SearchItem`](https://reference.langchain.com/python/langgraph.store/base/SearchItem)：带附加搜索信息的存储条目。
- <span id="member-GetOp-3"></span>[`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp)：按命名空间和键读取指定条目。
- <span id="member-SearchOp-4"></span>[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp)：在指定命名空间前缀下筛选或搜索条目。
- <span id="member-MatchCondition-5"></span>[`MatchCondition`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition)：按命名空间前缀或后缀匹配，可用通配符。
- <span id="member-ListNamespacesOp-6"></span>[`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp)：列出并筛选命名空间。
- <span id="member-PutOp-7"></span>[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp)：新增、更新或删除存储条目。
- <span id="member-InvalidNamespaceError-8"></span>[`InvalidNamespaceError`](https://reference.langchain.com/python/langgraph.store/base/InvalidNamespaceError)：命名空间不符合要求时抛出的异常。
- <span id="member-TTLConfig-9"></span>[`TTLConfig`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig)：配置存储条目的生存时间（TTL）。
- <span id="member-IndexConfig-10"></span>[`IndexConfig`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig)：配置存储条目的语义搜索索引。
- <span id="member-BaseStore-11"></span>[`BaseStore`](https://reference.langchain.com/python/langgraph.store/base/BaseStore)：持久化键值存储的抽象基类，可用于跨线程共享记忆。

## 类型别名

- <span id="member-Op-0"></span>[`Op`](https://reference.langchain.com/python/langgraph.store/base/Op)：存储操作的联合类型。
- <span id="member-Result-1"></span>[`Result`](https://reference.langchain.com/python/langgraph.store/base/Result)：批处理操作结果的联合类型。

## 子模块

- <span id="member-batch-0"></span>[`batch`](https://reference.langchain.com/python/langgraph.store/base/batch)：为存储操作提供后台批处理工具。
- <span id="member-embed-1"></span>[`embed`](https://reference.langchain.com/python/langgraph.store/base/embed)：提供嵌入函数的包装器和字段路径工具。
