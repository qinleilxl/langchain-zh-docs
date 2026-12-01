---
source: https://reference.langchain.com/python/langgraph.store/base/TTLConfig/default_ttl
title: default_ttl
kind: attribute
descriptionZh: 新条目的默认生存时间，单位为分钟。
qualifiedName: langgraph.store.base.TTLConfig.default_ttl
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L563
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`TTLConfig`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig#member-default_ttl-2)。

## 定义 {#signature}

```python
default_ttl: float | None
```

## 说明 {#description}

新条目的默认生存时间，单位为分钟。若指定时长，条目会在最后一次访问后经过该时长时过期。读写都可刷新计时，读取时是否刷新还取决于 `refresh_on_read` 或该次操作的设置。未设置时默认是 `None`，表示不过期。
