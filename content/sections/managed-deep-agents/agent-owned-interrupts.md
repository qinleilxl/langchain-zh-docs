---
title: "Prompt Slack users with agent-owned interrupts"
titleZh: "用智能体管理的中断向 Slack 用户收集输入"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-owned-interrupts"
descriptionZh: "在 Managed Deep Agents 工具中发布 Slack 表单并暂停运行，用户提交表单后再恢复。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 用智能体管理的中断向 Slack 用户收集输入

> 在 Managed Deep Agents 工具中发布 Slack 表单并暂停运行，用户提交表单后再恢复。

由智能体管理的中断，是由自己的代码主动触发的暂停。工具发布你用 [Block Kit](https://api.slack.com/block-kit) 设计的 Slack 消息或模态窗口，然后调用 `interrupt()`。用户点击按钮或提交模态窗口时，Managed Deep Agents 会将答复作为 `user_prompt_response` 渠道事件送到部署，并据此恢复暂停的运行。这样就能在运行中获取审批、选项或一组表单字段等结构化输入，无需自己构建 Slack 应用或 Webhook。

这与 `interrupt_on` 创建的、由平台管理的中断不同。由平台管理的中断会在工具调用前暂停，Slack 或 Studio 会自动渲染审批卡片。由智能体管理时，区块、表单状态和收到答复后如何处理均由你负责，平台只负责把答复送回来。关于由平台管理的中断，见[人工介入](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#human-in-the-loop)。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

> [!NOTE]
>
> 由智能体管理的中断需要 `managed-deepagents>=0.8.0`，并且已部署智能体要接入 [Slack 渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)。只有 Slack 会渲染表单，LangSmith Studio 会显示原始中断值。

## 工作原理 {#how-it-works}

1. Slack 消息启动一次运行。工具从 `runtime.thread.origin.channel` 读取会话，并使用部署的机器人令牌在同一 Slack 线程中发布 Block Kit 消息。
2. 工具调用 `interrupt()`，传入带关联 ID 的值。线程停在检查点。
3. 用户点击按钮或提交模态窗口。Slack 将交互发给 Managed Deep Agents，后者以 `user_prompt_response` 事件转发到部署。
4. SDK 将事件与等待中的中断匹配，并恢复运行。`interrupt()` 返回用户答复，工具继续执行。

以这种方式暂停的工具，在恢复时会从头执行，这是 LangGraph 中断的标准行为。请加判断，确保表单只发送一次。参见[发布表单并暂停](#post-a-form-and-pause)。

## 发布表单并暂停 {#post-a-form-and-pause}

工具需要三项信息：要发布到的 Slack 会话、机器人令牌，以及将表单和中断绑定的关联 ID。

* **会话**：`runtime.thread.origin.channel.raw_event` 是启动运行的 Slack 事件，包含 `channel`、`ts`；如果消息在线程内，还包含 `thread_ts`。请将表单发布到该线程，使答复路由回同一智能体线程。
* **机器人令牌**：`connections.get("mda/slack-bot-token", {"type": "agent"})` 解析 Managed Deep Agents 为该部署配置的 Slack 应用令牌。该标识为保留值，不能通过 `mda connections create` 创建。
* **关联 ID**：在每个按钮的 `value`（JSON 格式）和传给 `interrupt()` 的值中，都用 `INTERRUPT_CORRELATION_KEY` 保存同一个字符串。

内置 Slack 渠道的 `post` 只发送文本，所以要通过 Slack Web API 直接发送 Block Kit 消息。

```python tools/approval.py expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import json
from langsmith import uuid7
import httpx
from langchain.tools import tool
from langgraph.types import interrupt
from managed_deepagents import (
    INTERRUPT_CORRELATION_KEY,
    ManagedDeepAgentRuntime,
    connections,
)


@tool(parse_docstring=True)
async def request_approval(amount: str, runtime: ManagedDeepAgentRuntime) -> str:
    """Ask the requester to approve or decline a spend.

    Args:
        amount: The spend to approve, such as "$1,200".
    """
    origin = runtime.thread.origin
    if origin is None or origin.channel.provider != "slack":
        return "Approval forms are available only in Slack."
    channel = origin.channel

    correlation_id = str(uuid7())
    # The tool runs again when the interrupt resumes. Post only in the run the Slack message started.
    if channel.event is not None and channel.event["type"] == "message":
        await post_approval_form(channel.raw_event, amount, correlation_id)

    response = interrupt({INTERRUPT_CORRELATION_KEY: correlation_id, "amount": amount})
    return f"The requester chose {response['action']} for {amount}."


async def post_approval_form(raw_event: dict, amount: str, correlation_id: str) -> None:
    bot_token = await connections.get("mda/slack-bot-token", {"type": "agent"})
    value = json.dumps({INTERRUPT_CORRELATION_KEY: correlation_id})
    blocks = [
        {
            "type": "section",
            "text": {"type": "mrkdwn", "text": f"Approve a spend of *{amount}*?"},
        },
        {
            "type": "actions",
            "elements": [
                {
                    "type": "button",
                    "action_id": "approve_spend",
                    "text": {"type": "plain_text", "text": "Approve"},
                    "value": value,
                },
                {
                    "type": "button",
                    "action_id": "decline_spend",
                    "text": {"type": "plain_text", "text": "Decline"},
                    "value": value,
                },
            ],
        },
    ]
    async with httpx.AsyncClient(timeout=30.0) as client:
        result = await client.post(
            "https://slack.com/api/chat.postMessage",
            headers={"Authorization": f"Bearer {bot_token}"},
            json={
                "channel": raw_event["channel"],
                "thread_ts": raw_event.get("thread_ts") or raw_event["ts"],
                "text": f"Approve a spend of {amount}?",
                "blocks": blocks,
            },
        )
        body = result.json()
        if not body.get("ok"):
            raise RuntimeError(f"Slack rejected the form: {body.get('error')}")
```

与其他[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)一样，在智能体定义中注册该工具。中断继承托管的检查点组件，无需额外配置持久化。

消息中的按钮可使用任意 `action_id`，以 `mda_modal::` 开头的除外。该前缀用于打开模态窗口。见[打开模态窗口](#open-a-modal)。

## 读取答复 {#read-the-response}

`interrupt()` 返回规范化的答复，只包含所有提供商共有的字段：

| 字段 | 类型 | 含义 |
| - | - | - |
| `provider` | `"slack"` | 送达答复的渠道提供商。 |
| `action` | `string` | 按钮的 `action_id` 或模态窗口的 `callback_id`。 |
| `value` | JSON，可选 | 按钮的 `value` 字符串，或模态窗口的 `state.values` 对象。平台不解析此字段。 |
| `correlation_id` | `string`，可选 | 按钮的 `value` 为包含 `mda_correlation_id` 键的 JSON 时才存在。模态窗口提交不会带此字段。 |

也可从运行上下文的 `runtime.thread.origin.channel.event` 中取得同一份答复，此时 `type` 为 `user_prompt_response`。Slack 的原始交互负载在 `runtime.thread.origin.channel.raw_event` 中。如果输入字段位于消息内的表单中，用户输入在 `raw_event["state"]["values"]` 下，以区块 ID 与操作 ID 为键。

Managed Deep Agents 只读取 Slack 交互负载中的第一项操作，因此每次按键只应对应一个事件。

## 答复如何匹配到中断 {#how-a-response-finds-its-interrupt}

Slack 不知道按钮属于哪次中断，所以 SDK 读取线程中所有等待的中断并作出判断：

| 等待中的中断 | 答复中的 `correlation_id` | 结果 |
| - | - | - |
| 一个 | 缺少 | 恢复该中断。 |
| 一个或多个 | 存在且只匹配一个 | 恢复匹配的中断。 |
| 多个 | 缺少 | 不执行任何操作。SDK 记录歧义并确认收到事件。 |
| 一个或多个 | 存在但没有匹配，或匹配多个 | 不执行任何操作。启动新轮次会放弃等待中的检查点。 |
| 没有 | 任意 | 启动一次不带新消息的运行。只能通过 `runtime.thread.origin.channel.event` 访问答复。 |

只要同一线程可能有多个中断在等待，就应带上关联 ID。没有关联 ID 时，线程只有在恰好有一个中断待处理时才能接收答复。

## 打开模态窗口 {#open-a-modal}

模态窗口比消息有更多空间，支持全部 Block Kit 输入元素。Slack 把模态窗口称为视图。你编写视图，由 Managed Deep Agents 打开。

每次点击时，Slack 都会签发一次性 `trigger_id`，约三秒后过期。这是打开模态窗口的唯一授权。把点击转发给部署再等待运行就会错过时间窗口，所以 Managed Deep Agents 直接用点击事件中已有的内容打开视图。智能体不会收到此次点击的通知。

要打开模态窗口，请发布一个按钮，让 `action_id` 以 `mda_modal::` 开头，`value` 则是完整视图的 JSON：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "type": "button",
  "action_id": "mda_modal::approve_spend",
  "text": { "type": "plain_text", "text": "Review" },
  "value": "{\"type\":\"modal\",\"title\":{\"type\":\"plain_text\",\"text\":\"Approve spend\"},\"submit\":{\"type\":\"plain_text\",\"text\":\"Submit\"},\"blocks\":[...]}"
}
```

用户点击提交后，部署会收到 `user_prompt_response`。`action` 为视图的 `callback_id`，等于按钮的 `action_id`；`value` 为视图的 `state.values`。之后模态窗口关闭。

视图上的两个字段由平台管理：

* **`callback_id`**：设置为按钮的 `action_id`，用于识别该次提交。
* **`private_metadata`**：保存打开模态窗口的渠道与线程，加密存储。模态窗口提交不带渠道或线程，因此只能用此信息路由回原会话。如果你自己在视图设置 `private_metadata`，模态窗口就不会打开。

其他所有字段都按原样发送给 Slack。Managed Deep Agents 不会验证视图，所以 Slack 拒绝的视图不会向用户展示任何内容。

模态窗口提交不会带 `correlation_id`。只有线程恰好有一个中断在等待时，模态窗口才能向该线程答复。

整个视图必须能放进按钮的 `value` 中。Slack 将其限制在 2000 个字符以内。若按钮超限，工具发布消息时 Slack 就会拒绝，因此错误会出现在工具调用时，而非用户点击时。

## 发布表单但不暂停 {#post-without-pausing}

工具可以发布表单后结束运行，而不调用 `interrupt()`。提交时会启动一次不带新消息的新运行，你的代码从 `runtime.thread.origin.channel.event` 读取答复。平台不记录尚未回答的提示，因此待处理表单、过期逻辑，以及表单打开时如何理解后续聊天消息，都由你的应用管理。

如果预计用户的下一步就是回答提示，优先使用 `interrupt()`。

## 限制和保留名称 {#limits-and-reserved-names}

平台保留以下名称：

| 名称 | 位置 | 含义 |
| - | - | - |
| `mda_modal::` 前缀 | 按钮的 `action_id` | 点击会打开模态窗口，不会传给智能体。 |
| `mda_correlation_id` | 按钮 `value` 中的键 | 将一次点击匹配到一个等待中的中断。导出名为 `INTERRUPT_CORRELATION_KEY`。 |
| `callback_id` | 应用定义的视图 | 设置为按钮的 `action_id`。 |
| `private_metadata` | 应用定义的视图 | 由平台设置。自行提供会导致模态窗口无法打开。 |
| `mda/slack-bot-token` | 连接标识 | 部署的 Slack 机器人令牌，不能通过 CLI 创建或覆盖。 |

Managed Deep Agents 转发视图前不会检查以下 Slack 限制：

| 限制项 | 上限 |
| - | - |
| 按钮 `value` | 2000 个字符 |
| 模态窗口标题 | 24 个字符 |
| 每个视图的区块数 | 100 |
| `callback_id` | 255 个字符 |

超出后三项限制中的任何一项，模态窗口就不会打开，用户也看不到提示。

## 常见故障情况 {#understand-failure-modes}

* **模态窗口未打开。** 视图 JSON 格式有误、超出 Slack 限制，或 `trigger_id` 已过期。Slack 中不会显示点击结果，平台会记录故障。
* **用户关闭模态窗口。** 中断会一直等待，没有取消路径，也不会过期。
* **用户没有填表单，而是在线程中回复。** 这条消息走常规消息路径，不读取中断状态。新消息会启动运行，等待中的检查点被放弃，但卡片上的按钮仍有效。
* **两个人点击同一个按钮。** 两次交互都会转发，第一次恢复中断，第二次启动新轮次。系统不会去重。
* **有多个中断在等待，答复又没有关联 ID。** 不会执行任何操作。模态窗口提交不带关联 ID，因此不能在有两个中断等待的线程中提交答复。
* **提交不能返回 `response_action`。** 因此不支持逐字段校验错误提示、连续的模态窗口，也不支持原地更新模态窗口。

## 另请参阅 {#see-also}

* [人工介入](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#human-in-the-loop)：在选定工具调用前暂停，并由平台渲染审批卡片。
* [将托管智能体接入 Slack](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)：添加用于传递表单答复的 Slack 渠道。
* [管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)：`connections.get(...)` 如何解析由智能体持有的凭据。
* [添加自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)：注册发布表单的工具。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-agent-owned-interrupts.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
