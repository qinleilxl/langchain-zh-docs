---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/TaskEvent
title: TaskEvent
kind: class
descriptionZh: 报告异步子智能体任务结束或暂停的事件。
status: translated
qualifiedName: deepagents.middleware.async_subagents.TaskEvent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L475
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

异步子智能体向发起任务的智能体报告的结果，表示任务如何结束或暂停。

通知消息的元数据来源为 `"async_subagent"`；通过 `get_notification_metadata(message).get("data")` 读取事件。已弃用的 `additional_kwargs["deepagents_notification"]` 也保存同一事件。

> **Beta 功能：** 此结构可能变化。

## 签名 {#signature}

```python
TaskEvent()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    task_id: str,
    agent_name: str,
    status: Literal['success', 'error', 'timeout', 'cancelled', 'waiting'],
    run_id: NotRequired[str],
)
```

| 名称 | 类型 |
|------|------|
| `task_id` | `str` |
| `agent_name` | `str` |
| `status` | `Literal['success', 'error', 'timeout', 'cancelled', 'waiting']` |
| `run_id` | `NotRequired[str]` |

## 属性 {#properties}

- <span id="member-task_id-0"></span>[`task_id: str`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/TaskEvent/task_id)：任务 ID，即子智能体的线程。
- <span id="member-agent_name-1"></span>[`agent_name: str`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/TaskEvent/agent_name)：异步子智能体的名称，对应任务的 `AsyncTask.agent_name`。
- <span id="member-status-2"></span>[`status: Literal['success', 'error', 'timeout', 'cancelled', 'waiting']`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/TaskEvent/status)：`waiting` 表示子智能体已暂停，等待输入或批准；`cancelled` 表示该运行已在服务器端取消。
- <span id="member-run_id-3"></span>[`run_id: NotRequired[str]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/TaskEvent/run_id)：已经结束的子智能体运行 ID。
