---
source: https://reference.langchain.com/python/langgraph.store/base/SearchOp/namespace_prefix
title: namespace_prefix
kind: attribute
descriptionZh: 限定搜索范围的命名空间前缀。
qualifiedName: langgraph.store.base.SearchOp.namespace_prefix
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L238
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp#member-namespace_prefix-0)。

## 定义 {#signature}

```python
namespace_prefix: tuple[str, ...]
```

## 说明 {#description}

限定搜索范围的命名空间前缀。空元组表示搜索整个存储。

```python
()  # Search entire store
("documents",)  # Search all documents
("users", "content")  # Search within user content
```
