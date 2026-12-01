---
source: https://reference.langchain.com/python/langgraph.store/base/TTLConfig/sweep_interval_minutes
title: sweep_interval_minutes
kind: attribute
descriptionZh: 清理过期条目的间隔，单位为分钟。
qualifiedName: langgraph.store.base.TTLConfig.sweep_interval_minutes
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L570
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`TTLConfig`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig#member-sweep_interval_minutes-3)。

## 定义 {#signature}

```python
sweep_interval_minutes: int | None
```

## 说明 {#description}

清理过期条目的间隔，单位为分钟。若指定间隔，存储会按该间隔删除 TTL 已过期的条目。未设置时默认是 `None`，表示不定期清理。
