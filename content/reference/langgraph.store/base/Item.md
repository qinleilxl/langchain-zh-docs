---
source: https://reference.langchain.com/python/langgraph.store/base/Item
title: Item
kind: class
descriptionZh: 表示存储中的一条数据及其元数据。
qualifiedName: langgraph.store.base.Item
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L51
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

表示存储中的一条数据及其元数据。

条目包含存储值、键、命名空间以及创建和最近更新的时间。键在其命名空间内唯一。

## 签名 {#signature}

```python
Item(
    *,
    value: dict[str, Any],
    key: str,
    namespace: tuple[str, ...],
    created_at: datetime,
    updated_at: datetime,
)
```

## 参数 {#parameters}

- <span id="value"></span>`value`（`dict[str, Any]`）：保存的数据字典，可根据其中的键设置筛选条件。
- <span id="key"></span>`key`（`str`）：条目在命名空间内的唯一标识符。
- <span id="namespace"></span>`namespace`（`tuple[str, ...]`）：条目所属集合的分层路径，用字符串元组表示。例如，`("documents", 'user123')` 将条目归入 `documents` 下的 `user123` 集合。
- <span id="created_at"></span>`created_at`（`datetime`）：创建条目的时间戳。
- <span id="updated_at"></span>`updated_at`（`datetime`）：最近一次更新条目的时间戳。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    value: dict[str, Any],
    key: str,
    namespace: tuple[str, ...],
    created_at: datetime,
    updated_at: datetime,
)
```

## 属性 {#properties}

- <span id="member-value-0"></span>[`value`](https://reference.langchain.com/python/langgraph.store/base/Item/value)：保存的数据字典，可根据其中的键设置筛选条件。

- <span id="member-key-1"></span>[`key`](https://reference.langchain.com/python/langgraph.store/base/Item/key)：条目在命名空间内的唯一标识符。

- <span id="member-namespace-2"></span>[`namespace`](https://reference.langchain.com/python/langgraph.store/base/Item/namespace)：条目所属集合的分层路径，用字符串元组表示。例如，`("documents", 'user123')` 将条目归入 `documents` 下的 `user123` 集合。

- <span id="member-created_at-3"></span>[`created_at`](https://reference.langchain.com/python/langgraph.store/base/Item/created_at)：创建条目的时间戳。

- <span id="member-updated_at-4"></span>[`updated_at`](https://reference.langchain.com/python/langgraph.store/base/Item/updated_at)：最近一次更新条目的时间戳。

## 方法 {#methods}

### [`dict()`](https://reference.langchain.com/python/langgraph.store/base/Item/dict) {#member-dict-0}

```python
dict(
    self,
) -> dict
```

将条目转换为字典。字典包含 `namespace`、`key`、`value`、`created_at` 和 `updated_at`；其中命名空间转换为列表，时间戳转换为 ISO 格式字符串。
