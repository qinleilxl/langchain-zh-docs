---
source: https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp
title: ListNamespacesOp
kind: class
descriptionZh: 列出并筛选存储中的命名空间。
qualifiedName: langgraph.store.base.ListNamespacesOp
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L368
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

列出并筛选存储中的命名空间。

可用此操作查看数据如何组织、查找指定集合，或浏览命名空间的层级结构。

## 签名 {#signature}

```python
ListNamespacesOp(
    match_conditions: tuple[MatchCondition, ...] | None = None,
    max_depth: int | None = None,
    limit: int = 100,
    offset: int = 0,
)
```

## 继承关系 {#extends}

- `NamedTuple`

## 示例 {#examples}

### 列出 `"documents"` 下的命名空间

```python
ListNamespacesOp(
    match_conditions=(MatchCondition(match_type="prefix", path=("documents",)),),
    max_depth=2
)
```

### 列出以 `"v1"` 结尾的命名空间

```python
ListNamespacesOp(
    match_conditions=(MatchCondition(match_type="suffix", path=("v1",)),),
    limit=50
)
```

## 字段 {#properties}

### [`match_conditions`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp/match_conditions) {#member-match_conditions-0}

类型：`tuple[MatchCondition, ...] | None`。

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

### [`max_depth`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp/max_depth) {#member-max_depth-1}

类型：`int | None`。

返回的命名空间路径最多保留多少层。更深的路径会截短至指定层数。

### [`limit`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp/limit) {#member-limit-2}

类型：`int`。

最多返回的命名空间数。默认为 `100`。

### [`offset`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp/offset) {#member-offset-3}

类型：`int`。

分页时跳过的命名空间数。默认为 `0`。
