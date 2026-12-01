---
source: https://reference.langchain.com/python/langgraph.store/base/GetOp/namespace
title: namespace
kind: attribute
descriptionZh: 条目所在的分层路径。
qualifiedName: langgraph.store.base.GetOp.namespace
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L173
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp#member-namespace-0)。

## 定义 {#signature}

```python
namespace: tuple[str, ...]
```

## 说明 {#description}

条目所在的分层路径。元组中的每个字符串表示一层。

```python
("users",)  # Root level users namespace
("users", "profiles")  # Profiles within users namespace
```
