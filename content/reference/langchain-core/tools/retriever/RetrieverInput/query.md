---
source: https://reference.langchain.com/python/langchain-core/tools/retriever/RetrieverInput/query
title: query
kind: attribute
descriptionZh: 交给检索器查找文档的查询字符串。
qualifiedName: langchain_core.tools.retriever.RetrieverInput.query
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/retriever.py#L28
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

该字段必须提供，值为交给检索器的查询字符串。

## 签名 {#signature}

```python
query: str = Field(description='query to look up in retriever')
```
