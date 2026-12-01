---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask
title: AsyncTask
kind: class
descriptionZh: 持久保存在智能体状态中的异步子智能体任务记录。
qualifiedName: deepagents.middleware.async_subagents.AsyncTask
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L192
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

持久保存在智能体状态中的异步子智能体任务记录。

## 签名 {#signature}

```python
AsyncTask()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    task_id: str,
    agent_name: str,
    thread_id: str,
    run_id: str,
    superseded_run_ids: NotRequired[list[str]],
    status: str,
    created_at: str,
    last_checked_at: str,
    last_updated_at: str,
)
```

## 字段与属性 {#properties}

- <span id="member-task_id-0"></span>[`task_id`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/task_id)（`str`）：任务的唯一标识符，与 `thread_id` 相同。
- <span id="member-agent_name-1"></span>[`agent_name`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/agent_name)（`str`）：正在运行的异步子智能体类型名称。
- <span id="member-thread_id-2"></span>[`thread_id`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/thread_id)（`str`）：远程服务器上的会话线程 ID。
- <span id="member-run_id-3"></span>[`run_id`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/run_id)（`str`）：该任务当前所知的最新运行 ID。已排队的后续运行可能还没有启动。
- <span id="member-superseded_run_ids-4"></span>[`superseded_run_ids`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/superseded_run_ids)（`NotRequired[list[str]]`）：后续运行排队前属于同一任务的较早运行 ID，按时间从早到晚排列。它们的通知不会将任务标为完成；取消任务时也会取消仍在运行的旧运行。仅在 `update_strategy="enqueue"` 时设置。
- <span id="member-status-5"></span>[`status`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/status)（`str`）：当前任务状态，例如 `"pending"`、`"running"`、`"waiting"`、`"success"`、`"error"` 或 `"cancelled"`。`"pending"` 表示最新一次运行尚未开始，早先的运行可能仍在处理。类型为 `str`，与 LangGraph SDK 的 `Run.status` 一致，无需在每个 SDK 调用处转换。Beta：`"waiting"` 表示子智能体暂停以等待用户审批或回答问题；用户在子智能体自己的会话中处理。这个行为可能改变。
- <span id="member-created_at-6"></span>[`created_at`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/created_at)（`str`）：任务创建时间。采用 UTC 的 ISO 8601 格式，精确到秒（`YYYY-MM-DDTHH:MM:SSZ`，如 `2024-01-15T10:30:00Z`）。
- <span id="member-last_checked_at-7"></span>[`last_checked_at`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/last_checked_at)（`str`）：最近一次通过 SDK 查询任务状态的时间。采用 UTC 的 ISO 8601 格式，精确到秒（`YYYY-MM-DDTHH:MM:SSZ`，如 `2024-01-15T10:30:00Z`）。
- <span id="member-last_updated_at-8"></span>[`last_updated_at`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncTask/last_updated_at)（`str`）：任务状态变更或通过更新工具发出后续消息的时间。采用 UTC 的 ISO 8601 格式，精确到秒（`YYYY-MM-DDTHH:MM:SSZ`，如 `2024-01-15T10:30:00Z`）。
