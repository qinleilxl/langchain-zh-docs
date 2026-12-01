---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/mset"
title: "mset"
qualifiedName: "langchain_core.stores.BaseStore.mset"
descriptionZh: "批量为给定的键设置值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L104"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

批量为给定的键设置值。

这是抽象方法，由具体存储实现。

## 签名 {#signature}

~~~python
def mset(self, key_value_pairs: Sequence[tuple[K, V]]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="key_value_pairs"></span>`key_value_pairs` | `Sequence[tuple[K, V]]` | 是 | 要写入的一组键值对。每项是一个二元组，先写键，再写值。 |

## 返回值 {#returns}

`None`。
