---
title: "A2A endpoint in Agent Server"
titleZh: "Agent Server 中的 A2A 端点"
source: "https://docs.langchain.com/oss/python/deepagents/a2a"
descriptionZh: "使用 A2A 协议实现智能体之间的通信，并用 LangSmith 进行分布式追踪。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Agent Server 中的 A2A 端点

> 使用 A2A 协议实现智能体之间的通信，并用 LangSmith 进行分布式追踪。

[Agent2Agent（A2A）](https://a2a-protocol.org/latest/)是 Google 提出的协议，供对话式 AI 智能体彼此通信。[LangSmith 支持 A2A](https://docs.langchain.com/langsmith/server-api-ref.md#tag/a2a/post/a2a/\{assistant_id})，让你的智能体可以通过标准协议与其他兼容 A2A 的智能体交流。

[Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 在 `/a2a/{assistant_id}` 提供 A2A 端点。

## 协议版本 {#protocol-version}

Agent Server 支持 A2A **v1.0** 的 JSON-RPC 绑定，也接受 v0.3 的方法名，
因此现有的 v0.3 客户端可以继续使用。智能体卡片声明一个接口：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
"supportedInterfaces": [
  {
    "url": "https://your-deployment/a2a/{assistant_id}",
    "protocolBinding": "JSONRPC",
    "protocolVersion": "1.0"
  }
]
```

> [!WARNING]
>
> 你发送的方法名也决定响应中枚举值的大小写。v1.0 方法名返回
> 全大写下划线形式（`TASK_STATE_WORKING`、`ROLE_AGENT`）；v0.3 方法名返回小写形式
> （`working`、`agent`）。每个客户端应选择并始终使用同一组方法名。
>
> 响应的外层结构取决于方法，而非版本。`SendMessage` 将任务封装在 `result.task`，
> `GetTask` 和所有 v0.3 方法直接将任务放在 `result`，而 `ListTasks` 返回 `result.tasks`。

## 支持的方法 {#supported-methods}

| v1.0 方法名 | v0.3 方法名 | 是否支持 |
| - | - | - |
| `SendMessage` | `message/send` | 支持，默认阻塞。见[在运行结束前返回](#return-before-the-run-finishes)。 |
| `SendStreamingMessage` | `message/stream` | 支持，使用服务器发送事件（SSE）。 |
| `GetTask` | `tasks/get` | 支持。 |
| `CancelTask` | `tasks/cancel` | 支持。 |
| `ListTasks` | 无 | 支持。 |
| `GetExtendedAgentCard` | 无 | 仅支持 v1.0 方法名。 |
| `SubscribeToTask` | 无 | 尚不支持，返回 `-32601`。 |
| `*TaskPushNotificationConfig` | 无 | 尚不支持，返回 `-32601`。 |

Agent Server 只接受四个 v0.3 方法名：`message/send`、`message/stream`、`tasks/get` 和
`tasks/cancel`。其他方法名，包括 `agent/getAuthenticatedExtendedCard` 与
`tasks/resubscribe`，都会返回 `-32601 Method not found`。

仅支持 JSON-RPC 绑定，未实现 gRPC 或 HTTP+JSON。

### 在运行结束前返回 {#return-before-the-run-finishes}

默认情况下，`SendMessage` 会一直保持请求连接，直到运行结束。
若要在创建运行后立即取得任务，在 `configuration` 中将 `returnImmediately` 设为 `true`：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "SendMessage",
  "params": {
    "message": {
      "role": "ROLE_USER",
      "parts": [{"text": "hello"}],
      "messageId": "message-1"
    },
    "configuration": {"returnImmediately": true}
  }
}
```

响应为处于 `TASK_STATE_SUBMITTED` 或 `TASK_STATE_WORKING` 状态的任务，不带产物。
使用返回的 `id` 轮询 `GetTask`，直到任务进入终止状态或 `TASK_STATE_INPUT_REQUIRED`。
已完成任务将智能体的回复放在 `artifacts` 中，包含与阻塞式 `SendMessage`
相同的内容部分。

* **`returnImmediately`**：v1.0 标志。同时发送两个标志时，以它为准。
* **`blocking`**：v0.3 标志。`"blocking": false` 与 `"returnImmediately": true` 的行为相同。

各标志值必须是布尔值或 `null`，其中 `null` 视为未设置。任何其他值都会使请求返回 `-32602`，
不会创建运行。

### 响应中的任务历史 {#task-history-in-responses}

一个上下文可以包含许多任务。默认情况下，`SendMessage`、`GetTask` 和 `ListTasks` 返回
**整个上下文**的历史，而不只是所请求的任务。一个上下文中的第二个任务会重现
第一个任务的消息。因此，如果客户端渲染历史中的每条记录，就会再次显示以前的对话轮次，
包括过去的工具结果和 A2UI 载荷。

将 `historyScope` 设为 `task`，即可只返回所请求任务的消息。
默认值仍是 `context`，因此现有集成不受影响。

此选项的位置取决于方法。`SendMessage` 从 `configuration` 读取：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "SendMessage",
  "params": {
    "message": {
      "role": "ROLE_USER",
      "parts": [{"text": "Second request"}],
      "messageId": "message-2",
      "contextId": "8b1f0e5c-9a3d-4f27-b0c8-2e6a5d4c1b7a"
    },
    "configuration": {"historyScope": "task"}
  }
}
```

`GetTask` 与 `ListTasks` 则直接从 `params` 读取：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{"jsonrpc": "2.0", "id": "2", "method": "GetTask",
 "params": {"id": "<taskId>", "historyScope": "task"}}
```

如果客户端不能在请求体中添加字段，可以改用请求头。
请求体中的显式值优先于请求头。

```
LangGraph-A2A-History-Scope: task
```

智能体卡片会在 `capabilities.extensions` 中声明此功能，
可以通过它检查是否支持，而无需假定支持：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "uri": "https://langchain.com/a2a/extensions/history-scope/v1",
  "description": "Choose task-only or full-context response history",
  "required": false,
  "params": {
    "header": "LangGraph-A2A-History-Scope",
    "values": ["context", "task"],
    "default": "context",
    "methods": ["SendMessage", "GetTask", "ListTasks"]
  }
}
```

注意以下三项限制：

* 流式传输忽略两个历史选项。`SendStreamingMessage` 不读取 `historyScope` 或 `historyLength`，即使传入这两个选项也不会报错。不要在 SSE 中依赖它们。
* `historyLength` 的上限是 10。更大的值会返回 `-32602`，消息为 `historyLength cannot exceed 10`。
* 先按范围筛选，再应用 `historyLength`，因此你得到的是*该任务的*最后 N 条消息。

无法识别的值会返回 `-32602`，消息为 `historyScope must be 'context' or 'task'`。
如果字段名大小写有误（如 `historyscope`），服务器不会报错，而是忽略该字段，并返回整段上下文的历史。
因此如果看起来筛选未生效，请检查字段拼写。

> [!WARNING]
>
> 不要重新发送已完成任务的 `taskId`。每一轮都会在同一个
> 上下文中启动一个新任务，只需发送 `contextId`。消息如果指定了终止状态的任务，会返回 `-32004`；
> 如果指定了由另一智能体生成的 `taskId`，则返回 `-32001`。

### 中断 {#interrupts}

图调用 `interrupt()` 时，任务进入 `TASK_STATE_INPUT_REQUIRED`，并携带名为
`Interrupt` 的产物。该产物为每个待处理中断保存一个 `DataPart`：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "name": "Interrupt",
  "description": "Agent requires input to continue",
  "parts": [
    {
      "kind": "data",
      "data": {
        "id": "<interruptId>",
        "value": "<value passed to interrupt()>",
        "response_schema": "<JSON Schema for the resume value>"
      }
    }
  ]
}
```

