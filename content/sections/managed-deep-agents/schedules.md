---
title: "Add schedules to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加定时计划"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules"
descriptionZh: "为 Managed Deep Agents 部署声明托管 Cron 计划，或在运行时创建计划。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加定时计划

> 为 Managed Deep Agents 部署声明托管 Cron 计划，或在运行时创建计划。

Managed Deep Agents 可按 Cron 计划运行智能体。执行 `mda deploy` 部署项目后，系统会在部署上线时将每份计划配置为一个 LangSmith Cron 任务。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 项目结构 {#project-structure}

定时计划在项目的 `schedules/` 目录中声明，每个文件定义一个计划：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  schedules/
    daily_digest.py
```

## 添加定时计划 {#add-a-schedule}

文件名会成为托管计划的名称。

计划模块必须定义一个名为 `schedule` 的声明。

```python schedules/daily_digest.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_schedule

schedule = define_schedule(
    cron="0 8 * * 1-5",
    timezone="America/Los_Angeles",
    prompt="Write the daily digest.",
)
```

## 配置计划输入 {#configure-schedule-input}

每个定时计划必须且只能定义以下一项：

* `prompt`：自然语言提示词。Cron 触发时，Managed Deep Agents 会把它转换为用户消息。
* `input`：结构化 LangGraph 输入对象。如果需要传入自定义图输入而不是单个提示词，使用此项。

```python schedules/nightly_sweep.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_schedule

schedule = define_schedule(
    cron="30 2 * * *",
    input={
        "messages": [
            {"role": "user", "content": "Sweep stale tickets and summarize changes."}
        ]
    },
)
```

`cron` 必须是标准五字段 Cron 表达式，顺序为分、时、月中的日、月和星期。省略 `timezone` 时，LangSmith Cron 任务使用 UTC。

## 选择线程行为 {#choose-thread-behavior}

定时计划默认使用临时线程。Managed Deep Agents 为每次运行创建新线程，并在运行完成后请求 LangSmith 删除该临时线程。

如果多次定时运行要共享同一段线程历史，请使用持久线程。省略 `id` 时，`mda deploy` 会根据智能体名和计划名为计划创建线程。重命名计划文件会开始一个新线程。要指定某个线程，将 `id` 设为 UUID。`mda deploy` 会创建不存在的线程，并拒绝由其他调用者持有的线程。

> [!NOTE]
>
> 省略 `id` 需要 `managed-deepagents>=0.10.2`。早期版本要求提供现有线程的 UUID。

### 声明持久线程计划 {#declare-the-persistent-schedule}

> [!NOTE]
>
> 下列示例需要[持久记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)。

```python schedules/nightly_memory.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_schedule

schedule = define_schedule(
    cron="0 3 * * *",
    prompt="Review the current project memory and list follow-up tasks.",
    thread={"mode": "persistent"},
)
```

## 将结果发送到 Slack {#deliver-results-to-slack}

设置 `deliver_to`，通过已配置的 [Slack 渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)发布最终回复。

请使用 Slack 频道 ID，因为定时运行没有来源线程。

> [!NOTE]
>
> 定时投递需要 `managed-deepagents>=0.4.0`。

```python schedules/monday_greeting.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_schedule

schedule = define_schedule(
    cron="0 9 * * 1",
    prompt="Write a short Monday greeting.",
    deliver_to={
        "channel": "slack",
        "to": {
            "type": "provider_conversation",
            "conversation_id": "C0123456789",
        },
    },
)
```

Slack 机器人必须能够访问目标频道。

## 使用静态声明 {#use-static-declarations}

定时计划声明会在编译时提取，因此配置必须可以静态序列化：

* 使用字面量、列表、字典，以及对顶层字面常量的引用。

* 不要读取环境变量、调用函数、使用 `**kwargs` 或动态计算计划值。

如果需要动态行为，请写入智能体、工具、中间件或运行时上下文。

## 在本地测试定时计划 {#test-schedules-locally}

`mda dev` 会为 `schedules/` 中的每项计划在本地服务器上创建 Cron 任务，使计划像在部署中一样触发。`schedules/` 发生变化时，`mda dev` 会删除并重建这些任务。调试时可以传入 `--no-schedules` 阻止计划触发。

> [!NOTE]
>
> 本地定时计划需要 `managed-deepagents>=0.9.3`。早期版本只会在启动时列出计划，不会执行。

## 部署定时计划 {#deploy-schedules}

先用 [`mda dev`](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli#develop-locally) 在本地测试，再用 [`mda deploy`](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy) 部署。在 LangSmith 中打开部署的追踪记录，检查模型调用、工具调用、错误和延迟。

部署达到 `DEPLOYED` 状态后，`mda deploy` 会删除先前 `schedules/` 声明创建的 Cron 任务，再按当前声明创建新任务。删除本地计划文件并重新部署，会移除对应的托管 Cron 任务。运行时创建的计划不受影响。

> [!WARNING]
>
> 如果带 `--no-wait` 部署，CLI 会触发远程构建，并在部署达到 `DEPLOYED` 状态前退出，所以这次调用不会同步定时计划。添加、更改或移除计划时，请在不传入 `--no-wait` 的情况下运行 `mda deploy`。

## 在运行时创建定时计划 {#create-schedules-at-runtime}

> [!NOTE]
>
> 运行时计划需要 `managed-deepagents` 0.9.0 或更高版本。

`schedules/` 中的声明会在部署时固定下来。`runtime.schedules` 能在智能体运行期间创建计划，因此智能体可以根据对话设置重复或一次性任务。工具与[中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)收到的运行时可访问它，并代表本次运行的调用者操作。每份计划归当前用户或智能体所有。

智能体只能通过你编写的工具使用此 API。只公开必要的调用，不应开放的调用不要提供。

如果工具在 Slack 对话等[渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)运行中创建计划，计划会继承该渠道。每次运行都会把最终答案发回该渠道。新线程对应一条新的 Slack 消息，沿用当前线程则回复到现有 Slack 线程。

`new_thread` 决定计划采用其中哪种方式。

### 创建重复计划 {#create-a-recurring-schedule}

`remind_me` 让智能体可以为当前对话对象安排重复提醒。调用时传入要运行的提示词和描述运行频率的 Cron 表达式。每次 Cron 触发时，系统会开启一次新运行，并以该提示词作为用户消息。智能体决定每次定时运行要执行什么任务。

```python tools/schedules.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from managed_deepagents import ManagedDeepAgentRuntime


@tool
async def remind_me(
    prompt: str, cron: str, runtime: ManagedDeepAgentRuntime, timezone: str = "UTC"
) -> str:
    """Run a prompt for the current user on a cron schedule."""
    item = await runtime.schedules.create(
        owner={"type": "user"},
        cron=cron,
        timezone=timezone,
        prompt=prompt,
    )
    return f"Created schedule {item['id']}."
```

例如在 Slack 中，当用户要求每个工作日发一条站会提醒，智能体会调用 `remind_me`，传入自己编写的提示词和 Cron 表达式 `0 9 * * 1-5`。每个工作日的运行会将答案作为新消息发到该 Slack 对话，因为 `cron` 计划默认使用新线程。

### 创建一次性计划 {#create-a-one-time-schedule}

只运行一次的任务用 `at` 代替 `cron`。`follow_up_later` 让智能体安排一次后续检查，例如等待部署结束后再查看结果。

```python tools/follow_up.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from datetime import datetime, timedelta, timezone

from langchain.tools import tool
from managed_deepagents import ManagedDeepAgentRuntime


@tool
async def follow_up_later(prompt: str, hours: int, runtime: ManagedDeepAgentRuntime) -> str:
    """Run a prompt once, a number of hours from now."""
    item = await runtime.schedules.create(
        owner={"type": "user"},
        at=datetime.now(timezone.utc) + timedelta(hours=hours),
        prompt=prompt,
    )
    return f"Scheduled a one-time follow-up: {item['id']}."
```

一次性计划默认采用当前线程，因此其运行会继续创建它的对话，并在同一个 Slack 线程中回复。

### 创建选项 {#create-options}

**owner** `object` *必需*

`{ type: "user" }` 选择当前运行中已验证身份的用户，计划以此人身份运行。可选的 `id` 必须与此人匹配。`{ type: "agent" }` 选择由智能体持有的计划，它会以智能体的服务身份运行。

**cron** `string`

表示重复计划的五字段 Cron 表达式。`cron` 和 `at` 必须且只能传入一个。

**at** `datetime | str`

带时区的 `datetime`，或以 `Z` 或 UTC 偏移量结尾的 ISO 8601 时间戳。计划仅运行一次。运行时会向上取整到下一个整分钟。计划时间必须至少在一分钟之后，且不能超过 365 天。

**timezone** `string`（默认：UTC）

`cron` 使用的 IANA 时区，例如 `America/Los_Angeles`。不要和 `at` 一同传入。

**prompt** `string`

每次运行都作为用户消息收到的提示词。`prompt` 和 `input` 必须且只能提供一个。

**input** `object | object[]`

每次运行的结构化 LangGraph 输入。

**new\_thread** `bool`

`True` 会在新线程启动每次运行。`False` 会继续当前线程。使用 `cron` 时默认为 `True`，使用 `at` 时默认为 `False`。

**paused** `boolean`（默认：false）

创建计划，但不运行。

**metadata** `object`

供自行使用的 JSON 元数据。以 `mda_` 开头的键为保留键。

### 管理定时计划 {#manage-schedules}

`runtime.schedules` 提供 `list`、`get`、`update` 和 `delete`，涵盖计划其余生命周期。如果希望智能体管理自己创建的计划，请将这些调用公开为工具。带有 `list` 和 `delete` 的智能体可以回答「我有哪些提醒？」，也能按请求取消某个提醒。如果用户希望以后重新启用计划，请通过 `update` 暂停，而不是删除。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
owner = {"type": "user"}

page = await runtime.schedules.list(owner=owner, limit=20)
item = await runtime.schedules.get(page["items"][0]["id"], owner=owner)
await runtime.schedules.update(item["id"], {"paused": True}, owner=owner)
await runtime.schedules.delete(item["id"], owner=owner)
```

`update` 接受 `cron`、`at`、`timezone`、`prompt`、`input`、`paused` 和 `metadata`。创建时选定的渠道与线程行为不能改变。`list` 默认隐藏过期的一次性计划，可传入 `include_expired=True` 显示。对于智能体归属方，`list` 和 `get` 也会返回 `schedules/` 内的计划，这些计划通过修改代码来更改。

### 计划数量限制 {#schedule-limits}

每个归属方在每个智能体上最多可拥有 20 项运行时计划。暂停的计划计入限制，过期的一次性计划及 `schedules/` 中的计划不计入限制。创建或更新时超限，会返回 `Schedule limit reached`。

要修改限制，请在部署环境中设置以下变量：

| 变量 | 限制对象 |
| - | - |
| `MDA_MAX_AGENT_SCHEDULES` | 由智能体持有的计划 |
| `MDA_MAX_USER_SCHEDULES` | 每位用户持有的计划 |

> [!NOTE]
>
> 计划数量限制需要 `managed-deepagents>=0.9.3`。

## 排查定时计划问题 {#troubleshoot-schedules}

* `must export a named schedule declaration`：在 `schedules/` 的每个文件内定义顶层 `schedule`。

* `must define exactly one of prompt or input`：只添加 `prompt` 或 `input` 其中一个，不要同时添加。

* `cron must be a standard 5-field expression`：使用五字段 Cron 表达式，不要使用带秒字段的语法。

* `schedule is not static`：用字面量或顶层字面常量替换计算得到的值。

* `failed to create cron for schedule`：在 LangSmith 中打开部署 URL，并确认已部署的 Agent Server 状态正常。

* `schedule '<name>' persistent thread id must be a UUID`：持久线程计划声明的线程 ID 不是 UUID。早期版本会让 Agent Server 报告 `Invalid thread ID: must be a UUID (HTTP 422)`。请将其换成 UUID，或省略 `id`。参见[选择线程行为](#choose-thread-behavior)。

* `Schedule limit reached`：归属方已达到运行时计划上限。请删除一项计划或提高上限。参见[计划数量限制](#schedule-limits)。

* **本地开发时计划没有运行**：确认没有向 `mda dev` 传入 `--no-schedules`。参见[在本地测试定时计划](#test-schedules-locally)。

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="部署智能体" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md" icon="upload" rich>
部署并同步定时计划的更改。
</Card>
<Card title="付费媒体智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md" icon="chart-bar" rich>
包含每周及每月报告计划的完整项目。
</Card>
<Card title="CLI 参考" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md" icon="terminal" rich>
查询 `mda deploy` 的选项和故障排查方法。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-schedules.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
