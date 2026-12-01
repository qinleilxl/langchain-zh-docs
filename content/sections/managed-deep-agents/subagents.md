---
title: "Subagents"
titleZh: "子智能体"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-subagents"
descriptionZh: "将工作委派给在当前流程中或后台运行的托管子智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 子智能体

> 将工作委派给在当前流程中或后台运行的托管子智能体。

可以给托管智能体配置子智能体，用于委派专业或占用大量上下文的工作，例如研究某个主题、审阅一项修改，或把长任务交给异步子智能体在后台执行，让主智能体继续与用户对话。每个子智能体都有自己的提示词和上下文窗口，也可以使用独立的模型和工具。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

子智能体分为两类：

| 类型 | 智能体如何调用 | 适合用来 |
| - | - | - |
| 子智能体 | 通过 `task` 调用，等待其返回答案 | 需要先拿到结果才能继续的专项任务 |
| 异步子智能体 | 通过 `start_async_task` 启动后继续工作，子智能体完成时主动汇报 | 主智能体无需等待的长任务或并行工作 |

普通子智能体在主智能体的图内运行。Managed Deep Agents 为每个异步子智能体在同一部署中构建独立的图。两者都使用主智能体的[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)。关于开源 Deep Agents SDK 的实现，请参阅[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)和[异步子智能体](https://docs.langchain.com/oss/python/deepagents/async-subagents.md)。

> [!NOTE]
>
> 异步子智能体需要 `managed-deepagents>=0.10.0`。

## 声明子智能体 {#declare-a-subagent}

将子智能体定义加入[智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md)的 `subagents` 中。每个子智能体需要 `name` 和 `description`，主智能体根据描述决定何时委派。要将子智能体设为异步，请在它的定义中添加 `async`：

> [tab] 子智能体
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> agent = define_deep_agent(
>     name="research-assistant",
>     model="openai:gpt-6.1-sol",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Reviews a draft for accuracy and clarity.",
>             "system_prompt": "Review the draft and list concrete fixes.",
>         },
>     ],
> )
> ```

> [tab] 异步子智能体
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> agent = define_deep_agent(
>     name="research-assistant",
>     model="openai:gpt-6.1-sol",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in the background.",
>             "system_prompt": "Research the topic and report your findings.",
>             "async": True,
>         },
>     ],
> )
> ```

## 同步子智能体 {#subagents}

主智能体通过 `task` 工具运行子智能体并等待其答复。子智能体在主智能体的图内运行，使用其[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)。