仅当图向 `interrupt()` 传入响应模式时，才会出现 `response_schema`。

要恢复，发送带有被中断任务的 `taskId` 和 `contextId` 的消息。
将恢复值放入 `DataPart` 的 `resume` 键下，例如 `{"data": {"resume": true}}`；也可发送文本部分，
服务器会原样将其用作恢复值。至多只发送一个用于 `resume` 的 `DataPart`。
发送多个会返回 `-32602`。

如果任务并未等待输入，发送含 `resume` 的 `DataPart` 会返回 `-32602`；
此时文本部分会被当作普通消息，而不是恢复值。

## 查找智能体卡片 {#agent-card-discovery}

每个助手都会自动提供 A2A 智能体卡片，描述其能力并给出其他智能体连接所需的信息。使用以下方式可获取任意助手的卡片：

```
GET /.well-known/agent-card.json?assistant_id={assistant_id}
```

智能体卡片包含助手名称、说明、可用技能、支持的输入与输出模式，以及通信使用的 A2A 端点 URL。

若要在请求省略 `assistant_id` 时提供卡片，请设置环境变量 [`DEFAULT_A2A_ASSISTANT_ID`](https://docs.langchain.com/langsmith/env-var-self-hosted)。如果智能体卡片上的 URL 使用内部主机，请将 `LANGGRAPH_API_URL` 设为此部署的公开 URL。

## 可选能力 {#optional-capabilities}

通过 Assistants API 的 `metadata.a2a` 为每个助手配置这些能力。`langgraph.json`
无法设置助手元数据，因此请在部署后更新助手。

### 声明输入与输出模式 {#declare-input-and-output-modes}

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "metadata": {
    "a2a": {
      "input_modes": ["text/plain", "application/pdf"],
      "output_modes": ["text/plain", "application/pdf"]
    }
  }
}
```

设置值同时用于卡片的 `defaultInputModes`／`defaultOutputModes`，以及生成的技能的
模式。它们仅用于向客户端声明能力，并不限制请求，未声明的模式仍会被接受。设置按字段替换，
如果两个字段都要覆盖，就应将它们一并传入。空列表会被拒绝。

### 文件部分 {#file-parts}

`FilePart` 支持双向处理。传入的文件、图像、音频与视频部分会转成 LangChain
内容块。传出的内容块会转回 `FilePart`，出现在任务历史以及最终的
流式产物中。MIME 类型、URI 与文件名保持不变；内联数据
会重新编码为标准 Base64。

### A2UI v0.9 {#a2ui-v09}

默认关闭 A2UI。若要为部署中的每个助手开启它，请设置环境
变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
A2A_A2UI_ENABLED=true
```

