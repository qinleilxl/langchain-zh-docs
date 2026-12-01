---
source: https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp/match_conditions
title: match_conditions
kind: attribute
descriptionZh: 可选的命名空间筛选条件。
qualifiedName: langgraph.store.base.ListNamespacesOp.match_conditions
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L396
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp#member-match_conditions-0)。

## 定义 {#signature}

```python
match_conditions: tuple[MatchCondition, ...] | None = None
```

## 说明 {#description}

可选的命名空间筛选条件。可组合前缀和后缀条件。

匹配所有用户命名空间：

```python
(MatchCondition(match_type="prefix", path=("users",)),)
```

匹配以 `"docs"` 开头、以 `"draft"` 结尾的命名空间：

```python
(
    MatchCondition(match_type="prefix", path=("docs",)),
    MatchCondition(match_type="suffix", path=("draft",))
) 
```

设为 `None` 表示不按路径条件筛选。
