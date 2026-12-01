---
source: https://reference.langchain.com/python/langgraph.store/base/MatchCondition/path
title: path
kind: attribute
descriptionZh: 命名空间的路径模式。
qualifiedName: langgraph.store.base.MatchCondition.path
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L364
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`MatchCondition`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition#member-path-1)。

## 定义 {#signature}

```python
path: NamespacePath
```

## 说明 {#description}

命名空间的路径模式。可以用 `"*"` 匹配该位置的任意一级路径。

路径的类型是 [`NamespacePath`](https://reference.langchain.com/python/langgraph.store/base/NamespacePath)；它可以与前缀或后缀匹配方式搭配。