也可以针对单个助手开启：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{ "metadata": { "a2a": { "a2ui": true } } }
```

助手级的 `a2ui` 值优先于 `A2A_A2UI_ENABLED`，因此也可在已开启 A2UI 的部署中
为某个助手关闭。每次运行都会记录启动时的配置，所以即使修改配置，`GetTask` 和
`ListTasks` 仍会按原来的方式呈现已有任务。

启用 A2UI 后，卡片既会声明此扩展，也会在两个模式列表中追加规范的 MIME 类型：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
"capabilities": {
  "extensions": [
    {
      "uri": "https://a2ui.org/a2a-extension/a2ui/v0.9",
      "description": "Ability to render A2UI v0.9",
      "required": false,
      "params": {
        "v0.9": {
          "supportedCatalogIds": [],
          "acceptsInlineCatalogs": false
        }
      }
    }
  ]
}
```

客户端可在每次请求的 `A2A-Extensions` 请求头中发送扩展的 URI，以激活该扩展。
旧版的 `X-A2A-Extensions` 请求头也有效：

```txt theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
A2A-Extensions: https://a2ui.org/a2a-extension/a2ui/v0.9
```

服务器从 `params.message.metadata` 读取 A2UI 客户端能力和客户端数据模型
（`a2uiClientCapabilities` 与 `a2uiClientDataModel`）。这是 A2UI v0.9 模式规定的位置。
能力对象应采用带版本标签的结构，例如 `{"v0.9": {"supportedCatalogIds": [...]}}`。
扁平的能力对象会被拒绝。

A2UI 的 `DataPart` 可以包含一个 A2UI 消息对象或一个消息数组，
并将 `metadata.mimeType` 设为某个 A2UI MIME 类型：

