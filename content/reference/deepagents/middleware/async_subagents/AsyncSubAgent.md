---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent
title: AsyncSubAgent
kind: class
descriptionZh: 配置在远端 Agent Protocol 服务上运行的异步子智能体。
status: translated
qualifiedName: deepagents.middleware.async_subagents.AsyncSubAgent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L66
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

在远端 [Agent Protocol](https://github.com/langchain-ai/agent-protocol) 服务器上运行的异步子智能体规范。

异步子智能体通过 LangGraph SDK 连接到兼容 Agent Protocol 的服务器，以后台任务方式运行，主智能体可以监控或更新它们。

支持托管的 LangGraph Platform / LangSmith Deployment，也支持自托管服务器。连接托管服务时，SDK 会使用环境变量（`LANGGRAPH_API_KEY`、`LANGSMITH_API_KEY` 或 `LANGCHAIN_API_KEY`）自动处理身份验证。连接自托管服务器时，通过 `headers` 传入自定义身份验证信息。

> **进程内 ASGI 传输要求异步调用：** 省略 `url` 时，使用进程内 ASGI 传输连接本地服务器。只有从异步入口（如 `ainvoke`）调用父智能体才能使用此传输。同步的 `invoke` 路径需要提供可访问的 Agent Protocol 服务器 URL。
>
> **Beta 功能：** 开启追踪后，在同一部署内启动或更新子智能体（没有 `url`）会附带父智能体的 LangSmith 追踪标头，使接收方可将子运行嵌套在父追踪中。这一行为可能变化。
>
> 创建任务线程时会传入 `metadata={"subagent_name": ..., "parent_thread_id": ...}`。应用可用 `threads.search` 查找某个父智能体的子线程，子智能体的图工厂也可从该次运行的 `config["metadata"]` 读取这些值。`subagent_name` 对应本配置的 `name`。这一行为可能变化。
>
> 在同一部署内，启动和更新都使用父智能体当前的运行上下文，而非子智能体此前的上下文。排队的更新使用发送时的上下文，而不是开始执行时的上下文。远端子智能体（设置了 `url`）不会收到该上下文。

## 签名 {#signature}

```python
AsyncSubAgent()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    name: str,
    description: str,
    graph_id: str,
    url: NotRequired[str],
    headers: NotRequired[dict[str, str]],
    webhook: NotRequired[str],
    update_strategy: NotRequired[Literal['interrupt', 'enqueue']],
    notify_parent: NotRequired[bool],
    mode: NotRequired[Literal['isolated', 'fork']],
)
```

| 名称 | 类型 |
|------|------|
| `name` | `str` |
| `description` | `str` |
| `graph_id` | `str` |
| `url` | `NotRequired[str]` |
| `headers` | `NotRequired[dict[str, str]]` |
| `webhook` | `NotRequired[str]` |
| `update_strategy` | `NotRequired[Literal['interrupt', 'enqueue']]` |
| `notify_parent` | `NotRequired[bool]` |
| `mode` | `NotRequired[Literal['isolated', 'fork']]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name: str`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/name)
- <span id="member-description-1"></span>[`description: str`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/description)
- <span id="member-graph_id-2"></span>[`graph_id: str`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/graph_id)
- <span id="member-url-3"></span>[`url: NotRequired[str]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/url)
- <span id="member-headers-4"></span>[`headers: NotRequired[dict[str, str]]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/headers)
- <span id="member-webhook-5"></span>[`webhook: NotRequired[str]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/webhook)
- <span id="member-update_strategy-6"></span>[`update_strategy: NotRequired[Literal['interrupt', 'enqueue']]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/update_strategy)
- <span id="member-notify_parent-7"></span>[`notify_parent: NotRequired[bool]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/notify_parent)
- <span id="member-mode-8"></span>[`mode: NotRequired[Literal['isolated', 'fork']]`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent/mode)
