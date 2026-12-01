---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/ListAsyncTasksSchema
title: ListAsyncTasksSchema
kind: class
descriptionZh: list_async_tasks 工具的输入结构。
qualifiedName: deepagents.middleware.async_subagents.ListAsyncTasksSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L291
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`list_async_tasks` 工具的输入结构。

## 签名 {#signature}

```python
ListAsyncTasksSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-status_filter-0"></span>[`status_filter`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/ListAsyncTasksSchema/status_filter)（`Literal["running", "pending", "waiting", "success", "error", "cancelled", "all"] | None = None`）：按状态筛选。可选 `"running"`、`"pending"`、`"waiting"`、`"success"`、`"error"`、`"cancelled"` 或 `"all"`；默认按 `"all"` 处理。
