---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/ayield_keys"
title: "ayield_keys"
qualifiedName: "langchain_core.stores.BaseStore.ayield_keys"
descriptionZh: "异步遍历与指定前缀匹配的键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L150"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步遍历与指定前缀匹配的键。

默认在执行器中调用同步的 `yield_keys()`，随后通过执行器逐项推进迭代器。具体存储可覆盖此方法，返回产生 `K` 或字符串的原生异步迭代器。

## 签名 {#signature}

~~~python
async def ayield_keys(self, *, prefix: str | None=None) -> AsyncIterator[K] | AsyncIterator[str]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="prefix"></span>`prefix` | `str \| None` | 否 | 要匹配的字符串前缀。默认为 `None`，表示不设前缀筛选。 |

## 迭代结果 {#yields}

`AsyncIterator[K] | AsyncIterator[str]`：每次产生一个匹配的键。键类型可以为 `K` 或 `str`，取决于具体存储实现。