* **`application/json+a2ui`**：规范类型，由卡片声明，
  响应默认采用此类型。
* **`application/a2ui+json`**：接受作为输入。若请求使用此类型，
  该任务的响应会原样沿用，包括之后通过 `GetTask` 获取的响应。

双向载荷都按 v0.9 模式校验。客户端载荷无效时
返回 `-32602`。智能体回复载荷无效时，请求失败并返回 `-32603`。
`SendMessage`、`GetTask` 及 `SendStreamingMessage` 的最终产物都会保留 A2UI 部分。

仅当助手启用了 A2UI 且客户端发送扩展
请求头时，服务器才会发布 A2UI 输出。否则，它会从智能体的输出中移除 A2UI 块，
返回回复中的其他内容，不会使整个请求失败。

对客户端输入的要求更严格。向未启用 A2UI 的助手发送 A2UI `DataPart`，
或发送时不带扩展请求头，都会返回 `-32602`。

若要将工具的结果作为 A2UI 发布，请为部署列出工具的名称。
该工具的结果必须是 A2UI JSON：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
A2A_A2UI_TOOL_CALL_RESULTS=generative_ui_tool,another_tool
```

只有请求激活了 A2UI，列出的工具结果才会作为 A2UI `DataPart` 发送。
错误结果和未通过校验的结果会被丢弃。

### 筛选工具结果 {#filter-tool-results}

默认情况下，每个已关联的工具结果都会作为 `DataPart` 发布。若仅想发布部分结果，
请为部署设置工具名称的允许列表：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
A2A_ALLOWED_TOOL_CALL_RESULTS=generative_ui_tool,another_tool
```

未设置时会发布所有工具结果。筛选同时适用于任务历史和流式传输。

## 版本要求 {#requirements}

| 功能 | 最低版本 |
| - | - |
| A2A 端点 | `langgraph-api >= 0.4.21` |
| 传入的 `FilePart` | `0.12.0` |
| 工具结果中的 `DataPart` | `0.12.2` |
| `A2A_ALLOWED_TOOL_CALL_RESULTS` | `0.12.4` |
| 传出的 `FilePart` 和可配置的卡片模式 | `0.13.0` |
| A2UI v0.9、`A2A_A2UI_ENABLED`、`A2A_A2UI_TOOL_CALL_RESULTS` | `0.15.0` |
| `historyScope` | `0.15.0` |
| 中断产物中的 `response_schema` | `0.16.0` |
| `SendMessage` 的 `returnImmediately` 与 `blocking` | `0.18.0` |

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install "langgraph-api>=0.16.0"
```

要接收 A2A 的文本部分和文件部分，图的状态必须包含 `messages` 键。
如果输入模式没有 `messages` 字段，请求会被拒绝，并返回说明原因的错误。

## 创建兼容 A2A 的智能体 {#create-an-a2a-compatible-agent}

本示例创建一个兼容 A2A 的智能体。它使用 OpenAI 的 API 处理传入消息并保存对话状态。智能体定义基于消息的状态结构，并处理 A2A 协议的消息格式。

为兼容 [A2A 的文本部分](https://a2a-protocol.org/dev/specification/#651-textpart-object)，智能体的状态必须有 `messages` 键。

A2A 协议使用两个标识符维持对话连续性：

* `contextId`：将消息组织到一个对话线程中，类似于会话 ID。
* `taskId`：标识该对话中的每个单独请求。

发第一条消息时省略这两个标识符，智能体会生成并返回它们。对于对话中的后续消息，发送上次响应中的 `contextId` 并省略 `taskId`，这样每轮都会在同一对话中启动新任务。只有当你要向仍在运行的任务追加内容时，才发送 `taskId`，例如任务正在等待输入。

**LangSmith 追踪：** Agent Server 的 A2A 端点会自动将 A2A `contextId` 转为 LangSmith 追踪使用的 `thread_id`，将对话中的所有消息归入同一线程。

例如：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
"""LangGraph A2A conversational agent.

Supports the A2A protocol with messages input for conversational interactions.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Any, Dict, List, TypedDict

from langgraph.graph import StateGraph
from langgraph.runtime import Runtime
from openai import AsyncOpenAI


class Context(TypedDict):
    """Context parameters for the agent."""
    my_configurable_param: str


@dataclass
class State:
    """Input state for the agent.

    Defines the initial structure for A2A conversational messages.
    """
    messages: List[Dict[str, Any]]


async def call_model(state: State, runtime: Runtime[Context]) -> Dict[str, Any]:
    """Process conversational messages and returns output using OpenAI."""
    # Initialize OpenAI client
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

    # Process the incoming messages
    latest_message = state.messages[-1] if state.messages else {}
    user_content = latest_message.get("content", "No message content")

    # Create messages for OpenAI API
    openai_messages = [
        {
            "role": "system",
            "content": "You are a helpful conversational agent. Keep responses brief and engaging."
        },
        {
            "role": "user",
            "content": user_content
        }
    ]

    try:
        # Make OpenAI API call
        response = await client.chat.completions.create(
            model="gpt-5.4-mini",
            messages=openai_messages,
            max_tokens=100,
            temperature=0.7
        )

        ai_response = response.choices[0].message.content

    except Exception as e:
        ai_response = f"I received your message but had trouble processing it. Error: {str(e)[:50]}..."

    # Create a response message
    response_message = {
        "role": "assistant",
        "content": ai_response
    }

    return {
        "messages": state.messages + [response_message]
    }


# Define the graph
graph = (
    StateGraph(State, context_schema=Context)
    .add_node(call_model)
    .add_edge("__start__", "call_model")
    .compile()
)
```

