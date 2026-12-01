---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/amset"
title: "amset"
qualifiedName: "langchain_core.stores.BaseStore.amset"
descriptionZh: "异步批量为给定的键设置值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步批量为给定的键设置值。

默认在执行器中调用同步的 `mset()`。可以覆盖此方法，使用存储后端的原生异步操作。

## 签名 {#signature}

~~~python
async def amset(self, key_value_pairs: Sequence[tuple[K, V]]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="key_value_pairs"></span>`key_value_pairs` | `Sequence[tuple[K, V]]` | 是 | 要写入的一组键值对。每项是一个二元组，先写键，再写值。 |

## 返回值 {#returns}

`None`。
