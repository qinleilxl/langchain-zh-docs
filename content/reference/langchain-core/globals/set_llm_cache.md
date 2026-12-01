---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/globals/set_llm_cache"
title: "set_llm_cache"
qualifiedName: "langchain_core.globals.set_llm_cache"
descriptionZh: "设置或替换全局语言模型缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/globals.py#L56"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

设置或替换全局语言模型缓存。

## 签名 {#signature}

~~~python
set_llm_cache(
    value: Optional[BaseCache],
) -> None
~~~

## 参数 {#parameters}

- `value`（`BaseCache | None`）：要使用的 [`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache) 实例。传入 `None` 会禁用全局语言模型缓存。

## 返回值 {#returns}

不返回值。可通过 [`get_llm_cache`](https://reference.langchain.com/python/langchain-core/globals/get_llm_cache) 读取当前设置。

## 相关文档 {#related-docs}

- [Astra DB 集成](https://docs.langchain.com/oss/python/integrations/providers/astradb)
- [Azure AI 集成](https://docs.langchain.com/oss/python/integrations/providers/azure_ai)
- [CrateDB 集成](https://docs.langchain.com/oss/python/integrations/providers/cratedb)
- [MongoDB Atlas 集成](https://docs.langchain.com/oss/python/integrations/providers/mongodb_atlas)
- [LangChain 的 Redis 缓存集成](https://docs.langchain.com/oss/python/integrations/caches/redis_llm_caching)
