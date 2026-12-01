---
source: https://reference.langchain.com/python/langgraph.store/base/SearchOp/refresh_ttl
title: refresh_ttl
kind: attribute
descriptionZh: 是否刷新返回条目的生存时间（TTL）。
qualifiedName: langgraph.store.base.SearchOp.refresh_ttl
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L301
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp#member-refresh_ttl-5)。

## 定义 {#signature}

```python
refresh_ttl: bool = True
```

## 说明 {#description}

是否刷新返回条目的生存时间（TTL）。默认为 `True`。如果条目没有设置 TTL，或者所用存储适配器未启用 TTL 功能，此字段不起作用。

高层搜索接口的默认刷新行为可以通过 [`TTLConfig.refresh_on_read`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/refresh_on_read) 配置。
