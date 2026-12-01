---
title: "Model Context Protocol (MCP)"
titleZh: "模型上下文协议（MCP）"
source: https://docs.langchain.com/oss/python/langchain/mcp
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 模型上下文协议（MCP）

> 用 MCPAdapter 将 LangChain 智能体连接到 MCP 服务器。

[模型上下文协议（Model Context Protocol，MCP）](https://modelcontextprotocol.io)是一种开放协议，对应用如何向语言模型提供工具和上下文作出统一规定。LangChain 智能体通过 [`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 调用 MCP 服务器定义的工具。它会发现服务器提供的工具，并将其适配成可以直接传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 的 LangChain 工具。

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 基于 [FastMCP](https://gofastmcp.com) 构建，后者负责推断传输方式、协商协议、管理连接以及验证身份。本节介绍 LangChain 这一层的用法，底层连接细节可查阅所链接的 FastMCP 客户端文档。

> [!NOTE]
>
> `langchain.mcp` 命名空间要求 `langchain[mcp]>=1.4.0`，目前处于 Beta 阶段。从该命名空间导入时，每个进程会触发一次 `LangChainBetaWarning`。API 可能变化。
>
> 如果在 v1.4.0 之前用过 MCP，请参阅[从 `langchain-mcp-adapters` 迁移](https://docs.langchain.com/oss/python/migrate/langchain-mcp-adapters)。

## 安装 {#install}

安装带有 `mcp` 可选依赖的 LangChain，它会一并安装 FastMCP：

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install "langchain[mcp]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[mcp]"
```

## 快速入门 {#quickstart}

打开 [`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter)，用 `list_tools()` 发现服务器上的工具，并在其上下文中构建智能体。工具保留对客户端的引用，因此退出上下文后，智能体仍可使用这些工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter


async def main():
    async with MCPAdapter("https://example.com/mcp") as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-sonnet-5", tools)
        return await agent.ainvoke({"messages": [{"role": "user", "content": "..."}]})
```

> [查看示例追踪记录](https://smith.langchain.com/public/a94096e8-5b52-4550-89f4-d4c40cff2834/r)
>
> 打开这个示例在 LangSmith 上的公开运行记录。

> **LangChain 文档 MCP 服务器**
>
> [LangChain 文档 MCP 服务器](https://docs.langchain.com/use-these-docs.md)提供公开的 HTTP 端点 `https://docs.langchain.com/mcp`。
>
> 将智能体连到此端点后，无需自行编写工具，即可搜索和阅读文档：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     async with MCPAdapter("https://docs.langchain.com/mcp") as adapter:  # [!code highlight]
>         tools = await adapter.list_tools()
>         agent = create_agent("claude-sonnet-5", tools)
>         return await agent.ainvoke(
>             {
>                 "messages": [
>                     {
>                         "role": "user",
>                         "content": "How do I add short-term memory to a LangChain agent?",
>                     }
>                 ]
>             }
>         )
> ```
>
> > [!NOTE]
> >
> > 文档 MCP 服务器是公开的，不需要 API 密钥。如需配置 IDE 或编程助手（Claude Code、Cursor 等），请参阅[通过程序使用文档](https://docs.langchain.com/use-these-docs.md)。
>
> 服务器提供以下工具：
>
> | 工具 | 说明 |
> | - | - |
> | `search_docs_by_lang_chain` | 搜索相关指南、操作说明及示例。 |
> | `query_docs_filesystem_docs_by_lang_chain` | 通过虚拟文件系统阅读或搜索文档，支持 `rg`、`head`、`cat` 等命令。 |
> | `submit_feedback` | 报告文档页面的问题。 |

## 传输方式 {#transports}

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 根据传入的目标推断传输方式。在进程内服务器、通过 stdio 运行的本地脚本和远程 URL 之间切换时，只需换掉目标：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from pathlib import Path

from langchain.mcp import MCPAdapter

# An in-process FastMCP server: no subprocess, no socket. Ideal for tests.
in_memory = MCPAdapter(server)  # a FastMCP instance

# A script path is launched over stdio, one subprocess per adapter.
stdio = MCPAdapter(Path("weather_server.py"))

# A string must be an http(s) URL, reached over streamable HTTP.
http = MCPAdapter("https://example.com/mcp")
```

目标可以是以下任一种：

* **`http` 或 `https` URL**（`str`）：使用 Streamable HTTP 连接。
* **脚本路径**（`Path`）：作为子进程启动，通过 stdio 通信。
* **传输对象**（`StreamableTransport`）：预配置的传输对象。参见[客户端传输方式](https://gofastmcp.com/clients/transports)。
* **进程内 `FastMCP` 服务器**：在内存中建立连接，不需要子进程或套接字。
* **`MCPConfig` 字典**（`{"mcpServers": {...}}`）：通过一个适配器连接多个服务器。参见[连接](https://docs.langchain.com/oss/python/langchain/mcp/connections.md#multiple-servers)。
* **预先构建的 `fastmcp.Client`**：可全面控制传输、[缓存](https://gofastmcp.com/clients/client#response-caching)和[协议协商](https://gofastmcp.com/clients/client#protocol-negotiation)。

> [!WARNING]
>
> `str` 类型的目标必须是 `http` 或 `https` URL。FastMCP 先把字符串当作文件系统路径检查，再判断是否为 URL。若字符串指向现有的 `.py` 或 `.js` 文件，FastMCP 会把该文件作为子进程启动。由于从配置或模型获取的目标通常是字符串，[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 会拒绝不符合 URL 格式的字符串。

## 下一步 {#next-steps}

> [MCP 工具](https://docs.langchain.com/oss/python/langchain/mcp/tools.md)
>
> 将 MCP 工具加载到智能体，控制工具执行，并处理工具输出。

> [MCP 连接](https://docs.langchain.com/oss/python/langchain/mcp/connections.md)
>
> 了解连接生命周期、多个服务器、协议代际及缓存。

> [MCP 身份验证](https://docs.langchain.com/oss/python/langchain/mcp/auth.md)
>
> 了解 Bearer 令牌、OAuth 2.1 和按用户验证服务器访问身份。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/index.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
