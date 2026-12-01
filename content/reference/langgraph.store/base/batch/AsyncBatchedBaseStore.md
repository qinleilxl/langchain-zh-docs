---
source: https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore
title: AsyncBatchedBaseStore
kind: class
descriptionZh: 通过后台任务批量处理存储操作的抽象基类。
qualifiedName: langgraph.store.base.batch.AsyncBatchedBaseStore
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L59
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

通过后台任务批量处理存储操作的抽象基类。

## 签名 {#signature}

```python
class AsyncBatchedBaseStore(BaseStore)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(self) -> None
```

在正在运行的事件循环中构造实例。各项异步便捷操作进入队列，由后台任务集中执行。同步便捷方法将相应的协程调度到创建实例的事件循环；不要在同一个事件循环里调用同步方法，应使用异步版本。

## 方法 {#methods}

- <span id="member-aget-0"></span>[`aget()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/aget)：异步读取一个存储条目。
- <span id="member-asearch-1"></span>[`asearch()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/asearch)：按命名空间前缀异步搜索存储条目。
- <span id="member-aput-2"></span>[`aput()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/aput)：异步新增或更新一个存储条目。
- <span id="member-adelete-3"></span>[`adelete()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/adelete)：异步删除一个存储条目。
- <span id="member-alist_namespaces-4"></span>[`alist_namespaces()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/alist_namespaces)：异步列出并筛选存储中的命名空间。
- <span id="member-batch-5"></span>[`batch()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/batch)：同步执行一批存储操作。
- <span id="member-get-6"></span>[`get()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/get)：读取一个存储条目。
- <span id="member-search-7"></span>[`search()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/search)：按命名空间前缀搜索存储条目。
- <span id="member-put-8"></span>[`put()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/put)：新增或更新一个存储条目。
- <span id="member-delete-9"></span>[`delete()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/delete)：删除一个存储条目。
- <span id="member-list_namespaces-10"></span>[`list_namespaces()`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/list_namespaces)：列出并筛选存储中的命名空间。
- <span id="inherited-BaseStore-abatch-0"></span>[`abatch`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/abatch)：继承自 `BaseStore`。
- <span id="inherited-BaseStore-supports_ttl-0"></span>[`supports_ttl`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/supports_ttl)：继承自 `BaseStore`。
- <span id="inherited-BaseStore-ttl_config-1"></span>[`ttl_config`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/ttl_config)：继承自 `BaseStore`。
