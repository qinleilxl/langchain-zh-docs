---
title: "Model Context Protocol (MCP)"
titleZh: "模型上下文协议（MCP）"
source: https://docs.langchain.com/oss/javascript/langchain/mcp/index
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 模型上下文协议（MCP）

> 使用 MCPAdapter 将 LangChain 智能体连接到 MCP 服务器。

[模型上下文协议（Model Context Protocol，MCP）](https://modelcontextprotocol.io) 是一项开放协议，规定了应用如何向语言模型提供工具和上下文。LangChain 智能体通过 [`MCPAdapter`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter) 调用 MCP 服务器定义的工具。适配器会发现服务器上的工具，并将它们转换为 LangChain 工具，可直接传给 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)。

> [!NOTE]
>
> 本指南要求 `@langchain/mcp-adapters` 2.0 或更高版本。如果使用 1.x，请参阅 [1.x 文档](https://docs.langchain.com/oss/javascript/langchain/mcp-v1)或[迁移指南](https://docs.langchain.com/oss/javascript/migrate/langchain-mcp-adapters.md)。

## 安装 {#install}

安装 `@langchain/mcp-adapters` 包及其对等依赖项：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install @langchain/mcp-adapters@^2.0.0 @langchain/core @langchain/langgraph
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add @langchain/mcp-adapters@^2.0.0 @langchain/core @langchain/langgraph
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add @langchain/mcp-adapters@^2.0.0 @langchain/core @langchain/langgraph
```

```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add @langchain/mcp-adapters@^2.0.0 @langchain/core @langchain/langgraph
```

如果需要导入 SDK 的类型或传输实现，也请添加 `@modelcontextprotocol/client`。

## 快速入门 {#quickstart}

将智能体连接到 [LangChain 文档 MCP 服务器](https://docs.langchain.com/use-these-docs.md)，即可搜索文档。此示例需要 `langchain`、`@langchain/anthropic` 和 Anthropic API 密钥。配置步骤见 [LangChain 快速入门](https://docs.langchain.com/oss/javascript/langchain/quickstart.md)。

智能体运行时请保持适配器开启，然后在 `finally` 中关闭：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

async function main() {
  const adapter = new MCPAdapter({
    servers: { docs: { url: "https://docs.langchain.com/mcp" } },
  });

  try {
    const tools = await adapter.listTools();
    const agent = createAgent({ model: "claude-sonnet-5", tools });
    const result = await agent.invoke({
      messages: [
        {
          role: "user",
          content: "How do I add short-term memory to a LangChain agent?",
        },
      ],
    });
    console.log(result.messages.at(-1)?.text);
  } finally {
    await adapter.close();
  }
}

await main();
```

> [card] [查看示例追踪](https://smith.langchain.com/public/dac3776d-6aa4-42b1-8563-e5ed0e8bbda6/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

> [accordion] LangChain 文档 MCP 服务器
>
> [LangChain 文档 MCP 服务器](https://docs.langchain.com/use-these-docs.md)提供一个公开的 HTTP 端点：`https://docs.langchain.com/mcp`。
>
> 将智能体连接到此端点，无需编写自定义工具即可搜索和阅读文档：
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { MCPAdapter } from "@langchain/mcp-adapters";
> import { createAgent } from "langchain";
>
> async function main() {
>   const adapter = new MCPAdapter({
>     servers: { docs: { url: "https://docs.langchain.com/mcp" } }, // [!code highlight]
>   });
>
>   try {
>     const tools = await adapter.listTools();
>     const agent = createAgent({ model: "claude-sonnet-5", tools });
>     return await agent.invoke({
>       messages: [
>         {
>           role: "user",
>           content: "How do I add short-term memory to a LangChain agent?",
>         },
>       ],
>     });
>   } finally {
>     await adapter.close();
>   }
> }
> ```
>
> > [card] [查看示例追踪](https://smith.langchain.com/public/53109a09-d0eb-41ad-9e3a-e767b5464117/r)
> >
> > 在 LangSmith 中查看此示例的公开运行记录。
>
> > [!NOTE]
> >
> > 文档 MCP 服务器是公开的，无需 API 密钥。如需配置 IDE 或 Claude Code、Cursor 等编程智能体，请参阅[以编程方式使用文档](https://docs.langchain.com/use-these-docs.md)。
>
> 该服务器提供以下工具：
>
> | 工具 | 说明 |
> | - | - |
> | `search_docs_by_lang_chain` | 搜索相关指南、操作说明和示例。 |
> | `query_docs_filesystem_docs_by_lang_chain` | 通过虚拟文件系统读取或搜索文档（可用 `rg`、`head`、`cat` 等命令）。 |
> | `submit_feedback` | 报告文档页面的问题。 |
>
> `MCPAdapter` 会为这些工具加上服务器名称作为前缀，例如 `docs_search_docs_by_lang_chain`。

## 传输方式 {#transports}

[`MCPAdapter`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter) 接受由名称映射到服务器配置的对象。它按各自的配置选择传输方式，因此同一个适配器可以同时连接本地 stdio 服务器和远程 HTTP 服务器：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";

const adapter = new MCPAdapter({
  servers: {
    // A local server launched as a subprocess over stdio.
    local: {
      command: "node",
      args: ["./weather-server.js"],
    },

    // A remote server reached over Streamable HTTP.
    remote: {
      url: "https://example.com/mcp",
    },

    // A legacy server with an explicit SSE endpoint.
    legacy: {
      url: "https://legacy.example.com/sse",
      transport: "sse",
      mode: "legacy",
    },
  },
});

try {
  const tools = await adapter.listTools();
  // Pass tools to createAgent({ tools, ... }).
} finally {
  await adapter.close();
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/f9dfd71b-21e3-4cf5-a34c-f5b9e32ee0d8/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

每个服务器配置可以使用以下任一传输方式：

* **stdio**：提供 `command` 和 `args`。适配器会启动子进程执行该命令，并通过标准输入和输出通信。
* **Streamable HTTP**：提供 `url`。这是按 URL 连接服务器的默认传输方式，因此无需显式设置 `transport: "http"`。
* **SSE**：提供 `url` 并设置 `transport: "sse"`。仅对提供 SSE 端点的旧版服务器使用此传输方式。

传输方式与协议协商相互独立。可选项 `mode` 决定客户端接受哪个世代的 MCP 协议。请参阅[协议世代](https://docs.langchain.com/oss/javascript/langchain/mcp/connections.md#protocol-eras)。

> [!NOTE]
>
> 对于新的远程服务器，请省略 `transport` 和 `mode`。适配器会使用 Streamable HTTP 并自动协商协议。只有在已知服务器有旧版兼容要求时，才指定这两个设置。

## 后续步骤 {#next-steps}

> [card] [工具](https://docs.langchain.com/oss/javascript/langchain/mcp/tools.md)
>
> 将 MCP 工具载入智能体，控制执行并处理输出。

> [card] [连接](https://docs.langchain.com/oss/javascript/langchain/mcp/connections.md)
>
> 了解连接生命周期、多服务器连接、协议世代和缓存。

> [card] [身份验证](https://docs.langchain.com/oss/javascript/langchain/mcp/auth.md)
>
> 使用 Bearer 令牌、OAuth 2.1 或按用户分别验证服务器身份。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/index.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
