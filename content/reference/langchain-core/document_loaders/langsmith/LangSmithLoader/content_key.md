---
title: "content_key"
kind: "attribute"
descriptionZh: "用于查找示例输入的键路径。"
qualifiedName: "langchain_core.document_loaders.langsmith.LangSmithLoader.content_key"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/content_key"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/langsmith.py#L103"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于查找示例输入的键路径。

构造函数将点号分隔的路径拆成字符串列表。空列表表示使用示例的整个 `inputs`。

## 签名 {#signature}

~~~python
self.content_key = list(content_key.split(".")) if content_key else []
~~~
