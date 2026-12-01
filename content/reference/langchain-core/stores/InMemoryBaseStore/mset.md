---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mset"
title: "mset"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.mset"
descriptionZh: "在字典中批量写入键值对。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L191"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在字典中批量写入键值对。

按输入顺序写入各组键值对。已经存在的键会被更新；同一批内的重复键以最后一个值为准。

## 签名 {#signature}

~~~python
def mset(self, key_value_pairs: Sequence[tuple[str, V]]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="key_value_pairs"></span>`key_value_pairs` | `Sequence[tuple[str, V]]` | 是 | 要写入的一组键值对。每项是一个二元组，先写键，再写值。 |

## 返回值 {#returns}

`None`。
