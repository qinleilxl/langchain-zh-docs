---
source: https://reference.langchain.com/python/langgraph.store/base/batch
title: batch
kind: module
descriptionZh: 在后台任务中合并处理存储操作的工具。
qualifiedName: langgraph.store.base.batch
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

在后台任务中合并处理存储操作的工具。

## 属性

- <span id="member-NOT_PROVIDED-0"></span>[`NOT_PROVIDED`](https://reference.langchain.com/python/langgraph.store/base/NOT_PROVIDED)：用来区分未传值与显式传入 `None` 的哨兵。
- <span id="member-NamespacePath-1"></span>[`NamespacePath`](https://reference.langchain.com/python/langgraph.store/base/NamespacePath)：表示分层命名空间的字符串元组类型。
- <span id="member-F-2"></span>[`F`](https://reference.langchain.com/python/langgraph.store/base/batch/F)：为批处理模块的可调用对象保留类型的泛型变量。

## 类

- <span id="member-BaseStore-0"></span>[`BaseStore`](https://reference.langchain.com/python/langgraph.store/base/BaseStore)：持久化键值存储的抽象基类，可用于跨线程共享记忆。
- <span id="member-GetOp-1"></span>[`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp)：按命名空间和键读取指定条目。
- <span id="member-Item-2"></span>[`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)：包含元数据的存储条目。
- <span id="member-ListNamespacesOp-3"></span>[`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp)：列出并筛选命名空间。
- <span id="member-MatchCondition-4"></span>[`MatchCondition`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition)：按命名空间前缀或后缀匹配，可用通配符。
- <span id="member-NotProvided-5"></span>[`NotProvided`](https://reference.langchain.com/python/langgraph.store/base/NotProvided)：表示某个值未提供的单例哨兵类型。
- <span id="member-PutOp-6"></span>[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp)：新增、更新或删除存储条目。
- <span id="member-SearchItem-7"></span>[`SearchItem`](https://reference.langchain.com/python/langgraph.store/base/SearchItem)：带附加搜索信息的存储条目。
- <span id="member-SearchOp-8"></span>[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp)：在指定命名空间前缀下筛选或搜索条目。
- <span id="member-AsyncBatchedBaseStore-9"></span>[`AsyncBatchedBaseStore`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore)：在后台任务中合并处理操作。

## 类型别名

- <span id="member-Op-0"></span>[`Op`](https://reference.langchain.com/python/langgraph.store/base/Op)：存储操作的联合类型。
- <span id="member-Result-1"></span>[`Result`](https://reference.langchain.com/python/langgraph.store/base/Result)：批处理操作结果的联合类型。
