---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/caches/BaseCache/aclear"
title: "aclear"
qualifiedName: "langchain_core.caches.BaseCache.aclear"
descriptionZh: "异步清空缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L150"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步清空缓存。

基类默认在执行器里调用同步实现；支持原生异步 I/O 的子类可重写此方法。

基类允许实现接收额外的关键字参数。

## 签名 {#signature}

~~~python
async def aclear(self, **kwargs: Any) -> None:
~~~

## 参数 {#parameters}

- <span id="kwargs"></span>`kwargs`（`Any`）：额外关键字参数，具体含义由缓存实现决定。

## 返回值 {#returns}

`None`。
