---
source: https://reference.langchain.com/python/langgraph.store/base/NOT_PROVIDED
title: NOT_PROVIDED
kind: constant
descriptionZh: 表示调用方没有提供参数值的共享哨兵。
qualifiedName: langgraph.store.base.NOT_PROVIDED
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L48
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

表示调用方没有提供参数值的共享哨兵。

它是 [`NotProvided`](https://reference.langchain.com/python/langgraph.store/base/NotProvided) 的实例。`bool(NOT_PROVIDED)` 为 `False`，`repr(NOT_PROVIDED)` 返回 `"NOT_GIVEN"`。

## 定义 {#signature}

```python
NOT_PROVIDED = NotProvided()
```

在支持 TTL 的存储中，省略 `put()` 或 `aput()` 的 `ttl` 参数会使用此哨兵，并允许应用存储的 [`default_ttl`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig/default_ttl)。如果显式传入 `None`，则表示不过期。
