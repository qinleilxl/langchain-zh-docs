---
source: https://reference.langchain.com/python/langgraph.store/base/SearchItem
title: SearchItem
kind: class
descriptionZh: 表示搜索结果中的条目，并可携带相关性分数。
qualifiedName: langgraph.store.base.SearchItem
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L118
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

表示搜索结果中的条目，并可携带相关性分数。

继承 [`Item`](https://reference.langchain.com/python/langgraph.store/base/Item) 的存储值和元数据。带排序的搜索可以提供相关性或相似度分数。

## 签名 {#signature}

```python
SearchItem(
    namespace: tuple[str, ...],
    key: str,
    value: dict[str, Any],
    created_at: datetime,
    updated_at: datetime,
    score: float | None=None,
)
```

## 参数 {#parameters}

- <span id="namespace"></span>`namespace`（`tuple[str, ...]`）：条目的分层路径。
- <span id="key"></span>`key`（`str`）：条目在其命名空间内的唯一标识符。
- <span id="value"></span>`value`（`dict[str, Any]`）：条目的存储值。
- <span id="created_at"></span>`created_at`（`datetime`）：条目首次创建的时间。
- <span id="updated_at"></span>`updated_at`（`datetime`）：条目最近一次更新的时间。
- <span id="score"></span>`score`（`float | None`）：带排序的搜索所给出的相关性或相似度分数。未提供分数时为 `None`。

## 继承关系 {#extends}

- [`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    namespace: tuple[str, ...],
    key: str,
    value: dict[str, Any],
    created_at: datetime,
    updated_at: datetime,
    score: float | None=None,
) -> None
```

## 属性 {#properties}

- <span id="member-score-0"></span>[`score`](https://reference.langchain.com/python/langgraph.store/base/SearchItem/score)：带排序的搜索所给出的相关性或相似度分数。未提供分数时为 `None`。

## 继承的属性 {#inherited-properties}

- <span id="inherited-Item-value-0"></span>[`value`](https://reference.langchain.com/python/langgraph.store/base/Item/value)：保存的数据字典，可根据其中的键设置筛选条件。
- <span id="inherited-Item-key-1"></span>[`key`](https://reference.langchain.com/python/langgraph.store/base/Item/key)：条目在命名空间内的唯一标识符。
- <span id="inherited-Item-namespace-2"></span>[`namespace`](https://reference.langchain.com/python/langgraph.store/base/Item/namespace)：条目所属集合的分层路径，用字符串元组表示。例如，`("documents", 'user123')` 将条目归入 `documents` 下的 `user123` 集合。
- <span id="inherited-Item-created_at-3"></span>[`created_at`](https://reference.langchain.com/python/langgraph.store/base/Item/created_at)：创建条目的时间戳。
- <span id="inherited-Item-updated_at-4"></span>[`updated_at`](https://reference.langchain.com/python/langgraph.store/base/Item/updated_at)：最近一次更新条目的时间戳。

## 方法 {#methods}

### [`dict()`](https://reference.langchain.com/python/langgraph.store/base/SearchItem/dict) {#member-dict-0}

```python
dict(
    self,
) -> dict
```

将搜索结果转换为字典。在 [`Item.dict()`](https://reference.langchain.com/python/langgraph.store/base/Item/dict) 的结果中添加 `score` 键，值为搜索分数或 `None`。
