---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/parent_ids
title: parent_ids
kind: attribute
descriptionZh: 与此事件关联的父级运行标识符列表。
qualifiedName: langchain_core.runnables.schema.BaseStreamEvent.parent_ids
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L150
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

与此事件关联的父级运行标识符列表。

根级事件的列表为空。

例如，`Runnable` A 调用 `Runnable` B 时，B 生成的事件的 `parent_ids` 字段会包含 A 的 ID。

父级 ID 按从根级到直接父级的顺序排列。

`astream_events` API 自 v2 起支持此字段；v1 返回空列表。

## 签名 {#signature}

```python
parent_ids: Sequence[str]
```
