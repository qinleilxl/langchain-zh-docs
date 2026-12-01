---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amget"
title: "amget"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.amget"
descriptionZh: "以异步接口从内存字典批量读取值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L187"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以异步接口从内存字典批量读取值。

直接调用同步的 `mget()`，不把字典访问交给执行器。

## 签名 {#signature}

~~~python
async def amget(self, keys: Sequence[str]) -> list[V | None]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[str]` | 是 | 要查询的键序列。 |

## 返回值 {#returns}

`list[V | None]`：列表按输入键的顺序排列。若某个键不存在，其对应位置为 `None`。
