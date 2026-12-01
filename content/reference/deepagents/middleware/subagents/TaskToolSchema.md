---
source: https://reference.langchain.com/python/deepagents/middleware/subagents/TaskToolSchema
title: TaskToolSchema
kind: class
descriptionZh: task 工具的输入结构。
qualifiedName: deepagents.middleware.subagents.TaskToolSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/subagents.py#L498
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`task` 工具的输入结构。

## 签名 {#signature}

```python
TaskToolSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-description-0"></span>[`description`](https://reference.langchain.com/python/deepagents/middleware/subagents/TaskToolSchema/description)（`str`）：详细描述子智能体要独立完成的任务。提供所有必要背景，并明确预期的输出格式。
- <span id="member-subagent_type-1"></span>[`subagent_type`](https://reference.langchain.com/python/deepagents/middleware/subagents/TaskToolSchema/subagent_type)（`str`）：要使用的子智能体类型，必须是工具说明列出的类型之一。
