---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/caches/BaseCache"
title: "BaseCache"
qualifiedName: "langchain_core.caches.BaseCache"
descriptionZh: "LLM 和聊天模型的缓存接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LLM 和聊天模型的缓存接口。

同步接口提供 `lookup()`、`update()` 和 `clear()`。查询与写入使用相同的 `(prompt, llm_string)` 键，清空操作则由具体实现决定如何处理额外参数。

这三个方法均有异步版本。基类默认把相应的同步方法交给执行器；如果后端本身支持异步 I/O，子类可重写异步方法以免承担额外的调度开销。

## 签名 {#signature}

~~~python
class BaseCache(ABC):
~~~

## 继承关系 {#extends}

`abc.ABC`

## 方法 {#methods}

- <span id="member-lookup-0"></span>[`lookup`](https://reference.langchain.com/python/langchain-core/caches/BaseCache/lookup)：按提示和模型配置查询缓存。
- <span id="member-update-1"></span>[`update`](https://reference.langchain.com/python/langchain-core/caches/BaseCache/update)：按提示和模型配置写入缓存。
- <span id="member-clear-2"></span>[`clear`](https://reference.langchain.com/python/langchain-core/caches/BaseCache/clear)：清空缓存。
- <span id="member-alookup-3"></span>[`alookup`](https://reference.langchain.com/python/langchain-core/caches/BaseCache/alookup)：异步按提示和模型配置查询缓存。
- <span id="member-aupdate-4"></span>[`aupdate`](https://reference.langchain.com/python/langchain-core/caches/BaseCache/aupdate)：异步按提示和模型配置写入缓存。
- <span id="member-aclear-5"></span>[`aclear`](https://reference.langchain.com/python/langchain-core/caches/BaseCache/aclear)：异步清空缓存。
