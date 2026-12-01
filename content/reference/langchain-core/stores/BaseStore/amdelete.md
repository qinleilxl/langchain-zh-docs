---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/amdelete"
title: "amdelete"
qualifiedName: "langchain_core.stores.BaseStore.amdelete"
descriptionZh: "异步批量删除给定的键及其对应值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L128"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步批量删除给定的键及其对应值。

默认在执行器中调用同步的 `mdelete()`。可以覆盖此方法，使用存储后端的原生异步操作。

## 签名 {#signature}

~~~python
async def amdelete(self, keys: Sequence[K]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[K]` | 是 | 要删除的键序列。 |

## 返回值 {#returns}

`None`。
