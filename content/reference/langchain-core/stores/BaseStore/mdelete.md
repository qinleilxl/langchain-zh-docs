---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/mdelete"
title: "mdelete"
qualifiedName: "langchain_core.stores.BaseStore.mdelete"
descriptionZh: "批量删除给定的键及其对应值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L120"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

批量删除给定的键及其对应值。

这是抽象方法，由具体存储实现。

## 签名 {#signature}

~~~python
def mdelete(self, keys: Sequence[K]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[K]` | 是 | 要删除的键序列。 |

## 返回值 {#returns}

`None`。
