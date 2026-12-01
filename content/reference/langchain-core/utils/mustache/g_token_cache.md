---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/g_token_cache"
title: "g_token_cache"
qualifiedName: "langchain_core.utils.mustache.g_token_cache"
descriptionZh: "在模板字符串和已解析的标记序列之间建立映射的缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L463"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在模板字符串和已解析的标记序列之间建立映射的缓存。

渲染器可复用缓存中的模板标记，而不必再次解析对应的模板文本。

## 签名 {#signature}

~~~python
g_token_cache: dict[str, list[tuple[str, str]]] = {}
~~~
