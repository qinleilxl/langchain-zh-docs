---
source: https://reference.langchain.com/python/langgraph.store/base/MatchCondition
title: MatchCondition
kind: class
descriptionZh: 描述匹配存储命名空间的条件。
qualifiedName: langgraph.store.base.MatchCondition
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L333
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

描述匹配存储命名空间的条件。

匹配条件由匹配方式和路径模式组成。可以从命名空间开头或末尾进行匹配，也可以在路径模式中使用通配符。

## 签名 {#signature}

```python
MatchCondition(
    match_type: NamespaceMatchType,
    path: NamespacePath,
)
```

## 继承关系 {#extends}

- `NamedTuple`

## 示例 {#examples}

### 按前缀匹配

```python
MatchCondition(match_type="prefix", path=("users", "profiles"))
```

### 在后缀中使用通配符

```python
MatchCondition(match_type="suffix", path=("cache", "*"))
```

### 按固定后缀匹配

```python
MatchCondition(match_type="suffix", path=("v1",))
```

## 字段 {#properties}

### [`match_type`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition/match_type) {#member-match_type-0}

类型：`NamespaceMatchType`。

命名空间的匹配方式。`"prefix"` 从路径开头匹配，`"suffix"` 从路径末尾匹配。

### [`path`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition/path) {#member-path-1}

类型：`NamespacePath`。

命名空间的路径模式。可以用 `"*"` 匹配该位置的任意一级路径。
