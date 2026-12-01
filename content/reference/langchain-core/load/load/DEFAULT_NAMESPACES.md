---
title: "DEFAULT_NAMESPACES"
kind: "attribute"
descriptionZh: "默认受信任的顶层命名空间列表。"
qualifiedName: "langchain_core.load.load.DEFAULT_NAMESPACES"
source: "https://reference.langchain.com/python/langchain-core/load/load/DEFAULT_NAMESPACES"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L134"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

默认受信任的顶层命名空间列表。

导入前先检查序列化记录与实际导入路径的命名空间。命名空间可信并不意味着其中的每个类均在允许名单中。

## 签名 {#signature}

~~~python
DEFAULT_NAMESPACES = [
    "langchain",
    "langchain_core",
    "langchain_community",
    "langchain_anthropic",
    "langchain_groq",
    "langchain_google_genai",
    "langchain_aws",
    "langchain_openai",
    "langchain_google_vertexai",
    "langchain_mistralai",
    "langchain_fireworks",
    "langchain_xai",
    "langchain_sambanova",
    "langchain_perplexity",
]
~~~