## 智能体之间通信 {#agent-to-agent-communication}

智能体通过 `langgraph dev` 在本地运行，或已[部署到生产环境](https://docs.langchain.com/langsmith/deployment.md)之后，就可以使用 A2A 协议在它们之间通信。

本示例演示两个智能体如何向对方的 A2A 端点发送 JSON-RPC 消息。脚本模拟多轮对话，每个智能体都会处理对方的回复并继续交流。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
#!/usr/bin/env python3
"""Agent-to-Agent conversation simulation using the LangGraph A2A endpoint."""

import asyncio
import aiohttp
import os
from langsmith import uuid7
def extract_text(result: dict) -> str:
    """Best-effort extraction of response text from an A2A result."""
    if "error" in result:
        raise RuntimeError(f"A2A error {result['error']['code']}: {result['error']['message']}")

    for art in result.get("result", {}).get("artifacts", []) or []:
        for part in art.get("parts", []) or []:
            if part.get("kind") == "text" and part.get("text"):
                return part["text"]

    msg = (result.get("result", {}).get("status", {}) or {}).get("message", {}) or {}
    for part in msg.get("parts", []) or []:
        if part.get("kind") == "text" and part.get("text"):
            return part["text"]

    return "(no text found)"


async def send_message(session, port, assistant_id, text, context_id=None):
    """Send an A2A message. Returns (response_text, returned_context_id)."""
    url = f"http://127.0.0.1:{port}/a2a/{assistant_id}"

    message = {
        "role": "user",
        "parts": [{"kind": "text", "text": text}],
        "messageId": str(uuid7()),
    }

    # A2A multi-turn continuity: reuse contextId across turns and agents.
    # Do not reuse taskId — each turn starts a new task within the same context.
    if context_id:
        message["contextId"] = context_id

    payload = {
        "jsonrpc": "2.0",
        "id": str(uuid7()),
        "method": "message/send",
        "params": {"message": message},
    }

    headers = {"Accept": "application/json"}
    async with session.post(url, json=payload, headers=headers) as response:
        result = await response.json()

    text = extract_text(result)
    returned_context_id = result.get("result", {}).get("contextId") or context_id
    return text, returned_context_id


async def simulate_conversation():
    """Simulate a conversation between two agents."""

    #Assistant IDs
    agent_a_id = os.getenv("AGENT_A_ID")
    agent_b_id = os.getenv("AGENT_B_ID")

    if not agent_a_id or not agent_b_id:
        print("Set AGENT_A_ID and AGENT_B_ID environment variables")
        return

    message = "Hello! Let's have a conversation."
    context_id = None

    async with aiohttp.ClientSession() as session:
        for i in range(3):
            print(f"--- Round {i + 1} ---")

            message, context_id = await send_message(
                session, 2024, agent_a_id, message, context_id=context_id
            )
            print(f"🔵 Agent A: {message}")

            message, context_id = await send_message(
                session, 2025, agent_b_id, message, context_id=context_id
            )
            print(f"🔴 Agent B: {message}\n")


if __name__ == "__main__":
    asyncio.run(simulate_conversation())
```

可运行的完整示例：

* [两个 LangGraph 智能体通信](https://github.com/langchain-samples/A2A-langgraph)：两个 LangGraph 智能体使用 A2A 协议通信。
* [Google ADK 智能体与 LangChain 智能体](https://github.com/langchain-samples/A2A-google-adk)：Google ADK 智能体使用 A2A 协议与 LangChain 智能体交互。

## 分布式追踪 {#distributed-tracing}

对于智能体工作区内未使用 LangGraph 构建的智能体，请先[注册智能体并配置寻址](https://docs.langchain.com/langsmith/create-an-agent.md#configure-tracing-for-the-agent)，再进行追踪。LangSmith 部署已为你完成智能体预配。

多个智能体通过 A2A 交流时，LangSmith 可以将它们的所有[追踪记录](https://docs.langchain.com/langsmith/observability-concepts.md#traces)归到同一[线程](https://docs.langchain.com/langsmith/observability-concepts.md#threads)，使你在一处查看整段多智能体对话。

### contextId 如何映射到 thread_id {#how-contextid-maps-to-thread_id}

Agent Server 的 A2A 端点会自动将 A2A `contextId` 转为 LangSmith 追踪使用的 `thread_id`。因此无需额外配置，所有参与智能体的每条对话消息都会在 LangSmith 中归到同一个线程。

流程如下：

1. 第一条消息中，客户端省略 `contextId`。服务器生成一个并放入响应。
2. 客户端在所有后续消息中附带该 `contextId`，保持对话连续。
3. Agent Server 会将 `contextId` 映射成 LangSmith [元数据](https://docs.langchain.com/langsmith/add-metadata-tags.md)中的 `thread_id`，因此所有轮次都显示在同一线程里。

> [!WARNING]
>
> `contextId` 会直接用作 LangGraph `thread_id`，因此必须是 UUID。请回传服务器返回的值，
> 不要自行生成标识符。如果 `contextId` 是
> `session-42` 之类的值，请求会被拒绝，返回 `-32602`，消息为 `Failed to create run: Invalid thread ID`。

### 跨多个智能体进行追踪 {#tracing-across-multiple-agents}

不同框架的智能体通过 A2A 通信时，用 `contextId` 来统一它们的追踪记录。此后向第一个智能体和其他智能体发送请求时，都要复用第一个智能体返回的 `contextId`。

> [!WARNING]
>
> Agent Server 不会读取 JSON-RPC 载荷的顶层 `metadata` 字段。客户端无法直接设置 LangGraph `thread_id`，它始终取自 `contextId`。向 Agent Server 部署发送 `metadata.thread_id` 不会生效。

以下代码片段演示其中的关键概念。包含两个智能体的完整可运行实现，见 [Google ADK 与 LangChain 示例](https://github.com/langchain-samples/A2A-google-adk/blob/main/test_agent_conversation.py)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
import aiohttp
from langsmith import uuid7
async def send_message(session, url, text, context_id=None):
    """Send an A2A message and return (response_text, context_id)."""

    # --- 1. Build the message ---
    # On follow-up turns, include contextId inside the message object so the server
    # associates them with the ongoing conversation. Do not resend taskId: each turn
    # opens a new task within that conversation.
    message = {
        "role": "user",
        "parts": [{"kind": "text", "text": text}],
        "messageId": str(uuid7()),
    }
    if context_id:
        message["contextId"] = context_id

    # --- 2. Send it ---
    # contextId travels inside the message. Agent Server turns it into the
    # LangGraph thread_id, so no separate tracing field is needed.
    payload = {
        "jsonrpc": "2.0",
        "id": str(uuid7()),
        "method": "message/send",
        "params": {"message": message},
    }

    async with session.post(url, json=payload, headers={"Accept": "application/json"}) as response:
        if response.status != 200:
            raise RuntimeError(f"HTTP {response.status}: {await response.text()}")
        result = await response.json()

    if "error" in result:
        raise RuntimeError(result["error"].get("message", "Unknown error"))

    result_obj = result.get("result", {})
    returned_context_id = result_obj.get("contextId") or context_id
    text_out = next(
        (
            part.get("text", "")
            for art in result_obj.get("artifacts", []) or []
            for part in art.get("parts", []) or []
            if part.get("kind") == "text"
        ),
        "(no text)",
    )
    return text_out, returned_context_id


async def run_conversation(agent_a_url, agent_b_url):
    # --- 3. Share the context across agents ---
    # The first response carries a contextId. Pass it to every agent from then
    # on, and all their traces land in one LangSmith thread.
    context_id = None
    message = "Hello! Let's collaborate."

    async with aiohttp.ClientSession() as session:
        for _ in range(3):
            message, context_id = await send_message(
                session, agent_a_url, message, context_id=context_id
            )

            message, context_id = await send_message(
                session, agent_b_url, message, context_id=context_id
            )


asyncio.run(run_conversation(
    "http://localhost:2024/a2a/<agent_a_assistant_id>",
    "http://localhost:2025/a2a/<agent_b_assistant_id>",
))
```

**1. 构造消息**：在后续轮次的 `message` 对象中加入 `contextId`，使服务器将消息与进行中的对话关联。第一条消息应省略该字段，因为服务器会生成 `contextId` 并放入响应。不要重复发送已结束轮次的 `taskId`。

**2. 发送消息**：`contextId` 放在 `params.message` 中传输。Agent Server 将它用作 LangGraph 的 `thread_id`，因此无需再设置单独的追踪字段。

**3. 在智能体之间共享上下文**：让第一个智能体生成 `contextId`，此后在该对话中将同一个值传给每个智能体。这样，它们的追踪记录就会归入同一线程。

### 在非 LangGraph 智能体中接收 thread_id {#receive-thread_id-in-non-langgraph-agents}

[上一节](#tracing-across-multiple-agents)介绍了发送消息的客户端如何传递 `contextId`。如果有一个智能体不是用 LangGraph 构建的，它也需要在接收端读取 `contextId`，并将其附加为线程标识符，才能让追踪记录进入同一 LangSmith 线程。用 `langsmith.integrations.otel.configure()` 配置自动追踪，再从传入的 A2A 请求读取 `params.message.contextId`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastapi import FastAPI, Request
from langsmith.integrations.otel import configure as configure_otel
from opentelemetry import trace
import json

# --- 1. Configure OTel ---
# Set up automatic tracing to LangSmith for your non-LangGraph agent.
configure_otel()
tracer = trace.get_tracer(__name__)

app = FastAPI()

@app.middleware("http")
async def set_thread_id_middleware(request: Request, call_next):
    thread_id = None
    if request.method == "POST":
        body_bytes = await request.body()
        if body_bytes:
            # --- 2. Extract contextId from the incoming A2A message ---
            try:
                body = json.loads(body_bytes)
                thread_id = body["params"]["message"].get("contextId")
            except (ValueError, KeyError, TypeError):
                pass
            # Re-inject the body so downstream handlers can still read it
            async def receive():
                return {"type": "http.request", "body": body_bytes}
            request._receive = receive

    # --- 3. Attach thread_id to the trace ---
    # langsmith.metadata.thread_id groups this trace with others in the same thread.
    with tracer.start_as_current_span("agent") as span:
        if thread_id:
            span.set_attribute("langsmith.metadata.thread_id", thread_id)
        return await call_next(request)
```

在这个中间件之后，将智能体路由注册到 `app`。

> [!NOTE]
>
> 在环境中设置 `LANGSMITH_API_KEY`、`LANGSMITH_AGENT_ID` 和 `LANGSMITH_AGENT_ENVIRONMENT`。对话中的所有参与者应使用相同的追踪目的地，这样才能在同一处查看各方的追踪记录。

### 在 LangSmith 中查看追踪记录 {#view-traces-in-langsmith}

运行多智能体对话后，打开 [LangSmith 界面](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=langsmith-server-a2a)，进入 **Threads**。所有参与智能体的全部轮次都会出现在一个线程下，通过共用的 `thread_id` 标识。

## 测试你的集成 {#test-your-integration}

### 对自己的部署进行测试 {#against-your-own-deployment}

获取智能体卡片，然后发送一条消息：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
curl "https://your-deployment/a2a/{assistant_id}/.well-known/agent-card.json"
```

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
curl -X POST "https://your-deployment/a2a/{assistant_id}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "SendMessage",
    "params": {
      "message": {
        "role": "ROLE_USER",
        "parts": [{"text": "hello"}],
        "messageId": "test-1"
      }
    }
  }'
```

响应包含 `result.task.id` 与 `result.task.contextId`。在下一条消息中复用 `contextId`，
即可继续同一段对话。

如需流式传输，请发送 `Accept: text/event-stream` 并使用 `SendStreamingMessage`。第一条事件是
`Task`，随后是状态与产物的更新。

### 使用官方一致性测试套件 {#against-the-official-conformance-suite}

A2A 发布了一个技术兼容性测试套件，
位于 [a2aproject/a2a-tck](https://github.com/a2aproject/a2a-tck)。它按
RFC 2119 的要求等级评估实现，可以测试任意 A2A 端点，包括你的端点。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
./run_tck.py --sut-host https://your-deployment/a2a/{assistant_id} --transport jsonrpc
```

> [!NOTE]
>
> TCK 用 `messageId` 的前缀触发某些场景，例如 `tck-input-required`，具体见它的
> `docs/SUT_REQUIREMENTS.md`。未实现这些前缀的图会将相应要求标为
> 跳过，而不是失败。

### Agent Server 目前未通过的项目 {#what-agent-server-currently-fails}

Agent Server 将 TCK 作为每次 CI 构建的必需检查，依据仓库中保存的已知失败项
列表进行校验。如果出现新的失败项，或者列表里某项要求开始通过，CI 都会失败，
因此列表不会与服务器的实际行为脱节。

在使用以下能力前请了解这些差异：

| 目前的差异 | 实际行为 |
| - | - |
| 响应的传输格式仍为 v0.3 | 任务、消息和各内容部分包含 `kind` 与 `mimeType`，而非根据 v1.0 规则以字段是否存在区分类型。 |
| 流式事件没有包装层 | SSE 发出带 `final` 的 v0.3 对象，而不使用 `statusUpdate` 或 `artifactUpdate` 包装。 |
| `tool_results` 使用下划线命名 | v1.0 要求 `toolResults`。目前有意保留原字段，因为仍在使用的 A2UI 客户端会读取它。 |
| 时间戳 | 序列化为 `+00:00`，而不是 ISO 8601 的 `Z` 后缀。 |
| `SubscribeToTask` | 返回 `-32601`，而规范要求 `-32001`。 |
| 推送通知配置 | 返回 `-32601`，而规范要求 `-32003`。 |
| 错误不带 `data` | 不附加 `google.rpc.ErrorInfo` 的原因或域。 |
| `A2A-Version` 请求头 | 服务器不读取此请求头，因此会处理不受支持的版本，而不是返回 `-32009`。 |
| 智能体卡片缓存 | 不提供 `Cache-Control`、`ETag` 或 `Last-Modified` 响应头。 |
| `GetExtendedAgentCard` | 提供该方法，但不会通过 `capabilities.extendedAgentCard` 声明。 |

## 禁用 A2A {#disable-a2a}

要禁用 A2A 端点，在 `langgraph.json` 配置文件中将 `disable_a2a` 设为 `true`：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "$schema": "https://langgra.ph/schema.json",
  "http": {
    "disable_a2a": true
  }
}
```

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/server-a2a.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
