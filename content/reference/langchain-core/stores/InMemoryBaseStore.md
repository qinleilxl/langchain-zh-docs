---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore"
title: "InMemoryBaseStore"
qualifiedName: "langchain_core.stores.InMemoryBaseStore"
descriptionZh: "用字典实现的内存键值存储，键为字符串，值类型可参数化。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L176"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以字典实现 [`BaseStore[str, V]`](https://reference.langchain.com/python/langchain-core/stores/BaseStore)。每个实例以空字典初始化。键始终为字符串，值的类型由 `V` 决定。异步接口直接访问内存字典，不使用执行器或外部服务。

## 签名 {#signature}

~~~python
InMemoryBaseStore()
~~~

## 继承关系 {#extends}

- [`BaseStore[str, V]`](https://reference.langchain.com/python/langchain-core/stores/BaseStore)
- `Generic[V]`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self) -> None:
    ...
~~~

创建一个空存储。

## 属性 {#properties}

- <span id="member-store-0"></span>[`store`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/store)：保存键值对的底层字典。

## 方法 {#methods}

- <span id="member-mget-0"></span>[`mget()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mget)：从字典中批量读取给定键的值。
- <span id="member-amget-1"></span>[`amget()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amget)：以异步接口从内存字典批量读取值。
- <span id="member-mset-2"></span>[`mset()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mset)：在字典中批量写入键值对。
- <span id="member-amset-3"></span>[`amset()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amset)：以异步接口向内存字典批量写入。
- <span id="member-mdelete-4"></span>[`mdelete()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mdelete)：从字典中批量删除键及其对应值。
- <span id="member-amdelete-5"></span>[`amdelete()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amdelete)：以异步接口从内存字典批量删除。
- <span id="member-yield_keys-6"></span>[`yield_keys()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/yield_keys)：遍历内存字典中与前缀匹配的键。
- <span id="member-ayield_keys-7"></span>[`ayield_keys()`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/ayield_keys)：以异步迭代器遍历内存字典中的键。
