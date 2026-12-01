---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/mget"
title: "mget"
qualifiedName: "langchain_core.stores.BaseStore.mget"
descriptionZh: "批量获取给定键对应的值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L80"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

批量获取给定键对应的值。

这是抽象方法，由具体存储实现。

## 签名 {#signature}

~~~python
def mget(self, keys: Sequence[K]) -> list[V | None]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[K]` | 是 | 要查询的键序列。 |

## 返回值 {#returns}

`list[V | None]`：列表按输入键的顺序排列。若某个键不存在，其对应位置为 `None`。
