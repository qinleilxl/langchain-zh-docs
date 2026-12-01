---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/metadata"
title: "metadata"
qualifiedName: "langchain_core.retrievers.BaseRetriever.metadata"
descriptionZh: "与检索器关联的可选元数据。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/retrievers.py#L135"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

与检索器关联的可选元数据。

每次调用该检索器都会关联这份元数据，并把它作为参数传给 `callbacks` 中指定的处理器。

例如，可以用它标记特定检索器实例的用途。

## 签名 {#signature}

```python
metadata: dict[str, Any] | None = None
```
