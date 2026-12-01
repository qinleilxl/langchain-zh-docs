---
source: https://reference.langchain.com/python/langgraph.store/base/SearchOp/filter
title: filter
kind: attribute
descriptionZh: 按精确匹配或比较运算符筛选搜索结果。
qualifiedName: langgraph.store.base.SearchOp.filter
version: 4.3.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L250
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
---

用于按精确匹配或比较运算符筛选结果的键值对。

筛选条件支持精确匹配，也支持使用运算符比较。

## 签名 {#signature}

```python
filter: dict[str, Any] | None = None
```

## 说明 {#description}

**支持的运算符：**

- `$eq`：等于，和直接比较值的效果相同。
- `$ne`：不等于。
- `$gt`：大于。
- `$gte`：大于或等于。
- `$lt`：小于。
- `$lte`：小于或等于。

**示例**

直接精确匹配：

```python
{"status": "active"}
```

使用比较运算符：

```python
{"score": {"$gt": 4.99}}  # Score greater than 4.99
```

使用多个条件：

```python
{
    "score": {"$gte": 3.0},
    "color": "red"
}
```
