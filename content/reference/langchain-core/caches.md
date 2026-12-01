---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/caches"
title: "缓存"
qualifiedName: "langchain_core.caches"
descriptionZh: "LLM 和聊天模型可选用的响应缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LLM 和聊天模型可选用的响应缓存。

重复请求相同的生成结果时，命中缓存可减少向模型提供商发出的 API 调用，降低费用和等待时间。

这里的缓存由 LangChain 管理，与模型提供商的[提示缓存（prompt caching）](https://docs.langchain.com/oss/python/langchain/models#prompt-caching)不同。

**Beta 功能：** 将实验性缓存用于生产环境前，请采取适当的防护措施。

## 官方分类中列出的类 {#section-classes}

- [`InMemoryCache`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache)：将生成结果保存在当前进程内存中的缓存。
- [`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache)：LLM 和聊天模型的缓存接口。

## 生成结果类型 {#types}

- [`RETURN_VAL_TYPE`](https://reference.langchain.com/python/langchain-core/caches/RETURN_VAL_TYPE)：缓存条目的类型。
