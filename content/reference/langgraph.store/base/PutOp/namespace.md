---
source: https://reference.langchain.com/python/langgraph.store/base/PutOp/namespace
title: namespace
kind: attribute
descriptionZh: 标明条目位置的分层路径。
qualifiedName: langgraph.store.base.PutOp.namespace
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L438
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp#member-namespace-0)。

## 定义 {#signature}

```python
namespace: tuple[str, ...]
```

## 说明 {#description}

标明条目位置的分层路径。命名空间像文件夹一样组织条目，元组中的每个字符串表示一层。

根级的文档命名空间：

```python
("documents",)
```

为特定用户划分的文档命名空间：

```python
("documents", "user123")
```

多层缓存命名空间：

```python
("cache", "embeddings", "v1")
```
