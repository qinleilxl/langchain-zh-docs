---
source: https://reference.langchain.com/python/langgraph.store/base/Item/dict
title: dict
kind: method
descriptionZh: 将条目转换为字典。
qualifiedName: langgraph.store.base.Item.dict
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L105
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`Item`](https://reference.langchain.com/python/langgraph.store/base/Item#member-dict-0)。

## 签名 {#signature}

```python
dict(
    self,
) -> dict
```

## 返回值 {#description}

将条目转换为字典。字典包含 `namespace`、`key`、`value`、`created_at` 和 `updated_at`；其中命名空间转换为列表，时间戳转换为 ISO 格式字符串。
