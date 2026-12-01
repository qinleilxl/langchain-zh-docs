---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/yield_keys"
title: "yield_keys"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.yield_keys"
descriptionZh: "遍历内存字典中与前缀匹配的键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L210"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

遍历内存字典中与前缀匹配的键。

如果 `prefix` 为 `None`，会遍历全部键；否则只产生满足 `key.startswith(prefix)` 的键。

## 签名 {#signature}

~~~python
def yield_keys(self, *, prefix: str | None=None) -> Iterator[str]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="prefix"></span>`prefix` | `str \| None` | 否 | 要匹配的字符串前缀。默认为 `None`，表示不设前缀筛选。 |

## 迭代结果 {#yields}

`Iterator[str]`：每次产生一个匹配的键。
