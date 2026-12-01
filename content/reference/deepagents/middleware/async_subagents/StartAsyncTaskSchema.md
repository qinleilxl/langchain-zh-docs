---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/StartAsyncTaskSchema
title: StartAsyncTaskSchema
kind: class
descriptionZh: start_async_task 工具的输入结构。
qualifiedName: deepagents.middleware.async_subagents.StartAsyncTaskSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L265
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`start_async_task` 工具的输入结构。

## 签名 {#signature}

```python
StartAsyncTaskSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-description-0"></span>[`description`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/StartAsyncTaskSchema/description)（`str`）：详细说明要交给异步子智能体的任务。
- <span id="member-subagent_type-1"></span>[`subagent_type`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/StartAsyncTaskSchema/subagent_type)（`str`）：要使用的子智能体类型，必须是工具说明列出的类型之一。
