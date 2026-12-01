---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/amget"
title: "amget"
qualifiedName: "langchain_core.stores.BaseStore.amget"
descriptionZh: "异步批量获取给定键对应的值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L92"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步批量获取给定键对应的值。

默认在执行器中调用同步的 `mget()`。可以覆盖此方法，使用存储后端的原生异步操作。

## 签名 {#signature}

~~~python
async def amget(self, keys: Sequence[K]) -> list[V | None]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[K]` | 是 | 要查询的键序列。 |

## 返回值 {#returns}

`list[V | None]`：列表按输入键的顺序排列。若某个键不存在，其对应位置为 `None`。
