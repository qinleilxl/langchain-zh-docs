---
source: https://reference.langchain.com/python/langgraph.store/base/IndexConfig/dims
title: dims
kind: attribute
descriptionZh: 嵌入向量的维度。
qualifiedName: langgraph.store.base.IndexConfig.dims
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L585
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`IndexConfig`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig#member-dims-0)。

## 定义 {#signature}

```python
dims: int
```

## 说明 {#description}

嵌入向量的维度。以下是一些常见模型的维度：

| 模型 | 维度 |
| --- | ---: |
| `openai:text-embedding-3-large` | `3072` |
| `openai:text-embedding-3-small` | `1536` |
| `openai:text-embedding-ada-002` | `1536` |
| `cohere:embed-english-v3.0` | `1024` |
| `cohere:embed-english-light-v3.0` | `384` |
| `cohere:embed-multilingual-v3.0` | `1024` |
| `cohere:embed-multilingual-light-v3.0` | `384` |