每个智能体还会获得一个 `general-purpose` 子智能体，用于承接与已声明子智能体都不匹配的任务。参见[通用子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#the-general-purpose-subagent)。

### 子智能体会继承什么 {#what-a-subagent-inherits}

子智能体以主智能体配置为基础，再覆盖自身定义所设置的选项：

| 设置 | 行为 |
| - | - |
| `model`、`tools`、`permissions`、`interrupt_on` | 如果子智能体没有自己的设置，就使用主智能体的设置 |
| `system_prompt` | 只使用子智能体自己的提示词，不使用主智能体的[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md) |
| `skills` | 只加载子智能体列出的技能；列出 `"/skills/"` 可加载主智能体的技能 |
| `middleware`、`response_format` | 只使用子智能体的配置 |
| 记忆 | 不加载 |

在分叉模式下，子智能体会从主智能体对话的副本开始，并使用主智能体的指令、中间件、技能和记忆。参见[选择启动模式](https://docs.langchain.com/oss/python/deepagents/async-subagents.md#choose-a-launch-mode)。

### 选择 MCP 服务器 {#select-mcp-servers}

为子智能体设置 `mcp`，即可选择哪些 [MCP 服务器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)定义会提供工具。`mcp` 不影响子智能体的其他工具。

> [!NOTE]
>
> 为子智能体选择 MCP 服务器需要 `managed-deepagents>=0.10.2`。

| `mcp` 的值 | 子智能体 | 异步子智能体 |
| - | - | - |
| 省略 | 继承主智能体的工具 | 继承主智能体的 MCP 服务器 |
| 定义列表 | 仅保留列表中各定义提供的 MCP 工具，且主智能体也必须加载它们 | 仅加载这些定义 |
| `[]` 或 `None` | 没有 MCP 工具 | 没有 MCP 工具 |

异步子智能体仅连接所选服务器，也只会请求这些服务器的凭据。

主智能体上的 `mcp` 只能由[图工厂](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#select-configuration-per-run)设置。

```python agent.py expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import ManagedServerRuntime, connections, define_deep_agent, define_mcp

knowledge = define_mcp(
    servers={
        "langchainDocs": {"transport": "http", "url": "https://docs.langchain.com/mcp"},
        "notion": {
            "transport": "http",
            "url": "https://mcp.notion.com/mcp",
            "connection": connections.get("engineering-notion", {"type": "user"}),
        },
    },
)

planning = define_mcp(
    servers={
        "linear": {
            "transport": "http",
            "url": "https://mcp.linear.app/mcp",
            "connection": connections.get("engineering-linear", {"type": "user"}),
        },
    },
)

def agent(runtime: ManagedServerRuntime):
    return define_deep_agent(
        name="research-assistant",
        model="openai:gpt-5.5",
        mcp=[knowledge, planning],
        subagents=[
            {
                "name": "researcher",
                "description": "Answers questions from the docs and the team wiki.",
                "system_prompt": "Search the docs and Notion, and cite the pages you use.",
                "mcp": [knowledge],
            },
            {
                "name": "planner",
                "description": "Turns findings into Linear issues.",
                "system_prompt": "Create one Linear issue for each follow-up.",
                "mcp": [planning],
            },
        ],
    )
```

## 异步子智能体 {#async-subagents}

主智能体用 `start_async_task` 启动异步子智能体，后者在自己的线程中运行时，主智能体可以继续工作。子智能体完成后会主动汇报。

### 异步子智能体如何运行 {#how-async-subagents-run}

每个异步子智能体都是部署中的一张独立图，以智能体名与子智能体名命名，例如 `research-assistant--researcher`。构建时，Managed Deep Agents 读取智能体文件来发现异步子智能体，不会运行该文件。将每个子智能体直接写入 `subagents` 或某个变量，并固定 `name` 和 `async` 的值。由函数或循环生成的异步子智能体不会获得图，导致智能体启动失败。[图工厂](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#select-configuration-per-run)也可以声明异步子智能体，前提是它直接返回智能体定义。

通过 `mda dev` 或部署运行的智能体，还自带一个异步版本的 `general-purpose` 子智能体，从而可在前台或后台执行被委派的工作。

主智能体使用这些工具管理异步子智能体：

| 工具 | 功能 |
| - | - |
| `start_async_task` | 在线程中启动异步子智能体，并立即返回任务 ID |
| `check_async_task` | 获取任务状态，任务完成后还能获取结果 |
| `update_async_task` | 向任务发出新指令 |
| `cancel_async_task` | 停止运行中的任务 |
| `list_async_tasks` | 列出智能体的任务及其状态 |

这些工具随异步 `general-purpose` 子智能体一同提供，因此通过 `mda dev` 或部署运行的每个智能体都可以使用。使用 `mda eval` 运行的智能体则没有这些工具。

### 在子智能体完成时收到通知 {#get-notified-when-a-subagent-finishes}

不管主智能体正在工作、空闲，还是在等待审批，异步子智能体都会主动报告，主智能体不必用 `check_async_task` 轮询：

| 子智能体完成时主智能体的状态 | 行为 |
| - | - |
| 工作中 | 主智能体在每次模型调用前检查未完成的任务，因此会在运行过程中得到结果 |
| 空闲 | 子智能体会启动一次新运行来唤醒主智能体 |
| 暂停等待审批 | 现有审批不受影响；用户答复后，主智能体会收到结果 |

每项结果只报告一次。每次模型调用前，主智能体对每项未完成任务执行一次状态检查，耗时上限为 5 秒。

如果子智能体暂停等待审批，主智能体会看到任务处于 `waiting` 状态，直到有人在子智能体线程中答复。参见[在渠道中回复审批请求](#answer-approvals-in-channels)。

### 配置异步子智能体 {#configure-an-async-subagent}

不要为异步子智能体设置 `graph_id`、`url`、`headers` 或 `runnable`，因为 Managed Deep Agents 会自行构建和启动图。以下选项会传递给 Deep Agents：

| 选项 | 默认值 | 说明 |
| - | - | - |
| `update_strategy` | `"interrupt"` | `"enqueue"` 会把后续请求排在当前运行之后，而不是打断它 |
| `notify_parent` | `True` | 子智能体完成后，如果主智能体空闲就将其唤醒。若想自行处理结果，例如通过 `webhook`，请设置为 `False` |
| `webhook` | 未设置 | 每当子智能体的一次运行结束，Agent Server 就调用该 URL，并发送线程 ID、运行 ID 和状态。参见[通过应用交付结果](https://docs.langchain.com/oss/python/deepagents/async-subagents.md#deliver-results-through-your-app) |
| `mode` | `"isolated"` | `"fork"` 将主智能体的对话复制后提供给子智能体作为起点 |

各选项的具体行为见[异步子智能体](https://docs.langchain.com/oss/python/deepagents/async-subagents.md)。

要把其他部署上的智能体用作异步子智能体，请用其图 ID 和 `url` 声明，并且不要设置 `async`。Managed Deep Agents 会把它原样交给 Deep Agents。托管智能体的图 ID 即其 `name`。参见[远程子智能体](https://docs.langchain.com/oss/python/deepagents/async-subagents.md#http-transport-remote)。

### 异步子智能体会继承什么 {#what-an-async-subagent-inherits}

异步子智能体继承主智能体配置的方式与普通[子智能体](#what-a-subagent-inherits)相同。在分叉模式下，它以主智能体的对话副本为起点，但保留自己的提示词、工具和中间件，所以通常不会复用主智能体的[提示词缓存](https://docs.langchain.com/oss/python/deepagents/async-subagents.md#fork-mode)。

### 共享沙盒与追踪记录 {#share-the-sandbox-and-trace}

异步子智能体在不同于主智能体的新线程中启动。主智能体以同一用户身份启动它，因此两者共享沙盒。使用[私有线程](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)时，不同用户的子智能体运行会获得各自的沙盒。共享沙盒时，子智能体原样使用主智能体的文件，仅刷新连接器凭据。如果主智能体还未使用沙盒，则由子智能体创建，主智能体之后会使用同一个沙盒。

启用追踪后，异步子智能体的运行记录会出现在 LangSmith 的主智能体运行记录下。

### 在渠道中回复审批请求 {#answer-approvals-in-channels}

当智能体在[消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)中运行时，其异步子智能体会向同一渠道线程报告：

1. 用户在渠道线程中请智能体执行任务，智能体随后启动异步子智能体。
2. 如果子智能体暂停等待[审批](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#human-in-the-loop)，Slack 会在线程中显示请求，在那里答复就可恢复子智能体。其他渠道不会发布请求，请像处理任何其他[中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#respond-to-an-interrupt)一样，在 Studio 中或通过 API 恢复子智能体的线程。
3. 子智能体完成后，主智能体收到结果，并在线程中回复。仍在工作时就在当前运行中回复，空闲则在新运行中回复。关闭父级通知会阻止启动新运行。

Managed Deep Agents 不会把子智能体的答复直接发到渠道，由主智能体决定告诉用户什么。

### 评估智能体 {#evaluate-an-agent}

`mda eval` 不使用 Agent Server，因此不能评估声明了异步子智能体的智能体。被评估的智能体也没有异步 `general-purpose` 子智能体或异步任务工具。

## 另请参阅 {#see-also}

* [子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)
* [异步子智能体](https://docs.langchain.com/oss/python/deepagents/async-subagents.md)
* [智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md)
* [沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)
* [消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-subagents.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
