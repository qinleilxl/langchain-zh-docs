---
source: https://reference.langchain.com/python/langgraph.store/base/NotProvided
title: NotProvided
kind: class
descriptionZh: 用于区分参数未提供和显式传入 `None` 的哨兵类型。
qualifiedName: langgraph.store.base.NotProvided
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L37
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

用于区分参数未提供和显式传入 `None` 的哨兵类型。

库通过 `NOT_PROVIDED` 复用同一个实例。该实例在布尔判断中为假，`repr()` 返回 `"NOT_GIVEN"`。例如，省略写入操作的 TTL 时可以使用存储默认值；显式传入 `None` 则表示不过期。

## 签名 {#signature}

```python
NotProvided()
```
