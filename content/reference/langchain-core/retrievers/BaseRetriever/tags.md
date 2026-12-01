---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/tags"
title: "tags"
qualifiedName: "langchain_core.retrievers.BaseRetriever.tags"
descriptionZh: "与检索器关联的可选标签列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/retrievers.py#L125"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

与检索器关联的可选标签列表。

每次调用该检索器都会关联这些标签，并把它们作为参数传给 `callbacks` 中指定的处理器。

例如，可以用它标记特定检索器实例的用途。

## 签名 {#signature}

```python
tags: list[str] | None = None
```
