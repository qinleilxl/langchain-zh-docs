---
source: https://reference.langchain.com/python/langgraph.store/base/Item/namespace
title: namespace
kind: attribute
descriptionZh: 条目所属集合的分层路径，用字符串元组表示。
qualifiedName: langgraph.store.base.Item.namespace
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L79
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`Item`](https://reference.langchain.com/python/langgraph.store/base/Item#member-namespace-2)。

## 定义 {#signature}

```python
namespace: tuple[str, ...]
```

## 说明 {#description}

条目所属集合的分层路径，用字符串元组表示。例如，`("documents", 'user123')` 将条目归入 `documents` 下的 `user123` 集合。

构造 `Item` 时会先将传入的命名空间转换为元组。
