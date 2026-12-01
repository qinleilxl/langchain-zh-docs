---
source: https://reference.langchain.com/python/langgraph.store/base/PutOp/ttl
title: ttl
kind: attribute
descriptionZh: 条目的生存时间（TTL），单位为分钟。
qualifiedName: langgraph.store.base.PutOp.ttl
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L526
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp#member-ttl-4)。

## 定义 {#signature}

```python
ttl: float | None = None
```

## 说明 {#description}

条目的生存时间（TTL），单位为分钟。默认值为 `None`，表示不过期。

如果存储支持 TTL，条目在最后一次访问后经过指定时间便会过期。读取（`get`、`search`）和写入（新增、更新）都可刷新计时，具体读取行为取决于 TTL 刷新配置。过期后，存储会尽力安排删除，并不保证立即删除。

这是 `PutOp` 本身的默认值。使用高层 `put()` 或 `aput()` 且省略 TTL 时，则可以应用存储的 [`default_ttl`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/default_ttl)。
