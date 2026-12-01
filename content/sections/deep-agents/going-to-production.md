---
title: "Going to production"
titleZh: "投入生产"
source: "https://docs.langchain.com/oss/python/deepagents/going-to-production"
descriptionZh: "使用持久记忆、沙箱、容错中间件与适当的部署方式，将深度智能体投入生产。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 投入生产

> 使用持久记忆、沙箱、容错中间件与适当的部署方式，将深度智能体投入生产。

本指南介绍如何使用 SDK 将深度智能体从本地原型部署到生产环境。若希望运行生产智能体而不自行管理基础设施，可从 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 入手，或[迁移到 Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-migrate.md)。下文介绍自行托管智能体或运行自定义 [Agent Server](https://docs.langchain.com/langsmith/deployment.md) 时，如何界定记忆的作用域、配置执行环境、添加防护措施和连接前端。

## 概览 {#overview}

智能体利用来自记忆与执行环境的信息完成任务。
在生产环境中，有几个基本概念决定信息如何共享和访问：

* **线程**：一段对话。消息历史和临时文件默认只在该线程中使用，不会延续到其他线程。
* **用户**：与智能体交互的人。记忆和文件可供某个用户私有，也可跨用户共享。身份与权限由你的[身份验证层](https://docs.langchain.com/langsmith/auth.md)确定。
* **助手**：配置好的智能体实例。记忆和文件可绑定到一个助手，也可在所有助手间共享。

本页内容包括：

* **[LangSmith Agent Server](#langsmith-deployments)**：使用 Managed Deep Agents（推荐），或使用带身份验证、Webhook 和 cron 的自定义 Agent Server。
* **[生产环境注意事项](#production-considerations)**：调用、多租户、身份验证、凭据、异步和持久执行。
* **[记忆](#memory)**：跨对话保留信息。
* **[执行环境](#execution-environment)**：文件存储与代码执行。
* **[防护措施](#guardrails)**：权限和数据隐私。
* **[前端](#frontend)**：将界面连接到已部署的智能体。

## LangSmith Agent Server {#langsmith-deployments}

![Managed Deep Agents 将智能体配置、工具和运行时设置打包后交给 LangSmith](https://mintcdn.com/langchain-5e9cc07a/9oyV6nbtSbBRfaE1/oss/images/deepagents/production/deepagents-deploy-config.png?fit=max\&auto=format\&n=9oyV6nbtSbBRfaE1\&q=85\&s=5c3f2961994afe5fe67a2f5c9e9ba7ac)

推荐通过 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 将深度智能体投入生产。这是在 LangSmith 中创建、运行与运营深度智能体的托管运行时，主要通过 CLI 使用。Managed Deep Agents 处于公开 [Beta 测试](https://docs.langchain.com/langsmith/release-stages.md)阶段，在 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 与[自带云（BYOC）](https://docs.langchain.com/langsmith/byoc.md)中均可用。BYOC 需要 Managed Deep Agents CLI 和 SDK v0.10 或更高版本。它采用同一套 Deep Agents 运行框架，但你将智能体编写为一组项目文件，并在托管运行时中声明它，无需自行编译。详见[与 Deep Agents 的关系](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md#relationship-to-deep-agents)。

如果团队需要自定义应用代码、自定义路由或高级身份验证，可以直接配置 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md)。两种方式都会预配智能体所需的基础设施，包括[线程](https://docs.langchain.com/langsmith/use-threads.md)、[运行](https://docs.langchain.com/langsmith/runs.md)、存储和检查点保存器，无需自行设置。自定义 Agent Server 还内置[身份验证](https://docs.langchain.com/langsmith/auth.md)、[Webhook](https://docs.langchain.com/langsmith/use-webhooks.md)、[cron 任务](https://docs.langchain.com/langsmith/cron-jobs.md)与[可观测性](https://docs.langchain.com/langsmith/observability.md)，并可以通过 [MCP](https://docs.langchain.com/langsmith/server-mcp.md) 或 [A2A](https://docs.langchain.com/langsmith/server-a2a.md) 提供智能体。

> [!TIP]
>
> LangSmith Cloud 部署自动将追踪发往以部署名称命名的项目。打开 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-going-to-production) 可调试运行和监控用量。对于混合或自托管部署，请参阅 [LangSmith 追踪](https://docs.langchain.com/langsmith/data-plane.md#langsmith-tracing)。还建议启用 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，监控追踪记录、发现问题并提出修复建议。

除非另有说明，本页所有代码片段均使用以下 `langgraph.json`：

```json langgraph.json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "agent": "./agent.py:agent"
  },
  "env": ".env"
}
```

`langgraph.json` 是配置文件，告诉 LangGraph CLI 和 Agent Server 如何构建与运行应用。它位于项目根目录，本地开发（使用 `langgraph dev`）和生产部署都需要它。主要字段如下：

| 字段 | 说明 |
| - | - |
| `dependencies` | 要安装的软件包。`["."]` 会将当前目录作为包安装，从 `requirements.txt`、`pyproject.toml` 或 `package.json` 读取配置。 |
| `graphs` | 将图 ID 映射到代码所在位置。每个条目形如 `"<id>": "./<file>:<variable>"`。`<id>` 是通过 API 调用图时使用的名称，`<variable>` 是从 `<file>` 导出的已编译图或构造函数。 |
| `env` | 包含环境变量（API 密钥和密钥等）的 `.env` 文件路径。这些变量在构建时设置，运行时可用。 |

完整配置选项见[应用结构](https://docs.langchain.com/oss/python/langgraph/application-structure.md)，其中包括自定义 Docker 步骤、存储索引和身份验证处理函数等。

## 生产环境注意事项 {#production-considerations}

### 调用智能体 {#invoking-the-agent}

在生产环境中，每次调用都应携带两个运行级参数：

* **`thread_id`**（通过 `config={"configurable": {"thread_id": ...}}` 传入）：对话的固定标识符。[检查点保存器](#durability)用它持久化和恢复消息历史，后续轮次得以继续同一段对话。要开启新的对话，请生成新的 `thread_id`。
* **`context`**：工具和中间件在调用时读取的单次运行数据，例如 `user_id`、API 密钥、功能开关或会话元数据。用 `context_schema` 定义数据结构，再通过 `runtime.context` 访问。详见[运行时上下文](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#runtime-context)。

两者彼此独立，几乎总是一起传入：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain_core.utils.uuid import uuid7


@dataclass
class Context:
    user_id: str


agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    context_schema=Context,
)

# Start a conversation
config = {"configurable": {"thread_id": str(uuid7())}}
agent.invoke(
    {"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    config=config,
    context=Context(user_id="user-123"),
)

# Follow-up on the same conversation: reuse the same thread_id
agent.invoke(
    {"messages": [{"role": "user", "content": "Make it 5 days instead"}]},
    config=config,
    context=Context(user_id="user-123"),
)
```

<Card title="查看示例追踪记录" href="https://smith.langchain.com/public/ac1bd8bf-708b-4535-88d6-980424448fd3/r" icon="external-link" rich>
打开此示例的公开 LangSmith 运行。
</Card>

用 LangGraph SDK 部署时，SDK 会替你管理线程。将返回的 `thread_id` 传给每次运行：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph_sdk import get_client

client = get_client(url="<DEPLOYMENT_URL>", api_key="<LANGSMITH_API_KEY>")

thread = await client.threads.create()
async for chunk in client.runs.stream(
    thread["thread_id"],  # [!code highlight]
    "agent",
    input={"messages": [{"role": "user", "content": "Plan a 3-day trip to Tokyo"}]},
    context={"user_id": "user-123"},  # [!code highlight]
    stream_mode="updates",
):
    print(chunk.data)
```

> [!TIP]
>
> `thread_id` 划定*对话*范围，包括消息历史和检查点。`context` 携带工具及中间件读取的*单次运行*数据。两者独立，改变一个不会影响另一个，可以只传一个，也可以同时传入。

### 多租户 {#multi-tenancy}

智能体为多位用户服务时，需要解决三个问题：验证每位用户的身份、控制他们可访问的资源，以及管理智能体代表用户操作时使用的凭据。

![三层身份与权限管理：终端用户身份验证、智能体代表用户操作时的认证，以及团队 RBAC](https://mintcdn.com/langchain-5e9cc07a/9oyV6nbtSbBRfaE1/oss/images/deepagents/production/auth-layers.png?fit=max\&auto=format\&n=9oyV6nbtSbBRfaE1\&q=85\&s=11137d8bae74093c459416fd3e541d68)

#### 用户身份与访问控制 {#user-identity-and-access-control}

[LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 支持通过[自定义身份验证](https://docs.langchain.com/langsmith/custom-auth.md)核实用户身份，并通过[授权处理函数](https://docs.langchain.com/langsmith/auth.md)控制对线程、助手和存储命名空间等资源的访问。授权处理函数在身份验证成功后运行，可以：

* 用归属元数据为资源打标签，例如 `owner: user_id`。
* 返回过滤条件，让用户只看到自己的资源。
* 对未授权操作返回 HTTP 403，拒绝访问。

逐步教程见[将对话设为私有](https://docs.langchain.com/langsmith/resource-auth.md)。也可观看[自定义身份验证视频](https://www.youtube.com/watch?v=DkNqgCz8cjE)。

[记忆的作用域](#scoping)与[执行环境的作用域](#execution-environment)决定哪些数据可以跨用户共享。详见下文。

#### 基于角色的访问控制 {#role-based-access-control}

LangSmith 的[基于角色的访问控制（RBAC）](https://docs.langchain.com/langsmith/rbac.md)决定工作区中的哪些成员能部署、配置和监控智能体。这与前述的终端用户授权不同。

| 角色 | 权限 |
| - | - |
| 工作区管理员（Workspace Admin） | 拥有完整权限，包括管理设置与成员。 |
| 工作区编辑者（Workspace Editor） | 可以创建和修改资源，但不能删除运行记录或管理成员。 |
| 工作区查看者（Workspace Viewer） | 只读访问。 |

企业方案可以使用权限更细的自定义角色。完整权限模型见 [RBAC 参考](https://docs.langchain.com/langsmith/rbac.md)。

#### 终端用户凭据 {#end-user-credentials}

当智能体需要代表用户调用外部 API，例如读取其 GitHub 仓库、发送 Slack 消息或查询其数据仓库时，需要一种方式将用户凭据传给智能体，而不把凭据硬编码在程序中。

**通过 Agent Auth 使用 OAuth。** [Agent Auth](https://docs.langchain.com/langsmith/agent-auth.md) 提供托管的 OAuth 2.0 流程。配置 OAuth 提供商后，智能体可按用户请求相应权限范围内的令牌。首次使用时，智能体会[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)执行并展示 OAuth 授权网址。用户完成身份验证后，智能体用有效令牌恢复运行。令牌会自动保存和刷新。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_auth import Client
from langchain.tools import tool, ToolRuntime

auth_client = Client()

# Inside your agent's tool:
@tool
async def github_action(runtime: ToolRuntime):
    """Perform an action on behalf of the user via GitHub."""
    auth_result = await auth_client.authenticate(
        provider="github",
        scopes=["repo", "read:org"],
        user_id=runtime.server_info.user.identity,  # [!code highlight]
    )
    # Use auth_result.token for GitHub API calls on the user's behalf
```

**向沙箱请求注入凭据。** 如果智能体在[沙箱](#sandboxes)中运行的代码需要调用外部 API，[沙箱认证代理](https://docs.langchain.com/langsmith/sandbox-auth-proxy.md)可自动向出站请求注入凭据，使沙箱代码不会收到原始 API 密钥。设置细节见[管理密钥](#managing-secrets)。

**工作区密钥。** 对所有用户共用的 API 密钥，例如组织的 LLM 提供商密钥和搜索 API 密钥，请将它们保存为 LangSmith [工作区密钥](https://docs.langchain.com/langsmith/set-up-hierarchy.md#configure-workspace-settings)。详见[管理密钥](#managing-secrets)。

### 异步 {#async}

基于 LLM 的应用通常受 I/O 限制，需要调用语言模型、数据库与外部服务。异步编程允许这些操作并发执行而不是等待阻塞，从而改善吞吐量和响应速度。

> [!NOTE]
>
> LangChain 约定异步方法名前加 `a`，例如 `ainvoke`、`abefore_agent` 和 `astream`。对应的同步与异步方法位于同一个类或命名空间。

构建生产应用时：

* **编写异步工具。** LangChain 在单独的线程运行同步工具，以避免阻塞；原生异步工具可以完全省去线程开销。
* **使用异步中间件方法。** 自定义[中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom.md)应实现异步钩子，例如用 `abefore_agent` 代替 `before_agent`。
* **异步管理外部资源的生命周期。** 创建[沙箱](#sandboxes)或连接 [MCP 服务器](https://docs.langchain.com/oss/python/langchain/mcp.md)需要进行网络调用，应等待异步结果。这就是为这些资源进行预配的[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)采用异步形式的原因。

### 持久执行 {#durability}

Deep Agents 运行在 LangGraph 上，开箱即用地支持持久执行。[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)层在每一步保存状态检查点，因此因故障、超时或[人在回路](https://docs.langchain.com/oss/python/langgraph/interrupts.md)暂停而中断的运行，可以从最近记录的状态恢复，不必重新处理已完成的步骤。对于会启动大量子智能体的长时间运行，途中失败不会丢失已经完成的工作。

![持久执行：一个工作进程在运行中崩溃后，另一个从最新的检查点继续运行](https://mintcdn.com/langchain-5e9cc07a/9oyV6nbtSbBRfaE1/oss/images/deepagents/production/durable-execution.png?fit=max\&auto=format\&n=9oyV6nbtSbBRfaE1\&q=85\&s=d3bfd69460769dba142c68c7a20ae43b)

检查点还支持：

* **不限时的[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。** 人在回路工作流可以暂停数分钟或数天，然后从中断的位置恢复。
* **[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)。** 每个保存检查点的步骤都是一个可回溯的快照，出现问题时可从较早的状态重新执行。
* **安全处理敏感操作。** 对于涉及付款或其他不可逆操作的工作流，检查点提供审计记录与恢复点，可用于检查采取操作时的确切状态。

> [!TIP]
>
> [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 会自动配置持久的检查点保存器。自行托管时，设置方法见[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

## 记忆 {#memory}

没有记忆时，每段对话都从零开始。记忆让智能体能跨对话保留用户偏好、习得的指令和以往经历，逐步为用户提供更贴合的行为。记忆类型的概述见[记忆概念指南](https://docs.langchain.com/oss/python/concepts/memory.md)。

![短期记忆通过检查点限定在单个线程内，长期记忆由存储层保留，可跨线程使用](https://mintcdn.com/langchain-5e9cc07a/9oyV6nbtSbBRfaE1/oss/images/deepagents/production/memory.png?fit=max\&auto=format\&n=9oyV6nbtSbBRfaE1\&q=85\&s=3ec585271dcd8d62e0207d79d68c296b)

### 划分作用域 {#scoping}

持久记忆会跨对话保留。关键问题是如何按用户和助手划分范围。合适的作用域取决于谁应该看到并修改数据：

| 作用域 | 命名空间 | 场景 | 示例 |
| - | - | - | - |
| **用户**（推荐默认值） | `(user_id)` | 各用户的偏好与上下文 | “我喜欢简洁的答复” |
| **助手** | `(assistant_id)` | 某个助手共用的指令 | “帖子不得超过 280 个字符” |
| **全局** | `(org_id)` | 对所有用户和助手都只读的政策 | “不披露内部定价” |

> [!WARNING]
>
> 共享记忆（助手级、用户级或组织级）可能成为提示词注入渠道。如果一个用户能写入另一位用户的对话会读取的记忆，恶意用户就能把指令注入该共享状态。请按需强制只读访问，例如仅允许应用代码写入全组织的政策，不允许智能体写入。用[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)以声明方式拒绝对共享路径的写入，或使用[后端策略钩子](https://docs.langchain.com/oss/python/deepagents/backends.md#add-policy-hooks)自定义校验逻辑。

### 配置 {#configuration}

在 Deep Agents 中，记忆以文件形式存放在虚拟文件系统中。默认情况下，文件只在一个线程（对话）内可用，不跨线程共享。
若要跨线程共享记忆，可将 `/memories/` 之类的路径路由到 [StoreBackend](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend)，由该后端写入 LangGraph [Store](https://docs.langchain.com/langsmith/custom-store.md)。用 [CompositeBackend](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend) 同时提供线程级临时空间和跨线程的[长期记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)。

> [!NOTE]
>
> 下方使用 `rt.server_info` 和 `rt.execution_info` 的命名空间方式要求 `deepagents>=0.5.0`。

> [tab] 用户（推荐）
>
> 以 `user_id` 作为命名空间。每位用户都有自己的私有记忆。大多数应用只部署一个助手，因此推荐将其作为默认设置。
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(
>                 namespace=lambda rt: (
>                     rt.server_info.assistant_id,  # [!code highlight]
>                     rt.server_info.user.identity,  # [!code highlight]
>                 ),
>             ),
>         },
>     ),
>     system_prompt="""You have persistent memory at /memories/.
>
>     Read /memories/instructions.txt at the start of each conversation for
>     accumulated knowledge and preferences. When you learn something that
>     should persist, update that file.""",
> )
> ```

> [tab] 助手
>
> 以 `assistant_id` 作为命名空间。使用同一个助手的用户共用这份记忆，因此任何用户都能读取或更新它。可以用它保存适用于该助手所有用户的共享指令或知识，例如“始终使用正式语气”。
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(
>                 namespace=lambda rt: (
>                     rt.server_info.assistant_id,  # [!code highlight]
>                 ),
>             ),
>         },
>     ),
> )
> ```

> [tab] 用户
>
> 仅以 `user_id` 作为命名空间。用户在所有助手中共用自己的记忆。适合保存应在所有助手中生效的全局用户资料，例如姓名、时区和沟通偏好。
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(
>                 namespace=lambda rt: (rt.server_info.user.identity,),  # [!code highlight]
>             ),
>         },
>     ),
> )
> ```

> [tab] 组织
>
> 以 `org_id` 作为命名空间。所有用户和助手共用记忆。通常用于全组织的政策，例如合规规则和品牌指南，智能体应只能读取这些内容。为防止提示词注入，应仅允许应用代码写入。
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(
>                 namespace=lambda rt: (rt.context.org_id,),
>             ),
>         },
>     ),
> )
> ```

应用代码也可通过 [Store API](https://docs.langchain.com/langsmith/custom-store.md) 读写存储。示例见[进阶用法](https://docs.langchain.com/oss/python/deepagents/memory.md#advanced-usage)。

完整 API 见[命名空间工厂函数](https://docs.langchain.com/oss/python/deepagents/backends.md#namespace-factories)。关于可自我改进的指令、知识库等记忆模式，参阅[长期记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)。

## 执行环境 {#execution-environment}

在本地，智能体可以直接读写磁盘文件和运行 Shell 命令。生产环境下需要兼顾隔离和持久化。合适的配置取决于智能体是否需要执行代码：

* 如果智能体只需读写文件，**文件系统后端**就足够。按持久化需求选择后端：线程级临时空间、跨线程存储，或两者结合。
* **沙箱**在隔离的容器中提供 `execute` 工具，用于运行 Shell 命令。如果智能体需要运行代码、安装软件包，或执行文件 I/O 之外的操作，请使用沙箱。

### 文件系统 {#filesystem}

按需要保留的内容选择后端：

* [StateBackend](https://reference.langchain.com/python/deepagents/backends/state/StateBackend)（默认）：线程级临时空间。检查点保存器让文件能在同一线程的多轮交互间保留，但不跨线程共享。由于每步都会保存检查点，请避免写入大型文件。

* [StoreBackend](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend)：可跨对话保留的跨线程存储。通过[命名空间工厂函数](https://docs.langchain.com/oss/python/deepagents/backends.md#namespace-factories)划分作用域。

* [CompositeBackend](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend)：结合两者。默认使用线程级临时空间，指定路径（如 `/memories/`）路由到跨线程存储。

* [`ContextHubBackend`](https://docs.langchain.com/oss/python/deepagents/backends#contexthubbackend)：将文件持久存放在 LangSmith Hub 仓库（`owner/name` 或 `name`）。需要使用 LangSmith 原生持久化且不想另外预配 LangGraph 存储时，可选择它。

完整的后端列表和自定义构建方式见[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)。

> [!WARNING]
>
> `FilesystemBackend` 和 `LocalShellBackend` 会直接访问宿主机。不要在部署后的智能体中使用它们。

### 沙箱 {#sandboxes}

如果智能体需要运行代码，不仅是读写文件，请使用[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。沙箱在隔离的容器中提供文件系统和运行 Shell 命令的 `execute` 工具。隔离也保护宿主机：如果智能体运行的代码耗尽内存或崩溃，影响仅限沙箱，服务器仍能运行。

#### 生命周期 {#lifecycle}

关键是决定沙箱的保留时间：每段对话创建一个新的沙箱，还是让多段对话共用一个持久环境？

| 作用域 | 沙箱 ID 保存位置 | 生命周期 | 使用示例 |
| - | - | - | - |
| **线程级** | [线程](https://docs.langchain.com/langsmith/use-threads.md)元数据 | 每段对话重建，TTL 到期时清理 | 每段对话都需要干净环境的数据分析机器人 |
| **助手级** | [助手](https://docs.langchain.com/langsmith/assistants.md)配置 | 跨所有对话共享 | 在不同对话间维护同一个克隆仓库的编码助手 |

> [!NOTE]
>
> 下例用异步[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)代替静态图，因为需要 `thread_id` 或 `assistant_id` 来查询或创建对应的沙箱。图工厂函数不会收到完整的 `Runtime`，其中没有 `server_info` 或 `execution_info`。改为接收 `RunnableConfig`，从 `config["configurable"]` 读取 `thread_id` 与 `assistant_id`。沙箱创建是受 I/O 限制的操作，且需要在调用时才能取得的运行信息，因此工厂函数采用异步形式。

> [tab] 线程级（最常用）
>
> 每段对话拥有自己的沙箱。[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)从运行配置读取 `thread_id`，因此每个[线程](https://docs.langchain.com/langsmith/use-threads.md)自动获得单独隔离的环境。按名称查询沙箱可以避免各次运行重复创建。沙箱 [TTL](https://docs.langchain.com/langsmith/configure-ttl.md) 到期后会清理。
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends.langsmith import LangSmithSandbox
> from langchain_core.runnables import RunnableConfig
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
>
>
> async def agent(config: RunnableConfig):
>     thread_id = config["configurable"]["thread_id"]  # [!code highlight]
>     sandbox_name = f"thread-{thread_id}"
>     existing = [
>         sb
>         for sb in client.list_sandboxes()
>         if getattr(sb, "name", None) == sandbox_name
>     ]
>     if existing:
>         ls_sandbox = existing[0]
>     else:
>         ls_sandbox = client.create_sandbox(
>             name=sandbox_name,
>             idle_ttl_seconds=3600,  # TTL: clean up when idle
>         )
>     return create_deep_agent(
>         model="google_genai:gemini-4-hydrogen",
>         backend=LangSmithSandbox(sandbox=ls_sandbox),
>     )
> ```

> [tab] 助手级
>
> 所有对话共用一个沙箱。[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)读取[助手](https://docs.langchain.com/langsmith/assistants.md) ID，值来自 `config["configurable"]`，因此使用同一助手的每个线程都会回到同一环境。文件、已安装的软件包和已克隆的仓库都会跨对话保留。
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends.langsmith import LangSmithSandbox
> from langchain_core.runnables import RunnableConfig
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
>
>
> async def agent(config: RunnableConfig):
>     assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
>     sandbox_name = f"assistant-{assistant_id}"
>     existing = [
>         sb
>         for sb in client.list_sandboxes()
>         if getattr(sb, "name", None) == sandbox_name
>     ]
>     if existing:
>         ls_sandbox = existing[0]
>     else:
>         ls_sandbox = client.create_sandbox(name=sandbox_name)
>     return create_deep_agent(
>         model="google_genai:gemini-4-hydrogen",
>         backend=LangSmithSandbox(sandbox=ls_sandbox),
>     )
> ```
>
> > [!WARNING]
> >
> > 助手级沙箱会逐渐积累文件、安装的软件包和其他状态。请向沙箱提供商配置 TTL、定期通过快照重置，或实现清理逻辑，以防沙箱的磁盘和内存占用无限增长。

由于 `agent` 变量是异步函数，而不是已编译的图，服务器将其视作[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)，每次运行时都会调用它并注入配置。工厂函数按名称查询或创建沙箱，再返回连接到该沙箱的新智能体图。

用 `langgraph deploy` 部署后，从应用代码中用 SDK 调用智能体。不论作用域如何，客户端代码相同。作用域完全由上面的智能体工厂函数处理，但行为不同：

> [tab] 线程级
>
> 每个线程都有独立的沙箱。同一线程的后续消息会复用同一个沙箱，但新线程总是从全新环境开始，不会遗留过去对话的文件或已安装的软件包。
>
> ```python client.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph_sdk import get_client
>
> client = get_client(url="<DEPLOYMENT_URL>", api_key="<LANGSMITH_API_KEY>")
>
> # Conversation 1: install pandas and analyze data
> thread_1 = await client.threads.create()
> async for chunk in client.runs.stream(
>     thread_1["thread_id"],
>     "agent",
>     input={"messages": [{"role": "human", "content": "Install pandas and analyze sales_data.csv"}]},
>     stream_mode="updates",
> ):
>     print(chunk.data)
>
> # Follow-up in the same conversation — pandas is still installed
> async for chunk in client.runs.stream(
>     thread_1["thread_id"],
>     "agent",
>     input={"messages": [{"role": "human", "content": "Now plot the results"}]},
>     stream_mode="updates",
> ):
>     print(chunk.data)
>
> # Conversation 2: fresh sandbox — pandas is NOT installed, no files from conversation 1
> thread_2 = await client.threads.create()
> async for chunk in client.runs.stream(
>     thread_2["thread_id"],
>     "agent",
>     input={"messages": [{"role": "human", "content": "What packages are installed?"}]},
>     stream_mode="updates",
> ):
>     print(chunk.data)
> ```

> [tab] 助手级
>
> 所有线程共用一个沙箱。适用于沙箱状态重建较为耗时的情况，例如已克隆仓库、已安装依赖或已有构建产物。同一个助手的任意对话都能从上次停止的位置继续，无需重复配置。
>
> ```python client.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph_sdk import get_client
>
> client = get_client(url="<DEPLOYMENT_URL>", api_key="<LANGSMITH_API_KEY>")
>
> # Conversation 1: clone and set up the project
> thread_1 = await client.threads.create()
> async for chunk in client.runs.stream(
>     thread_1["thread_id"],
>     "agent",
>     input={"messages": [{"role": "human", "content": "Clone https://github.com/org/repo and install dependencies"}]},
>     stream_mode="updates",
> ):
>     print(chunk.data)
>
> # Conversation 2: repo and dependencies are still there
> thread_2 = await client.threads.create()
> async for chunk in client.runs.stream(
>     thread_2["thread_id"],
>     "agent",
>     input={"messages": [{"role": "human", "content": "Run the test suite and fix any failures"}]},
>     stream_mode="updates",
> ):
>     print(chunk.data)
> ```

#### 文件传输 {#file-transfers}

沙箱是隔离的容器，应用代码无法直接访问其中的文件。请使用 `upload_files()` 和 `download_files()` 将数据传出或传入沙箱：

* **智能体运行前准备沙箱**：上传用户文件、[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)脚本、配置或[持久记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)，让智能体在开始时就具备必要内容。
* **智能体完成后取回结果**：下载生成的产物，如报告、图表和导出数据，并将更新的记忆同步回去，供后续对话使用。

各提供商的文件传输示例见[操作文件](https://docs.langchain.com/oss/python/deepagents/sandboxes.md#working-with-files)。有关提供商设置、安全和生命周期模式，请参阅完整的[沙箱指南](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。

> [accordion] 示例：用自定义中间件同步技能与记忆
>
> 智能体要执行的[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)脚本，必须在智能体运行前上传到沙箱。还可以同步[记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)，让智能体能在容器内读写它们。使用带 `before_agent` 和 `after_agent` 钩子的[自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom.md)，可跨沙箱边界传输文件：
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StoreBackend
> from deepagents.backends.langsmith import LangSmithSandbox
> from langchain.agents.middleware import AgentMiddleware, AgentState
> from langgraph.runtime import Runtime
> from langsmith.sandbox import SandboxClient
>
>
> def _safe_filename(key: str) -> str:
>     """Reject keys that contain path traversal or glob characters."""
>     name = key.split("/")[-1]
>     if ".." in name or any(c in name for c in ("*", "?")):
>         raise ValueError(f"Invalid key: {key}")
>     return name
>
>
> class SandboxSyncMiddleware(AgentMiddleware):
>     """Sync skills and memories between the store and the sandbox."""
>
>     def __init__(self, backend: CompositeBackend):
>         super().__init__()
>         self.backend = backend
>
>     async def abefore_agent(self, state: AgentState, runtime: Runtime) -> None:
>         """Upload skill scripts and memories into the sandbox."""
>         user_id = runtime.server_info.user.identity  # [!code highlight]
>         store = runtime.store
>         files = []
>         for item in await store.asearch(("skills", user_id)):
>             name = _safe_filename(item.key)
>             files.append((f"/skills/{name}", item.value["content"].encode()))
>         for item in await store.asearch(("memories", user_id)):
>             name = _safe_filename(item.key)
>             files.append((f"/memories/{name}", item.value["content"].encode()))
>         if files:
>             await self.backend.upload_files(files)
>
>     async def aafter_agent(self, state: AgentState, runtime: Runtime) -> None:
>         """Sync updated memories back to the store."""
>         user_id = runtime.server_info.user.identity  # [!code highlight]
>         store = runtime.store
>         items = await store.asearch(("memories", user_id))
>         results = await self.backend.download_files(
>             [f"/memories/{item.key}" for item in items]
>         )
>         for result in results:
>             if result.content is not None:
>                 await store.aput(
>                     ("memories", user_id),
>                     result.path.split("/")[-1],
>                     {"content": result.content.decode()},
>                 )
>
>
> client = SandboxClient()
> ls_sandbox = client.create_sandbox()
>
>
> backend = CompositeBackend(
>     default=LangSmithSandbox(sandbox=ls_sandbox),
>     routes={
>         "/skills/": StoreBackend(
>             rt,
>             namespace=lambda rt: ("skills", rt.server_info.user.identity),  # [!code highlight]
>         ),
>         "/memories/": StoreBackend(
>             rt,
>             namespace=lambda rt: ("memories", rt.server_info.user.identity),  # [!code highlight]
>         ),
>     },
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     middleware=[SandboxSyncMiddleware(backend)],
> )
> ```

#### 管理密钥 {#managing-secrets}

沙箱是隔离的容器，因此容器内无法使用宿主机的环境变量。如需让沙箱代码调用带有凭据的 API，可以用两种方式管理 API 密钥和其他密钥：

**认证代理（推荐）。** [沙箱认证代理](https://docs.langchain.com/langsmith/sandbox-auth-proxy.md)会拦截沙箱的出站请求，并自动注入身份验证请求头。沙箱代码按正常方式调用外部 API；代理按目标主机添加相应凭据。因此 API 密钥不会出现在沙箱代码、环境变量或日志中。

![沙箱认证代理在出站请求中注入凭据，因此密钥不会进入沙箱](https://mintcdn.com/langchain-5e9cc07a/9oyV6nbtSbBRfaE1/oss/images/deepagents/production/sandbox-auth-proxy.png?fit=max\&auto=format\&n=9oyV6nbtSbBRfaE1\&q=85\&s=632c4a493f1d5928e41c6865ab86d1da)

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "proxy_config": {
    "rules": [
      {
        "name": "openai-api",
        "match_hosts": ["api.openai.com"],
        "inject_headers": {
          "Authorization": "Bearer ${OPENAI_API_KEY}"
        }
      },
      {
        "name": "anthropic-api",
        "match_hosts": ["api.anthropic.com"],
        "inject_headers": {
          "x-api-key": "${ANTHROPIC_API_KEY}"
        }
      }
    ]
  }
}
```

形如 `${SECRET_KEY}` 的引用会解析为保存在 LangSmith [工作区设置](https://docs.langchain.com/langsmith/set-up-hierarchy.md#configure-workspace-settings)中的密钥。先在设置中配置密钥，再创建引用这些密钥的模板。

**工作区密钥。** 不需要由代理注入的 API 密钥，例如智能体服务器自身而非沙箱代码所用的密钥，请存为 LangSmith [工作区密钥](https://docs.langchain.com/langsmith/set-up-hierarchy.md#configure-workspace-settings)。它们作为运行时环境变量提供给该工作区的所有智能体。

> [!WARNING]
>
> 避免通过环境变量或上传文件将密钥送入沙箱。智能体可以读取沙箱内任何有权访问的文件或环境变量，包括凭据。使用认证代理可以让密钥完全留在沙箱之外。

## 防护措施 {#guardrails}

生产智能体自主运行，可能陷入无限循环、触及速率限制，或处理含敏感信息的用户数据。Deep Agents 提供两层防护：

* **[权限](#permissions)**：用声明式允许或拒绝规则控制智能体可读写哪些文件和目录。
* **[容错](#fault-tolerance)**：限流、重试、回退和错误处理。
* **[数据隐私](#data-privacy)**：在个人身份信息到达模型或写入日志之前检测并处理。

### 权限 {#permissions}

[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)是声明式的允许或拒绝规则，决定智能体可读写哪些文件与目录。可用权限将智能体限制在工作目录，保护敏感文件，或强制记忆只读。规则按声明顺序判定，第一条匹配的规则生效。

### 容错 {#fault-tolerance}

限流、重试、回退和错误处理见[容错](https://docs.langchain.com/oss/python/deepagents/fault-tolerance.md)。

### 数据隐私 {#data-privacy}

智能体处理的用户输入可能含电子邮件地址、信用卡号码或其他个人身份信息。可以在这些内容传到模型或被写入日志前进行检测与处理：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import PIIMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        PIIMiddleware("email", strategy="redact", apply_to_input=True),
        PIIMiddleware("credit_card", strategy="mask", apply_to_input=True),
    ],
)
```

支持的策略包括 `redact`（替换为 `[REDACTED_EMAIL]`）、`mask`（部分遮蔽，例如 `****-****-****-1234`）、`hash`（确定性哈希），以及 `block`（抛出错误）。也可以编写针对特定领域模式的自定义检测器。
完整配置见 [PIIMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware)。

Deep Agents 的默认中间件栈见[自定义配置](https://docs.langchain.com/oss/python/deepagents/customization.md#middleware)。有关其他 LangChain 预构建的中间件，例如重试、回退与个人身份信息检测，请参阅[内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md)。

## 前端 {#frontend}

Deep Agents 用 [`useStream`](https://docs.langchain.com/oss/python/langchain/frontend/overview) 将界面连接到智能体后端。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 是可在 React、Vue、Svelte 和 Angular 中使用的前端钩子，会实时从智能体传输消息、子智能体进度和自定义状态。

在本地，将 `useStream` 指向 `http://localhost:2024`。在生产环境中，将它指向你的 [Agent Server](https://docs.langchain.com/langsmith/deployment.md) 并配置重新连接，使用户在连接中断时不会丢失进度。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

function App() {
  const stream = useStream<typeof agent>({
    apiUrl: "https://your-deployment.langsmith.dev",
    assistantId: "agent",
  });
}
```

对于会启动许多子智能体的深度智能体工作流，提交消息时将 `recursionLimit` 设得高一些，以免长时间运行的执行被提前终止：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream.submit(
  { messages: [{ type: "human", content: text }] },
  {
    streamSubgraphs: true,
    config: { recursionLimit: 10000 },
  },
);
```

深度智能体专用界面模式，例如子智能体卡片、待办列表和自定义状态渲染，见[前端指南](https://docs.langchain.com/oss/python/deepagents/frontend/overview.md)。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/going-to-production.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
