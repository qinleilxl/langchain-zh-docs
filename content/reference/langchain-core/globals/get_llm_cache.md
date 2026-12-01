---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/globals/get_llm_cache"
title: "get_llm_cache"
qualifiedName: "langchain_core.globals.get_llm_cache"
descriptionZh: "获取当前全局语言模型缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/globals.py#L66"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取当前全局语言模型缓存。

## 签名 {#signature}

~~~python
get_llm_cache() -> Optional[BaseCache]
~~~

## 返回值 {#returns}

`BaseCache | None`：当前 [`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache) 实例；未设置或禁用缓存时为 `None`。可通过 [`set_llm_cache`](https://reference.langchain.com/python/langchain-core/globals/set_llm_cache) 更改。
