---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/BaseStore/yield_keys"
title: "yield_keys"
qualifiedName: "langchain_core.stores.BaseStore.yield_keys"
descriptionZh: "遍历与指定前缀匹配的键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L136"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

遍历与指定前缀匹配的键。

这是抽象方法。具体存储可根据自身需要，返回产生 `K` 或字符串的迭代器。

## 签名 {#signature}

~~~python
def yield_keys(self, *, prefix: str | None=None) -> Iterator[K] | Iterator[str]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="prefix"></span>`prefix` | `str \| None` | 否 | 要匹配的字符串前缀。默认为 `None`，表示不设前缀筛选。 |

## 迭代结果 {#yields}

`Iterator[K] | Iterator[str]`：每次产生一个匹配的键。键类型可以为 `K` 或 `str`，取决于具体存储实现。
