---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/caches/RETURN_VAL_TYPE"
title: "RETURN_VAL_TYPE"
qualifiedName: "langchain_core.caches.RETURN_VAL_TYPE"
descriptionZh: "缓存读写接口使用的生成结果序列类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

缓存读写接口使用的生成结果序列类型。

每个元素是 [`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation) 或其子类。缓存未命中时返回的是 `None`，而不是空序列。

## 签名 {#signature}

~~~python
RETURN_VAL_TYPE = Sequence[Generation]
~~~
