---
title: "Connect to MCP servers"
titleZh: "连接到 MCP 服务器"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors"
descriptionZh: "将远程 MCP 服务器提供的工具添加到托管智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 连接到 MCP 服务器

> 将远程 MCP 服务器提供的工具添加到托管智能体。

将托管智能体连接到远程[模型上下文协议（MCP）](https://docs.langchain.com/oss/python/deepagents/mcp.md)服务器，即可在智能体中使用服务器提供的工具。Managed Deep Agents 会创建 MCP 客户端并加载工具。

多数远程 MCP 服务器要求身份验证。[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)提供验证方式；将连接声明为由用户持有后，每位调用者会自行授权自己的账户。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

在 `tools/mcp.py` 中声明 MCP 服务器：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  tools/
    mcp.py
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

如果要在项目中实现应用逻辑，请改用[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。

## 添加 MCP 服务器 {#add-mcp-servers}

如果工具已经部署在远程 MCP 服务器上，希望让 MDA 加载它们，又不想把它们导入智能体定义，就使用 MCP 服务器。

<Steps>
<Step title="声明服务器">
<a id="declare-the-servers"></a>

用 `define_mcp` 声明一个或多个远程服务器：

```python tools/mcp.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_mcp

mcp = define_mcp(
    servers={
        "langchainDocs": {
            "transport": "http",
            "url": "https://docs.langchain.com/mcp",
        },
    },
)
```

模块必须导出模块级变量 `mcp`。一个项目只有一份 MCP 声明，所以请在这里声明所有服务器。

Managed Deep Agents 支持可流式 HTTP（`"http"`）和旧版 SSE（`"sse"`）传输，但不支持 stdio MCP 服务器。可以通过 HTTP 提供 stdio 服务器，或将服务器的操作改为[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。

连接选项见[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

</Step>
<Step title="选择工具（可选）">
<a id="select-tools"></a>

默认情况下，Managed Deep Agents 会公开各服务器上的所有工具。要只公开选定的工具，请在服务器配置中设置许可列表：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    "transport": "http",
    "url": "https://docs.langchain.com/mcp",
    "include_tools": ["search_docs_by_lang_chain"],
}
```

如果只想隐藏特定工具，请用 `exclude_tools` 替换 `include_tools`。

两个选项可以同时使用。拒绝列表在许可列表之后应用，同一个工具不能出现在两份列表里。

选择工具时使用 Managed Deep Agents 添加前缀之前的 MCP 工具原名。工具名默认加上服务器名前缀以免冲突。例如，`langchainDocs` 服务器的 `search_docs_by_lang_chain` 工具会以 `langchainDocs__search_docs_by_lang_chain` 的名称公开。

</Step>
<Step title="提供凭据（可选）">
<a id="pass-credentials"></a>

如果 MCP 服务器要求凭据，请在服务器配置中声明连接，并在工作区创建该连接。

* **MCP OAuth**：如果服务器会公布 OAuth 支持并允许自动注册客户端，可以用 `mda connections create <slug>`（根据 MCP 声明推断）或 `mda connections create <slug> --mcp <url>` 创建连接。无需提供客户端 ID 或密钥。
* **不透明密钥或通用 OAuth**：如果使用静态 API 密钥或自行注册的 BYOT OAuth 应用，请创建不透明密钥连接或通用 OAuth 连接，然后将服务器的 `connection` 选项设为 `connections.get(...)`。

有关创建方式、连接归属和运行时授权，请参阅[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

</Step>
</Steps>

## 配置 MCP 服务器 {#configure-mcp-servers}

每个服务器支持以下核心选项：

| 选项 | 说明 |
| - | - |
| `transport` | 必需。可流式 HTTP 使用 `http`，旧版 SSE 使用 `sse`。 |
| `url` | 必需。远程 MCP 端点的 URL。 |
| `headers` | 要发送到服务器的静态请求头。 |
| `include_tools` / `includeTools` | 要公开的 MCP 工具原名。 |
| `exclude_tools` / `excludeTools` | 要隐藏的 MCP 工具原名。 |
| `default_tool_timeout` / `defaultToolTimeout` | 每次调用工具的超时。Python 以秒为单位，TypeScript 以毫秒为单位。 |
| `automatic_sse_fallback` / `automaticSSEFallback` | 使用 HTTP 时，允许客户端回退到 SSE。 |
| `reconnect` | 使用 SSE 时，配置重新连接的行为。 |

MCP 定义还接受以下选项：

| 选项 | 默认值 | 说明 |
| - | - | - |
| `prefix_tool_name_with_server_name` | `True` | 为每个工具添加 `{server}__` 前缀。 |
| `throw_on_load_error` | `True` | 工具加载失败时直接报错，不使用不完整的工具集启动。 |
| `jit_auth` | `False` | 仅用于 LangSmith 托管工具 URL。为 `True` 时，模型也会获得调用者尚未连接的提供商工具。第一次调用这类工具时，系统才请用户连接。为 `False` 时，运行开始前就会要求补齐所有缺失连接。需要 `managed-deepagents` 0.10.2 或更高版本。 |

## 部署 {#deployment}

`mda dev` 与 `mda deploy` 会在 `tools/` 下发现 MCP 声明，并将它纳入托管配置。该声明不会同步到 Context Hub。

## 何时使用 MCP 连接器 {#when-to-use-mcp-connectors}

| 概念 | 类型 | 如何提供给智能体 |
| - | - | - |
| **MCP 服务器** | 托管配置 | 在 `tools/` 下的 MCP 模块中声明，无需在智能体入口导入 |
| **[MCP 端点](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md)** | 部署 API | 将智能体作为工具提供给 MCP 客户端 |
| **[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)** | 应用代码 | 导入并传给智能体定义 |
| **[消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)** | 托管配置 | 接收外部消息以启动智能体运行，并送达响应 |

更多信息见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-mcp-connectors.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
