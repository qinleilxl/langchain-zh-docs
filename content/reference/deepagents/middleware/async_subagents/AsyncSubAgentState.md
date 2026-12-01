---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentState
title: AsyncSubAgentState
kind: class
descriptionZh: 扩展智能体状态，用来跟踪异步子智能体的任务。
qualifiedName: deepagents.middleware.async_subagents.AsyncSubAgentState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L259
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

扩展智能体状态，用来跟踪异步子智能体的任务。

## 签名 {#signature}

```python
AsyncSubAgentState()
```

## 继承 {#extends}

`AgentState`

## 字段与属性 {#properties}

- <span id="member-async_tasks-0"></span>[`async_tasks`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentState/async_tasks)（`Annotated[NotRequired[dict[str, AsyncTask]], _tasks_reducer]`）：以任务 ID 为键的异步任务记录，由任务归并函数合并更新。
