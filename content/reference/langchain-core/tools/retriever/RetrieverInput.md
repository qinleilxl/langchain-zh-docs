---
source: https://reference.langchain.com/python/langchain-core/tools/retriever/RetrieverInput
title: RetrieverInput
kind: class
descriptionZh: 检索工具接收的查询输入模型。
qualifiedName: langchain_core.tools.retriever.RetrieverInput
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/retriever.py#L25
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检索器的输入模型。

## 签名 {#signature}

```python
RetrieverInput(*, query: str)
```

## 继承关系 {#extends}

- `BaseModel`

## 字段 {#attributes}

- <span id="member-query-0"></span>[`query: str`](https://reference.langchain.com/python/langchain-core/tools/retriever/RetrieverInput/query)：交给检索器查找文档的查询字符串。
