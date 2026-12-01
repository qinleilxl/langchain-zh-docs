---
source: https://reference.langchain.com/python/langgraph.store/base/TTLConfig/refresh_on_read
title: refresh_on_read
kind: attribute
descriptionZh: 读取（`get`、`search`）时默认是否刷新 TTL。
qualifiedName: langgraph.store.base.TTLConfig.refresh_on_read
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L548
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`TTLConfig`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig#member-refresh_on_read-0)。

## 定义 {#signature}

```python
refresh_on_read: bool
```

## 说明 {#description}

读取（`get`、`search`）时默认是否刷新 TTL。不设置时默认为 `True`。可以为单次操作显式指定 `refresh_ttl` 来覆盖此值。
