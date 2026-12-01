---
title: "Async subagents"
titleZh: "异步子智能体"
source: "https://docs.langchain.com/oss/python/deepagents/async-subagents"
descriptionZh: "启动可并发执行的后台子智能体，让监督智能体继续与用户交互。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 异步子智能体

> 启动可并发执行的后台子智能体，让监督智能体继续与用户交互。

异步子智能体让监督智能体启动后台任务后立即返回。子智能体并发工作时，监督智能体可以继续与用户交互，随时查看任务状态、发送后续指令或取消任务。在 Agent Server 上，子智能体完成、失败或需要输入时还会主动通知监督智能体，无需轮询。

异步方式建立在[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)之上。同步子智能体会阻塞监督智能体直至完成；对于耗时较长、可并行或中途需要调整的任务，可以改用异步子智能体。

如需在托管智能体中使用异步子智能体，请通过 `async: true` 启用。见 [Managed Deep Agents 中的异步子智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-subagents.md#async-subagents)。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph TB
    User([User]) <--> Supervisor[Supervisor Agent]

    Supervisor --> |launch| Researcher[Researcher]
    Supervisor --> |launch| Coder[Coder]

    Researcher -.-> |notify| Supervisor
    Coder -.-> |notify| Supervisor
```

> [!NOTE]
>
> 异步子智能体可在任何实现了 [Agent Protocol](https://github.com/langchain-ai/agent-protocol) 的服务器上运行，例如 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 或自行托管的 Agent Protocol 服务器。每个子智能体独立于监督智能体运行。监督智能体通过 SDK 启动、查询、更新和取消任务。主动通知和 Webhook 需要 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)。

## 比较同步和异步子智能体 {#compare-sync-and-async-subagents}

| 维度 | 同步子智能体 | 异步子智能体 |
| - | - | - |
| **执行方式** | 监督智能体阻塞，直至子智能体完成 | 立即返回任务 ID，监督智能体继续运行 |
| **运行位置** | 位于监督智能体的同一次运行中 | 在服务器上使用自己的线程（Agent Server 或其他 Agent Protocol 服务器） |
| **并发** | 可并行，但会阻塞 | 可并行且不阻塞 |
| **结果** | 作为工具结果返回 | 在 Agent Server 上，子智能体通知监督智能体；其他情况下由监督智能体调用 `check_async_task` |
| **任务执行中更新** | 不支持 | 通过 `update_async_task` 发送后续指令 |
| **取消** | 除非停止监督智能体，否则无法取消 | 通过 `cancel_async_task` 取消任务 |
| **状态** | 无状态，各次调用间不保留状态 | 有状态，在自己的线程中跨多次交互保留状态 |
| **适用场景** | 智能体继续之前必须等待结果的任务 | 通过聊天交互管理的耗时复杂任务 |

## 配置异步子智能体 {#configure-async-subagents}

将异步子智能体定义为一组 [`AsyncSubAgent`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent) 规范，每个规范都指向一个 Agent Protocol 服务器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import AsyncSubAgent, create_deep_agent

async_subagents = [
    AsyncSubAgent(
        name="researcher",
        description="Research agent for information gathering and synthesis",
        graph_id="researcher",
        # No url → ASGI transport (co-deployed in the same deployment)
    ),
    AsyncSubAgent(
        name="coder",
        description="Coding agent for code generation and review",
        graph_id="coder",
        # url="https://coder-deployment.langsmith.dev"  # Optional: HTTP transport for remote
    ),
]

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    subagents=async_subagents,
)
```

| 字段 | 类型 | 说明 |
| - | - | - |
| `name` | `str` | 必填。唯一标识符，监督智能体启动任务时使用。 |
| `description` | `str` | 必填。说明子智能体能做什么，监督智能体据此选择委派对象。 |
| `graph_id` | `str` | 必填。Agent Protocol 服务器上的图 ID（或助手 ID）。对基于 LangGraph 的部署，必须匹配在 `langgraph.json` 中注册的图。 |
| `url` | `str` | 可选。省略时使用 ASGI 传输（同一进程内）；指定后则通过 HTTP 连接远程 Agent Protocol 服务器。 |
| `headers` | `dict[str, str]` | 可选。请求远程服务器时添加的请求头，可用于自行托管的 Agent Protocol 服务器的自定义身份验证。 |
| `mode` | `"isolated" \| "fork"` | 可选。控制子智能体启动时接收的对话上下文。默认为 `"isolated"`。见[选择启动模式](#choose-a-launch-mode)。 |
| `update_strategy` | `"interrupt" \| "enqueue"` | 可选。控制运行尚未结束时，`update_async_task` 如何发送后续指令。默认为 `"interrupt"`。见[了解生命周期](#understand-the-lifecycle)。 |
| `webhook` | `str` | 可选。该子智能体每次运行结束时，Agent Server 会调用此 URL。见[通过应用交付结果](#deliver-results-through-your-app)。 |
| `notify_parent` | `bool` | 可选。是否允许子智能体在完成或失败时唤醒空闲的监督智能体。默认为 `True`。 |

对于基于 LangGraph 的共同部署，请在同一个 `langgraph.json` 文件中注册所有图：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "graphs": {
    "supervisor": "./src/supervisor.py:graph",
    "researcher": "./src/researcher.py:graph",
    "coder": "./src/coder.py:graph"
  }
}
```

## 使用异步子智能体工具 {#use-the-async-subagent-tools}

[`AsyncSubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware) 会在配置异步子智能体时加入 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)，为监督智能体提供五个工具：

| 工具 | 用途 | 返回值 |
| - | - | - |
| `start_async_task` | 启动新的后台任务 | 任务 ID（立即返回） |
| `check_async_task` | 查询任务当前状态，以及结果、错误或需要用户回应的问题 | 状态，以及结果、错误或待处理请求 |
| `update_async_task` | 向任务发送新指令 | 告知后续指令已开始执行或加入队列 |
| `cancel_async_task` | 停止任务 | 确认结果 |
| `list_async_tasks` | 列出被跟踪的任务和实时状态，可以按状态筛选 | 各任务状态（不含任务结果） |

监督智能体的 LLM 以普通方式调用这些工具。中间件自动创建线程、管理运行和持久化状态。

### 了解生命周期 {#understand-the-lifecycle}

典型的交互按以下顺序进行：

> [!NOTE]
>
> 在 Agent Server 上，监督智能体无需查询任务，子智能体完成时会通知它。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant User
    participant Supervisor
    participant Researcher

    User->>Supervisor: "Research topic X"
    Supervisor->>Researcher: start_async_task("topic X")
    Researcher-->>Supervisor: task_id (immediately)
    Supervisor-->>User: "I have started the research. You can keep chatting while it runs."

    Note over User,Supervisor: User keeps chatting with the supervisor
    Note over Researcher: Researcher working...

    Researcher-->>Supervisor: notification: success + result
    Note over Supervisor: Woken by the notification
    Supervisor-->>User: "The research is done. Here is what it found..."
```

* **启动**：在服务器上创建新线程，按[启动模式](#choose-a-launch-mode)决定输入并启动一次运行。隔离模式只发送任务说明；分叉模式还发送父智能体当前实际使用的对话历史。`start_async_task` 将线程 ID 作为任务 ID 返回。
* **查询**：获取任务当前状态，以及结果、错误或需要用户回应的问题。
* **更新**：在同一线程上创建一次新运行。默认会中断上一次运行，子智能体带上完整对话历史与新指令重新开始。任务 ID 不变。
* **取消**：调用服务器的 `runs.cancel()`，并将任务标记为 `"cancelled"`。
* **列出**：遍历所有被跟踪的任务。对尚未结束的任务，并行向服务器查询实时状态；对已处于终止状态的任务（`success`、`error`、`timeout`、`cancelled`、`interrupted`）使用缓存状态。

若要让后续指令等待，设置 `update_strategy="enqueue"`。这样，**更新**操作会将新运行排在当前运行之后；开始前任务为 `pending`。取消任务也会取消仍在运行的较早任务运行。
如果当前运行在后续运行开始前因等待输入或批准而暂停，后续运行仍会开始，原请求会被丢弃。

> [!NOTE]
>
> `update_strategy` 要求 `deepagents>=0.7.30`，目前处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段。API 和行为可能随版本变化。

如果子智能体暂停并等待输入或批准，**查询**和**列出**都会将其报告为 `waiting`。更新 `waiting` 任务会丢弃它未处理的请求。取消时只会把它标记为 `"cancelled"`，因为此时没有正在执行的运行。见[处理正在等待输入的子智能体](#handle-subagents-waiting-for-input)。

在 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 上，子智能体完成、失败或需要输入时会通知监督智能体。如果监督智能体正在工作，则会在下一次模型调用前收到通知。当子智能体完成或失败且双方位于[同一部署](#single-deployment)时，空闲的监督智能体会启动一次新运行。只有深度智能体类型的子智能体可以唤醒空闲的监督智能体。等待输入的子智能体不会唤醒监督智能体；通知会在监督智能体下次运行时送达。

> [!NOTE]
>
> 任务通知要求 `deepagents>=0.7.26`，通知元数据要求 `deepagents>=0.7.33`。这些功能处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段，API 和行为可能随版本变化。

监督智能体以 `HumanMessage` 的形式接收每条通知。通知可以包含图像或其他多模态媒体。每条通知都有元数据：`source` 为 `"async_subagent"`，`data` 为 [`TaskEvent`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/TaskEvent)（`task_id`、`agent_name`、`status`、`run_id`）。可用 `get_notification_metadata` 读取，以便将通知和用户消息区别展示：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.messages import get_notification_metadata

for message in state["messages"]:
    metadata = get_notification_metadata(message)
    if metadata and metadata["source"] == "async_subagent":
        event = metadata["data"]
        print(event["agent_name"], event["status"])  # success, error, timeout, cancelled, or waiting
```

> [!NOTE]
>
> 异步子智能体的拒绝结果要求 `deepagents>=0.7.33`。

如果子智能体因模型拒绝而结束运行，监督智能体只会收到一条简短说明，不会收到拒绝回复本身。见[模型拒绝](https://docs.langchain.com/oss/python/deepagents/subagents.md#model-refusals)。

### 通过应用交付结果 {#deliver-results-through-your-app}

> [!NOTE]
>
> `webhook` 和 `notify_parent` 要求 `deepagents>=0.7.30`。`notify_parent` 处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段，API 和行为可能随版本变化。

设置 `webhook` 后，子智能体每次运行结束时，Agent Server 都会调用你的应用。调用包含线程 ID、运行 ID、状态和元数据，其中包括 `parent_thread_id` 与 `subagent_name`。若想通过应用交付结果，而不唤醒监督智能体，还应关闭父智能体通知。监督智能体运行期间仍会收到通知。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import AsyncSubAgent

async_subagents = [
    AsyncSubAgent(
        name="researcher",
        description="Research agent for information gathering and synthesis",
        graph_id="researcher",
        webhook="https://my-app.example.com/hooks/subagent-finished",
        notify_parent=False,  # Your app delivers the result
    ),
]
```

## 处理正在等待输入的子智能体 {#handle-subagents-waiting-for-input}

> [!NOTE]
>
> `waiting` 状态要求 `deepagents>=0.7.26`，处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段。API 和行为可能随版本变化。

子智能体通过 `interrupt()` 或[人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)暂停并等待输入或批准时，`check_async_task` 和 `list_async_tasks` 都会报告 `waiting`。只有 `check_async_task` 会同时返回未处理的中断。监督智能体不能代表用户回复或批准，这个请求应交由用户处理。

你的应用需要在子智能体自己的线程上提供答复。任务 ID 就是子智能体的线程 ID：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph_sdk import get_client


async def answer_waiting_subagent(task_id: str, graph_id: str, answer: object) -> None:
    client = get_client()  # Pass url=... for a subagent on another deployment
    thread = await client.threads.get(task_id)  # The task ID is the subagent's thread ID
    interrupt = next(iter(thread["interrupts"].values()))[0]
    await client.runs.create(
        task_id,
        graph_id,
        command={"resume": {interrupt["id"]: answer}},
    )
```

收到答复后，子智能体完成时会像往常一样通知监督智能体。若子智能体需要向监督智能体而非用户询问信息，让它在结果中提出请求，监督智能体通过 `update_async_task` 回复。

## 了解状态管理 {#understand-state-management}

任务元数据存储在监督智能体图上的专用状态通道（`async_tasks`），与消息历史分开。这样做是因为上下文窗口填满时，深度智能体会[压缩消息历史](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#summarization)。如果任务 ID 只存在于工具消息中，就可能在压缩过程中丢失。专用通道确保即使经历多轮摘要，监督智能体也总能通过 `list_async_tasks` 找到任务。

每项被跟踪的任务都会记录任务 ID、智能体名称、线程 ID、运行 ID、状态和时间戳（`created_at`、`last_checked_at`、`last_updated_at`）。

### 查找监督智能体下的子智能体线程 {#find-a-supervisors-subagent-threads}

> [!NOTE]
>
> 为线程打标签要求 `deepagents>=0.7.26`，处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段。API 和行为可能随版本变化。

`start_async_task` 为每个子智能体创建线程时使用 `metadata={"parent_thread_id": ...}`，将监督智能体的线程 ID 写入元数据。可以通过它查找监督智能体下的子智能体线程，也可以在子智能体的图工厂函数中读取监督智能体的线程：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.runnables import RunnableConfig
from langgraph_sdk import get_client

from deepagents import create_deep_agent


async def find_subagent_threads(parent_thread_id: str) -> list[dict]:
    client = get_client()
    return await client.threads.search(metadata={"parent_thread_id": parent_thread_id})


def researcher(config: RunnableConfig):
    # Set when a supervisor launched this run with `start_async_task`
    parent_thread_id = (config.get("metadata") or {}).get("parent_thread_id")
    return create_deep_agent(
        model="openai:gpt-5.5",
        system_prompt="You research topics thoroughly.",
    )
```

例如，子智能体可通过 `parent_thread_id` 查找并复用监督智能体的[线程级沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md#thread-scoped-default)。请先验证调用方有权访问该线程，因为任何拥有该线程访问权的人都可以编辑其元数据。

## 选择传输方式 {#choose-a-transport}

### ASGI 传输（同一部署） {#asgi-transport-co-deployed}

子智能体规范省略 `url` 字段时，LangGraph SDK 采用 ASGI 传输，即 SDK 调用通过进程内函数完成，而不是走 HTTP。对于基于 LangGraph 的部署，要求在同一个 `langgraph.json` 中注册两个图。

ASGI 传输没有网络延迟，也不需要额外配置身份验证。子智能体仍在独立线程中运行并拥有自己的状态。这是推荐的默认方式。

### HTTP 传输（远程） {#http-transport-remote}

添加 `url` 字段可切换到 HTTP 传输，SDK 通过网络调用远程 Agent Protocol 服务器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import AsyncSubAgent

AsyncSubAgent(
    name="researcher",
    description="Research agent",
    graph_id="researcher",
    url="https://my-research-deployment.langsmith.dev",
)
```

对于 LangGraph 部署，LangGraph SDK 使用环境变量中的 `LANGSMITH_API_KEY`（或 `LANGGRAPH_API_KEY`）进行身份验证。自行托管的 Agent Protocol 服务器可能使用其他身份验证机制。

当子智能体需要独立扩缩容、不同的资源配置，或由不同团队维护时，使用 HTTP 传输。

## 选择启动模式 {#choose-a-launch-mode}

每个 [`AsyncSubAgent`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent) 规范的 `mode` 字段决定任务启动时向子智能体传递哪些对话上下文。

| 模式 | 行为 |
| - | - |
| `"isolated"`（默认） | 仅发送委派任务的详细说明。子智能体从空白上下文开始，不知道父智能体的对话历史。 |
| `"fork"` | 发送启动时的父智能体对话快照，之后紧接任务说明。子智能体在后台工作时可以利用该上下文。 |

大多数任务适合 `"isolated"`。子智能体需要已有上下文时，选择 `"fork"`；例如，用 `"fork"` 启动后台写作智能体，使它沿用对话中已经确定的风格和语气。

### 分叉模式 {#fork-mode}

> [!WARNING]
>
> 分叉模式是实验性功能，未来版本可能会改变。

在任意 `AsyncSubAgent` 规范中设置 `mode="fork"`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async_subagents=[
    {
        "name": "drafter",
        "description": "Drafts documents based on the conversation context",
        "graph_id": "drafter",
        "mode": "fork",
    }
]
```

启动时，`start_async_task` 发送父智能体当前实际使用的对话历史快照，然后发送任务说明。如果父智能体压缩过历史，快照会包含压缩后的上下文，不会包含每条原始消息。父智能体之后收到的消息不会转发给子智能体。

子智能体在服务器的新线程上启动。分叉模式将对话消息作为运行输入发送，不会复制父智能体的检查点历史或全部状态。元数据可以将新线程与监督智能体关联，但这种关联本身不会传递对话上下文。

**复用提示词缓存。** 要使分叉对话前缀命中缓存，请为远程智能体配置与父智能体相同的模型、系统提示词、工具以及提示词处理中间件。分叉模式只复制对话历史，不会同步这些设置。匹配配置只是必要条件，渲染后的前缀也必须一致，且能否命中仍取决于提供商。

## 选择部署拓扑 {#choose-a-deployment-topology}

### 单个部署 {#single-deployment}

单个部署意味着所有智能体共用同一服务器，并使用 ASGI 传输。对于基于 LangGraph 的部署，请在同一个 `langgraph.json` 中注册所有图。建议从这种方式开始：只需要管理一台服务器，智能体之间没有网络延迟。

### 分离部署 {#split-deployment}

监督智能体位于一台服务器，子智能体位于另一台服务器，二者通过 HTTP 传输。适用于子智能体需要不同的计算资源配置或独立扩缩容的场景。

### 混合部署 {#hybrid}

在混合部署中，部分子智能体与监督智能体共同部署，使用 ASGI；其他子智能体远程部署，使用 HTTP：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import AsyncSubAgent

async_subagents = [
    AsyncSubAgent(
        name="researcher",
        description="Research agent",
        graph_id="researcher",
        # No url → ASGI (co-deployed)
    ),
    AsyncSubAgent(
        name="coder",
        description="Coding agent",
        graph_id="coder",
        url="https://coder-deployment.langsmith.dev",
        # url present → HTTP (remote)
    ),
]
```

## 最佳实践 {#best-practices}

### 为本地开发增加工作进程池容量 {#size-the-worker-pool-for-local-development}

使用 `langgraph dev` 在本地运行时，请扩大工作进程池，以容纳并发子智能体运行。每个活动运行占用一个工作槽位。一个监督智能体加上三个并发子智能体任务，需要四个槽位（一个给监督智能体，三个给子智能体）。容量不足会导致任务排队。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
langgraph dev --n-jobs-per-worker 10
```

### 写清楚子智能体说明 {#write-clear-subagent-descriptions}

监督智能体根据说明选择要启动的子智能体。请具体描述它能执行哪些操作：

```python Good theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import AsyncSubAgent

AsyncSubAgent(
    name="researcher",
    description="Conducts in-depth research using web search. Use for questions requiring multiple searches and synthesis.",
    graph_id="researcher",
)
```

```python Bad theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import AsyncSubAgent

AsyncSubAgent(
    name="helper",
    description="helps with stuff",
    graph_id="helper",
)
```

### 追踪子智能体运行 {#trace-subagent-runs}

在基于 LangGraph 的部署中，异步子智能体的每次运行都是标准 LangGraph 运行，可以在 LangSmith 中完整查看。监督智能体的追踪记录包含对 `start_async_task`、`check_async_task`、`update_async_task`、`cancel_async_task` 和 `list_async_tasks` 的调用。默认情况下，子智能体每次运行都单独显示为一条追踪记录。使用线程 ID（任务 ID）可以将子智能体的追踪记录与监督智能体对应起来。

位于同一部署中的子智能体还会收到监督智能体的追踪请求头。如果希望在监督智能体的追踪记录中以嵌套方式展示子智能体的运行，请让子智能体的图使用这些请求头。见 [Agent Server 上的分布式追踪](https://docs.langchain.com/langsmith/agent-server-distributed-tracing.md)。

## 故障排查 {#troubleshooting}

### 监督智能体启动后立即轮询 {#supervisor-polls-immediately-after-launch}

**问题**：监督智能体启动任务后立即循环调用 `check_async_task`，异步执行变成了阻塞式执行。

**解决方法**：监督智能体无需主动查询。在 Agent Server 上，子智能体完成、失败或需要输入时会主动通知监督智能体。`start_async_task` 的工具说明已指示模型不要在启动后立即查询状态。如果仍在轮询，请在监督智能体的系统提示词中进一步明确这一点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    system_prompt="""...your instructions...

    After launching an async subagent, ALWAYS return control to the user.
    Never call check_async_task immediately after launch.""",
    subagents=async_subagents,
)
```

### 监督智能体报告过时状态 {#supervisor-reports-stale-status}

**问题**：监督智能体未重新查询，而是报告对话中较早的任务状态。

**解决方法**：`check_async_task` 和 `list_async_tasks` 的工具说明会告知模型，对话历史中的状态可能已过时。如果问题仍存在，可以添加指令，要求在报告状态前调用 `check_async_task` 或 `list_async_tasks`。启用通知后，监督智能体无需查询就能了解到每次状态变更。

### 查询任务 ID 失败 {#task-id-lookup-failures}

**问题**：监督智能体截断任务 ID 或改变了格式，导致 `check_async_task` 或 `cancel_async_task` 失败。

**解决方法**：每项工具的任务 ID 参数说明都会指示模型传入完整 ID。如果仍被截断，通常是特定模型的行为。换用其他模型，或在系统提示词中要求“始终使用完整的 task\_id，不要截断或缩写”。

### 子智能体排队而未运行 {#subagent-launches-queue-instead-of-running}

**问题**：子智能体不启动，或等待很久才启动。

**解决方法**：可能是工作进程池已满。通过 `--n-jobs-per-worker` 增加容量。见[设置工作进程池容量](#size-the-worker-pool-for-local-development)。

## 参考实现 {#reference-implementation}

[async-deep-agents](https://github.com/langchain-ai/async-deep-agents) 仓库包含可实际部署到 LangSmith Agent Server 的 Python 和 TypeScript 示例，展示如何让监督智能体在后台运行研究员和编码员子智能体。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/async-subagents.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
