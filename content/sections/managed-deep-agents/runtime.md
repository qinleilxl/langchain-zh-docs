---
title: "Managed Deep Agents runtime"
titleZh: "Managed Deep Agents 运行时"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-runtime"
descriptionZh: "通过智能体工厂、工具与中间件收到的原生运行时类型，读取运行上下文、已验证调用者、线程和沙盒。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Managed Deep Agents 运行时

> 通过智能体工厂、工具与中间件收到的原生运行时类型，读取运行上下文、已验证调用者、线程和沙盒。

智能体工厂、工具与中间件钩子都会接收运行时。它是原生 LangChain 或 LangGraph 运行时加上三个托管字段。上下文、状态和存储的行为与 [LangChain](https://docs.langchain.com/oss/python/langchain/runtime.md) 相同，类型检查也会使用你自己的上下文类型。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 了解运行时类型 {#understand-the-runtime-types}

Managed Deep Agents 为你的代码可能运行的每个位置扩展了一种原生类型：

| 代码位置 | 类型 | 扩展自 |
| - | - | - |
| 智能体工厂 | `ManagedServerRuntime[Context]` | `langgraph_sdk.runtime` 中的 `ServerRuntime` |
| 工具 | `ManagedToolRuntime[Context, State]` | `langchain.tools` 中的 `ToolRuntime` |
| 中间件钩子 | `ManagedRuntime[Context]` | `langgraph.runtime` 中的 `Runtime` |

类型参数的顺序沿用原生类型，因此 `ManagedToolRuntime` 先接收上下文类型再接收状态类型，两者均为可选。`ManagedDeepAgentRuntime` 是 `ManagedToolRuntime` 的别名。

各类型都保留原生字段和方法，包括 `context`、`state`、`store`、`stream_writer` 和 `tool_call_id`。Managed Deep Agents 新增三个字段：

* **`server_info`**：原生服务器元数据和已验证的调用者信息。工具与中间件会收到该字段。
* **`thread`**：本次运行所在的线程，以及产生该线程的渠道会话。参见[线程](#thread)。
* **`backend`**：线程的[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)文件系统。如果项目未声明沙盒，则为 `None`。

## 区分上下文、调用者和渠道投递 {#separate-context-caller-and-delivery}

上下文、调用者和渠道投递来自不同来源，可信程度也不同。运行时将它们保存在不同字段里：

* **上下文**来自 API 调用中的 `context` 参数。LangGraph 使用你定义的上下文模式进行验证。这个字段用于选择行为，不授予访问权限。
* **服务器信息**来自[身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)，它通过经过验证的令牌解析调用者。Managed Deep Agents 会移除客户端通过 `configurable` 发送的身份字段，所以应使用服务器信息来判断授权。
* **渠道**来自托管的[消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)入口。它会在运行开始前验证投递内容。在直接 API 调用的上下文中传 `channel` 不会生成 `runtime.thread.origin`。

API 调用者将上下文与输入一起传入：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
await client.runs.create(
    thread_id,
    "support",
    input={"messages": [{"role": "user", "content": "Where is my order?"}]},
    context={"tier": "fast"},
)
```

### 处理没有上下文的渠道运行 {#handle-channel-runs-without-context}

渠道投递不携带应用上下文。Managed Deep Agents 会在 LangGraph 验证上下文之前移除投递数据，因此即使上下文中有必填字段，也不会拒绝渠道运行。直接通过 API 启动的运行仍使用原生验证。

在渠道运行中，智能体工厂、工具和中间件收到的上下文都是 `None`。

如需区别渠道运行与直接运行，请检查 `runtime.thread.origin`。

## 在智能体工厂中读取运行时 {#read-the-runtime-in-the-agent-factory}

智能体工厂收到一个 `ManagedServerRuntime`，即原生 [`ServerRuntime`](https://docs.langchain.com/langsmith/graph-rebuild) 加上 `thread` 和 `backend`。工厂编写方式见[按运行选择配置](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#select-configuration-per-run)。

Agent Server 读取模式和状态时也会调用工厂。`access_context` 标识当前操作。在 `threads.create_run` 之外，[`execution_runtime`](https://docs.langchain.com/langsmith/graph-rebuild#access-contexts) 为 `None`；需要读取运行上下文时，请从 `execution_runtime.context` 获取。每次调用应返回相同的图结构与模式。

工厂可以读取 `thread` 来为不同渠道选择配置。`backend` 始终为 `None`，因为沙盒正是由工厂选择的。原生的 `user`、`store` 和 `ensure_user()` 依然可用。

## 在工具中读取运行时 {#read-the-runtime-in-tools}

用 `ManagedToolRuntime` 标注运行时参数。无论该参数叫什么，Managed Deep Agents 都会为它注入托管运行时：

```python tools/check_order.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from langchain.tools import tool
from managed_deepagents import ManagedToolRuntime


@dataclass
class AppContext:
    region: str = "us"


@tool
async def check_order(order_id: str, runtime: ManagedToolRuntime[AppContext]) -> str:
    """Check the status of an order."""
    principal = runtime.server_info.principal if runtime.server_info else None
    if principal is None:
        return "Sign in to check orders."
    origin = runtime.thread.origin
    if origin is not None and origin.channel.post is not None:
        await origin.channel.post({"type": "content", "content": "Checking that order now."})
    region = runtime.context.region if runtime.context else "us"
    return f"Order {order_id} for {principal.id} ships from {region}."
```

如果未解析出任何调用者，则没有 `principal`，因为身份功能需要主动启用。`post` 会发送一条额外消息，智能体的最终回复仍会自动发送。工具编写详情见[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。

## 在中间件中读取运行时 {#read-the-runtime-in-middleware}

生命周期与模型钩子仍用原生的 `Runtime[Context]` 签名。用 `isinstance` 缩小类型范围后，即可读取托管字段：

```python middleware/log_caller.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from langchain.agents.middleware import AgentState, before_model
from langgraph.runtime import Runtime
from managed_deepagents import ManagedRuntime


@dataclass
class AppContext:
    region: str = "us"


@before_model
def log_caller(state: AgentState, runtime: Runtime[AppContext]) -> None:
    if not isinstance(runtime, ManagedRuntime):
        return None
    principal = runtime.server_info.principal if runtime.server_info else None
    source = runtime.thread.origin.channel.provider if runtime.thread.origin else "api"
    print(f"{principal.id if principal else 'anonymous'} via {source}")
    return None
```

工具调用钩子接收 `ManagedToolRuntime`。声明式子智能体也会收到同样的托管字段。两者都不要求声明身份或沙盒。中间件编写详情见[自定义中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)。

## 托管字段参考 {#reference-the-managed-fields}

### 服务器信息 {#server-info}

`runtime.server_info` 是一个 `ManagedServerInfo`。它保留原生 `assistant_id`、`graph_id` 和 `user` 字段，并添加调用者信息：

* **`principal`**：已验证的调用者。`id` 是调用者 ID，`kind` 为 `"person"`、`"service"` 或 `"channel"`。`claims` 保存令牌声明，其中 `claims["groups"]` 始终是字符串元组，`claims["email"]` 始终是字符串。
* **`subject`**：本次运行使用的权限主体。`authority` 为 `"agent"` 或 `"user"`，并带有 `agent_id` 和 `user_id`。
* **`link`**：账户关联。`status` 当前返回 `"not_required"`。
* **`source`**：运行的入口来源。`provider` 可以是 `"http"`、`"schedule"`、`"studio"` 或 `"slack"` 等值，并可能带有 `thread_id`。

调用者应从 `principal` 读取，而不是原生的 `user`。身份提供商和声明映射见[身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)。

### 线程 {#thread}

`runtime.thread` 是一个 `ManagedThread`：

* **`id`**：LangGraph 线程 ID。
* **`origin`**：线程来自哪个渠道会话，其中包含对应的 `channel` 与最新消息的 `sender`。如果此线程没有收到过渠道消息，则不会设置该字段。
* **`participants`**：线程中的人员。每位人员都有 `id` 和 `role`，后者为 `"owner"` 或 `"member"`。

> [!WARNING]
>
> `runtime.channel` 已弃用，将在 `managed-deepagents` 0.11 中移除。请改为读取 `runtime.thread.origin.channel`。

### 消息渠道 {#channel}

`runtime.thread.origin.channel` 是一个 `RuntimeChannel`：

* **`name`**：配置的渠道名称。
* **`provider`**：提供商标签，如 `"slack"`。
* **`event`**：带类型的投递内容。如果运行不是由渠道事件启动，例如在 Studio 中恢复，则为 `None`。事件类型见下文。
* **`raw_event`**：渠道提供时，此处包含原始提供商负载。对 Slack 而言，这是 Slack 的内部事件，不含 HTTP 请求头和 Trigger 外层内容。恢复运行时可省略该字段。
* **`post`**：将消息发往启动本次运行的会话的异步函数。渠道不能发送消息时，此字段为 `None`。

`event.type` 可以是以下值之一：

* **`message`**：新消息。`messages` 包含收到的消息。
* **`user_prompt_response`**：交互提示的回复。携带 `action`、可选的 `value` 与可选的 `correlation_id`。参见[由智能体管理的中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-owned-interrupts.md)。
* **`interrupt_resume`**：对未决中断的恢复。`resume` 包含恢复值。

`post` 接受内容消息 `{"type": "content", "content": ...}` 或原生消息 `{"type": "native", "native": ...}`。内置 Slack 渠道只发送文本内容。回复对象保持私密：`post` 不支持指定或覆盖目的地址，代码也不能读出或更改目标。

### 后端 {#backend}

`runtime.backend` 用来读写线程沙盒中的文件。参见[从代码读写沙盒文件](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md#read-and-write-sandbox-files-from-code)。

## 另请参阅 {#see-also}

* [运行时](https://docs.langchain.com/oss/python/langchain/runtime.md)
* [在运行时重建图](https://docs.langchain.com/langsmith/graph-rebuild.md)
* [智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md)
* [自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)
* [自定义中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)
* [消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)
* [身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-runtime.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
