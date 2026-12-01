---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/mdelete"
title: "mdelete"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.mdelete"
descriptionZh: "从字典中批量删除键及其对应值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L200"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从字典中批量删除键及其对应值。

不在字典中的键会被跳过，不会因此抛出 `KeyError`。

## 签名 {#signature}

~~~python
def mdelete(self, keys: Sequence[str]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[str]` | 是 | 要删除的键序列。 |

## 返回值 {#returns}

`None`。
