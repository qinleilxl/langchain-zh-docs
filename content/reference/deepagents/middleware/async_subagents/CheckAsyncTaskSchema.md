---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/CheckAsyncTaskSchema
title: CheckAsyncTaskSchema
kind: class
descriptionZh: check_async_task 工具的输入结构。
qualifiedName: deepagents.middleware.async_subagents.CheckAsyncTaskSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L272
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`check_async_task` 工具的输入结构。

## 签名 {#signature}

```python
CheckAsyncTaskSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-task_id-0"></span>[`task_id`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/CheckAsyncTaskSchema/task_id)（`str`）：工具 `start_async_task` 返回的任务 ID。请原样传入。
