---
source: https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp/max_depth
title: max_depth
kind: attribute
descriptionZh: 返回的命名空间路径最多保留多少层。
qualifiedName: langgraph.store.base.ListNamespacesOp.max_depth
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L417
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp#member-max_depth-1)。

## 定义 {#signature}

```python
max_depth: int | None = None
```

## 说明 {#description}

返回的命名空间路径最多保留多少层。更深的路径会截短至指定层数。

默认是 `None`，表示不限制返回路径的层数。
