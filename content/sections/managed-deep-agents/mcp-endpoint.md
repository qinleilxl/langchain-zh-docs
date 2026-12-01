---
title: "Connect MCP clients to a Managed Deep Agent"
titleZh: "将 MCP 客户端连接到托管智能体"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint"
descriptionZh: "将已部署的托管智能体作为工具，提供给 Claude Code 等 MCP 客户端。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 将 MCP 客户端连接到托管智能体

> 将已部署的托管智能体作为工具，提供给 Claude Code 等 MCP 客户端。

Managed Deep Agents 的所有部署都运行在 [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 上，因此每项部署都会在 `/mcp` 提供 Agent Server 的[模型上下文协议](https://modelcontextprotocol.io/introduction)（MCP）端点。任何支持可流式 HTTP 传输的 MCP 客户端都可以把已部署的智能体作为工具调用，让其他助手或智能体无需直接调用部署 API 就能向它委派工作。

本页说明如何找到 Managed Deep Agents 的 URL 并进行身份验证。协议行为及通用 Agent Server 客户端设置见 [Agent Server 的 MCP 端点](https://docs.langchain.com/langsmith/server-mcp.md)。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

该端点让你把智能体作为工具提供给外部。[MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)的方向相反，将远程 MCP 服务器上的工具添加到你的智能体。同一个部署可以同时用两者。

## 查找端点 URL {#find-the-endpoint-url}

端点位于部署 API URL 的 `/mcp` 路径：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<DEPLOYMENT_API_URL>/mcp
```

`mda deploy` 输出的是 LangSmith 部署控制台 URL，不是 API URL。打开控制台，从部署详情复制 **API URL**，然后追加 `/mcp`。

[`mda dev`](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development) 启动的本地服务器会提供同一个端点。给 CLI 输出的本地服务器 URL 追加 `/mcp` 即可。

## 验证请求身份 {#authenticate-requests}

与部署上的其他路由一样，MCP 端点采用该部署的[身份配置](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)。发送与配置模式匹配的凭据：

| 身份验证模式 | 请求头 |
| - | - |
| LangSmith API 密钥（默认） | `x-api-key: <LANGSMITH_API_KEY>` |
| Supabase | `Authorization: Bearer <access_token>` |

在默认的 LangSmith API 密钥模式下，密钥必须属于部署所在的工作区。其他工作区的有效密钥也会被拒绝。

身份验证失败时，会返回以下三种响应之一：

| 状态码 | 响应体 | 原因 |
| - | - | - |
| 401 | `{"detail":"missing x-api-key"}` | 请求未包含凭据请求头。 |
| 403 | `{"detail":"API key is forbidden"}` | 密钥无效、已撤销或已过期。 |
| 403 | `{"detail":"API key tenant mismatch"}` | 密钥有效，但所属工作区与部署不同。 |

`mda dev` 启动的本地服务器不要求凭据。它会向每位调用者授予未限定范围的本地服务主体，因此该机器上的任意客户端都可以调用 `/mcp` 和其他路由。只有已部署的实例才强制要求请求头凭据。

> [!WARNING]
>
> 持有 LangSmith API 密钥的人都能访问部署，MCP 客户端也会把请求头保存在自身配置中。加到客户端配置中的密钥应按工作区共享密钥管理。

> [!NOTE]
>
> Supabase 身份验证需要访问令牌，用户须登录你的应用才能获得。只支持静态请求头的 MCP 客户端无法签发该令牌，因此供 MCP 客户端调用的部署应使用默认的 LangSmith API 密钥模式。

## 智能体公开哪些信息 {#understand-what-the-agent-exposes}

Agent Server 把智能体公开为 MCP 工具：

* **工具名**：在[智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#parameters)中为智能体设置的 `name`。
* **工具输入模式**：智能体的输入模式。

关于传输方式及 Agent Server MCP 的其他行为，请参阅 [Agent Server 的 MCP 端点](https://docs.langchain.com/langsmith/server-mcp.md)。

## 将智能体添加到 Claude Code {#add-the-agent-to-claude-code}

将端点注册为 HTTP MCP 服务器：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
claude mcp add --transport http research-assistant \
  <DEPLOYMENT_API_URL>/mcp \
  --header "x-api-key: $LANGSMITH_API_KEY"
```

服务器连接后，Claude Code 会将智能体列为工具。

在 JSON 配置中，Claude Code 会展开请求头值中的 `${VAR}`，因此密钥保留在环境变量里，无需写进配置文件：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
"headers": { "x-api-key": "${LANGSMITH_API_KEY}" }
```

## 将智能体添加到其他 MCP 客户端 {#add-the-agent-to-another-mcp-client}

读取 `mcpServers` 配置的客户端，可以直接接收端点及请求头：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "mcpServers": {
    "research-assistant": {
      "type": "http",
      "url": "<DEPLOYMENT_API_URL>/mcp",
      "headers": {
        "x-api-key": "<LANGSMITH_API_KEY>"
      }
    }
  }
}
```

只能接收 URL 并协商 OAuth 的客户端，不能向端点完成身份验证，因为端点需要请求头凭据。请显式配置请求头。缺少请求头时，客户端可能回退到 OAuth 并报告动态客户端注册失败，反而掩盖未提供请求头的真实原因。

## 从代码调用端点 {#call-the-endpoint-from-code}

通过 MCP 客户端库加载智能体工具，再将工具传给模型或另一个智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os

from fastmcp.client import Client
from fastmcp.client.transports import StreamableHttpTransport
from langchain.mcp import MCPAdapter

async with MCPAdapter(
    Client(
        StreamableHttpTransport(
            "<DEPLOYMENT_API_URL>/mcp",
            headers={"x-api-key": os.environ["LANGSMITH_API_KEY"]},
        )
    )
) as adapter:
    tools = await adapter.list_tools()
```

从环境变量读取凭据，不要将凭据写死在客户端代码里。

## 了解会话行为 {#understand-session-behavior}

Agent Server 的 MCP 请求不使用[会话](https://docs.langchain.com/langsmith/server-mcp.md#session-behavior)，所以不同工具调用之间不共享线程状态。因等待输入暂停的调用会保留自己的状态，直到客户端回答。更多信息见[通过 MCP 实现人工介入](https://docs.langchain.com/langsmith/server-mcp-elicitation.md)。

要跨调用保留知识，可以[启用持久记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)。持久记忆是可选功能，由部署的所有调用者共享。如果不同 MCP 客户端不应互相影响，请不要启用。

## 何时使用 MCP 端点 {#when-to-use-the-mcp-endpoint}

| 概念 | 类型 | 如何与智能体交互 |
| - | - | - |
| **MCP 端点** | 部署 API | 将智能体作为工具提供给 MCP 客户端 |
| **[MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)** | 托管配置 | 为智能体添加远程 MCP 服务器托管的工具 |
| **[消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)** | 托管配置 | 从外部消息服务接收消息以启动智能体运行，并送达响应 |

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="Agent Server" href="https://docs.langchain.com/langsmith/agent-server-overview.md" icon="server" rich>
了解托管所有 Managed Deep Agents 部署的运行时。
</Card>
<Card title="Agent Server MCP" href="https://docs.langchain.com/langsmith/server-mcp.md" icon="plug" rich>
阅读 Agent Server MCP 协议参考。
</Card>
<Card title="MCP 连接器" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md" icon="plug-connected" rich>
将远程 MCP 服务器上的工具添加到智能体。
</Card>
<Card title="身份" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md" icon="user" rich>
验证部署调用者的身份。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-mcp-endpoint.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
