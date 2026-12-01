---
source: https://reference.langchain.com/python/langgraph.store/base/TTLConfig/omit_expired
title: omit_expired
kind: attribute
descriptionZh: 读取时是否排除已过期的条目。
qualifiedName: langgraph.store.base.TTLConfig.omit_expired
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L555
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`TTLConfig`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig#member-omit_expired-1)。

## 定义 {#signature}

```python
omit_expired: bool
```

## 说明 {#description}

读取时是否排除已过期的条目。若设为 `True` 且存储支持此选项，则即使清理任务还没删除过期内容，`get`、`search` 和命名空间列表也不会返回相应内容。未设置时默认为 `False`。
