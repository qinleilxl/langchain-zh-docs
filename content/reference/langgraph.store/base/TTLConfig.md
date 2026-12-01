---
source: https://reference.langchain.com/python/langgraph.store/base/TTLConfig
title: TTLConfig
kind: class
descriptionZh: 配置存储的生存时间（TTL）行为。
qualifiedName: langgraph.store.base.TTLConfig
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L545
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

配置存储的生存时间（TTL）行为。

TTL 控制条目在最后一次访问后保留多久。是否支持 TTL、清理过期条目以及在读取时隐藏过期条目，取决于所用存储实现。

## 类型定义 {#signature}

```python
class TTLConfig(TypedDict, total=False):
    refresh_on_read: bool
    omit_expired: bool
    default_ttl: float | None
    sweep_interval_minutes: int | None
```

## 继承关系 {#extends}

- `TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>这是使用 `total=False` 声明的类型化字典。从类型声明上看，各键都可以省略；具体存储实现可能要求提供某些配置。

## 字段 {#properties}

### [`refresh_on_read`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/refresh_on_read) {#member-refresh_on_read-0}

类型：`bool`。

读取（`get`、`search`）时默认是否刷新 TTL。不设置时默认为 `True`。可以为单次操作显式指定 `refresh_ttl` 来覆盖此值。

### [`omit_expired`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/omit_expired) {#member-omit_expired-1}

类型：`bool`。

读取时是否排除已过期的条目。若设为 `True` 且存储支持此选项，则即使清理任务还没删除过期内容，`get`、`search` 和命名空间列表也不会返回相应内容。未设置时默认为 `False`。

### [`default_ttl`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/default_ttl) {#member-default_ttl-2}

类型：`float | None`。

新条目的默认生存时间，单位为分钟。若指定时长，条目会在最后一次访问后经过该时长时过期。读写都可刷新计时，读取时是否刷新还取决于 `refresh_on_read` 或该次操作的设置。未设置时默认是 `None`，表示不过期。

### [`sweep_interval_minutes`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/sweep_interval_minutes) {#member-sweep_interval_minutes-3}

类型：`int | None`。

清理过期条目的间隔，单位为分钟。若指定间隔，存储会按该间隔删除 TTL 已过期的条目。未设置时默认是 `None`，表示不定期清理。
