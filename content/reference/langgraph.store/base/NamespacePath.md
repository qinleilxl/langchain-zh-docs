---
source: https://reference.langchain.com/python/langgraph.store/base/NamespacePath
title: NamespacePath
kind: alias
descriptionZh: 可包含通配符的命名空间路径。
qualifiedName: langgraph.store.base.NamespacePath
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L311
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

可包含通配符的命名空间路径。

路径以字符串元组表示。使用 `"*"` 可以匹配对应位置的任意一个路径片段。匹配从开头还是末尾开始，取决于 [`MatchCondition.match_type`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition/match_type)。

## 定义 {#signature}

```python
NamespacePath = tuple[str | Literal["*"], ...]
```

## 路径示例 {#examples}

```python
("users",)  # Exact users namespace
("documents", "*")  # Any sub-namespace under documents
("cache", "*", "v1")  # Any cache category with v1 version
```
