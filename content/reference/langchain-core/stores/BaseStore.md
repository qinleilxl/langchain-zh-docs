---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore"
title: "BaseStore"
qualifiedName: "langchain_core.stores.BaseStore"
descriptionZh: "提供批量读写和键遍历的键值存储抽象接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L26"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

不同键值存储共有的抽象接口。使用 `mget()`、`mset()` 与 `mdelete()` 批量获取、设置或删除键值对；使用 `yield_keys()` 遍历匹配前缀的键。即使只有一个键，读写接口也要求传入一个批次。这有助于减少与存储服务之间的往返。

对应的异步方法是 `amget()`、`amset()`、`amdelete()` 和 `ayield_keys()`。默认实现通过执行器调用同步方法；支持原生异步操作的存储后端应覆盖这些方法。

## 签名 {#signature}

~~~python
BaseStore()
~~~

## 继承关系 {#extends}

- `abc.ABC`
- `Generic[K, V]`，其中 [`K`](https://reference.langchain.com/python/langchain-core/stores/K) 是键类型，[`V`](https://reference.langchain.com/python/langchain-core/stores/V) 是值类型。

## 示例 {#example}

该示例使用字典实现抽象接口。上游片段使用旧版导入路径；在本文对应版本中，请从 `langchain_core.stores` 导入 `BaseStore`，并从 `collections.abc` 导入注解所需的 `Sequence` 和 `Iterator`。实际接口的 `prefix` 是仅限关键字的参数，示例中的实现仍接受这种调用方式。

~~~python
from langchain.storage import BaseStore


class MyInMemoryStore(BaseStore[str, int]):
    def __init__(self) -> None:
        self.store: dict[str, int] = {}

    def mget(self, keys: Sequence[str]) -> list[int | None]:
        return [self.store.get(key) for key in keys]

    def mset(self, key_value_pairs: Sequence[tuple[str, int]]) -> None:
        for key, value in key_value_pairs:
            self.store[key] = value

    def mdelete(self, keys: Sequence[str]) -> None:
        for key in keys:
            if key in self.store:
                del self.store[key]

    def yield_keys(self, prefix: str | None = None) -> Iterator[str]:
        if prefix is None:
            yield from self.store.keys()
        else:
            for key in self.store.keys():
                if key.startswith(prefix):
                    yield key
~~~

## 方法 {#methods}

- <span id="member-mget-0"></span>[`mget()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/mget)：批量获取给定键对应的值。
- <span id="member-amget-1"></span>[`amget()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/amget)：异步批量获取给定键对应的值。
- <span id="member-mset-2"></span>[`mset()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/mset)：批量为给定的键设置值。
- <span id="member-amset-3"></span>[`amset()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/amset)：异步批量为给定的键设置值。
- <span id="member-mdelete-4"></span>[`mdelete()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/mdelete)：批量删除给定的键及其对应值。
- <span id="member-amdelete-5"></span>[`amdelete()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/amdelete)：异步批量删除给定的键及其对应值。
- <span id="member-yield_keys-6"></span>[`yield_keys()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/yield_keys)：遍历与指定前缀匹配的键。
- <span id="member-ayield_keys-7"></span>[`ayield_keys()`](https://reference.langchain.com/python/langchain-core/stores/BaseStore/ayield_keys)：异步遍历与指定前缀匹配的键。

## 相关文档 {#related-docs}

- [按用户隔离存储数据](https://docs.langchain.com/langsmith/store-auth)
- [LangGraph 存储](https://docs.langchain.com/oss/python/langgraph/stores)
