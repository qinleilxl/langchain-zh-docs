---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryStore"
title: "InMemoryStore"
qualifiedName: "langchain_core.stores.InMemoryStore"
descriptionZh: "可保存任意类型值的内存键值存储。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L244"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于在内存中保存任意类型的值。每个实例维护自己的字典，键为字符串。

## 签名 {#signature}

~~~python
InMemoryStore()
~~~

## 继承关系 {#extends}

- [`InMemoryBaseStore[Any]`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore)

## 示例 {#example}

设置两组键值对，读取后删除其中一个键，再遍历剩余键。上游片段使用旧版导入路径；在本文对应版本中，请改为 `from langchain_core.stores import InMemoryStore`。

~~~python
from langchain.storage import InMemoryStore

store = InMemoryStore()
store.mset([("key1", "value1"), ("key2", "value2")])
store.mget(["key1", "key2"])
# ['value1', 'value2']
store.mdelete(["key1"])
list(store.yield_keys())
# ['key2']
list(store.yield_keys(prefix="k"))
# ['key2']
~~~

## 继承的字典和方法 {#inherited}

- <span id="inherited-InMemoryBaseStore-store-0"></span>[`store`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/store)：保存键值对的底层字典。
- <span id="inherited-InMemoryBaseStore-mget-0"></span>[`mget()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mget)：从字典中批量读取给定键的值。
- <span id="inherited-InMemoryBaseStore-amget-1"></span>[`amget()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amget)：以异步接口从内存字典批量读取值。
- <span id="inherited-InMemoryBaseStore-mset-2"></span>[`mset()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mset)：在字典中批量写入键值对。
- <span id="inherited-InMemoryBaseStore-amset-3"></span>[`amset()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amset)：以异步接口向内存字典批量写入。
- <span id="inherited-InMemoryBaseStore-mdelete-4"></span>[`mdelete()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mdelete)：从字典中批量删除键及其对应值。
- <span id="inherited-InMemoryBaseStore-amdelete-5"></span>[`amdelete()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amdelete)：以异步接口从内存字典批量删除。
- <span id="inherited-InMemoryBaseStore-yield_keys-6"></span>[`yield_keys()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/yield_keys)：遍历内存字典中与前缀匹配的键。
- <span id="inherited-InMemoryBaseStore-ayield_keys-7"></span>[`ayield_keys()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/ayield_keys)：以异步迭代器遍历内存字典中的键。

## 基类接口 {#base-interface}

- <span id="inherited-BaseStore-mget-0"></span>[`mget()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/mget)：批量获取给定键对应的值。
- <span id="inherited-BaseStore-amget-1"></span>[`amget()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/amget)：异步批量获取给定键对应的值。
- <span id="inherited-BaseStore-mset-2"></span>[`mset()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/mset)：批量为给定的键设置值。
- <span id="inherited-BaseStore-amset-3"></span>[`amset()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/amset)：异步批量为给定的键设置值。
- <span id="inherited-BaseStore-mdelete-4"></span>[`mdelete()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/mdelete)：批量删除给定的键及其对应值。
- <span id="inherited-BaseStore-amdelete-5"></span>[`amdelete()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/amdelete)：异步批量删除给定的键及其对应值。
- <span id="inherited-BaseStore-yield_keys-6"></span>[`yield_keys()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/yield_keys)：遍历与指定前缀匹配的键。
- <span id="inherited-BaseStore-ayield_keys-7"></span>[`ayield_keys()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/ayield_keys)：异步遍历与指定前缀匹配的键。

## 相关文档 {#related-docs}

- [Deep Agents 记忆](https://docs.langchain.com/oss/python/deepagents/memory)
- [为 LangGraph 添加记忆](https://docs.langchain.com/oss/python/langgraph/add-memory)
- [LangGraph 持久化](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangChain 内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [LangGraph 存储](https://docs.langchain.com/oss/python/langgraph/stores)
