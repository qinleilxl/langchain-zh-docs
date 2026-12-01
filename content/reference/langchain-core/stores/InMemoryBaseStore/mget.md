---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mget"
title: "mget"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.mget"
descriptionZh: "从字典中批量读取给定键的值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L183"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从字典中批量读取给定键的值。

按输入顺序逐一查找；缺失的键在对应位置返回 `None`。

## 签名 {#signature}

~~~python
def mget(self, keys: Sequence[str]) -> list[V | None]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[str]` | 是 | 要查询的键序列。 |

## 返回值 {#returns}

`list[V | None]`：列表按输入键的顺序排列。若某个键不存在，其对应位置为 `None`。
