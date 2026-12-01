---
source: https://reference.langchain.com/python/langgraph.store/base/PutOp/key
title: key
kind: attribute
descriptionZh: 条目在所属命名空间内的唯一标识符。
qualifiedName: langgraph.store.base.PutOp.key
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L465
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp#member-key-1)。

## 定义 {#signature}

```python
key: str
```

## 说明 {#description}

条目在所属命名空间内的唯一标识符。键和命名空间一起构成条目的完整路径。例如，命名空间是 `("documents", "user123")`、键是 `"report1"`，对应的路径可写作 `"documents/user123/report1"`。
