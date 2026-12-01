---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/caches/BaseCache/clear"
title: "clear"
qualifiedName: "langchain_core.caches.BaseCache.clear"
descriptionZh: "清空缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L96"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

清空缓存。

基类允许实现接收额外的关键字参数。

## 签名 {#signature}

~~~python
@abstractmethod
def clear(self, **kwargs: Any) -> None:
~~~

## 参数 {#parameters}

- <span id="kwargs"></span>`kwargs`（`Any`）：额外关键字参数，具体含义由缓存实现决定。

## 返回值 {#returns}

`None`。
