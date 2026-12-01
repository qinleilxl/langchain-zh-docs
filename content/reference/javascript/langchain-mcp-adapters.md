---
title: "@langchain/mcp-adapters"
kind: "package"
source: "https://reference.langchain.com/javascript/langchain-mcp-adapters"
descriptionZh: "将模型上下文协议（MCP）服务器的工具和结果接入 LangChain 智能体与 LangGraph 工作流。"
status: "translated"
qualifiedName: "@langchain/mcp-adapters"
version: "2.0.3"
sourceDate: "2026-11-15"
codeSource: "https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/README.md"
licenseSource: "https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/LICENSE"
---

## 概览 {#section-description}

<span id="langchainjs-mcp-adapters"></span>

通过 `@langchain/mcp-adapters`，LangChain 智能体可以调用[模型上下文协议（MCP）](https://modelcontextprotocol.io)服务器提供的工具。适配器管理连接，并将 MCP 工具和运行结果转换为 LangChain 格式，可直接用于 `createAgent` 或自定义的 LangGraph 工作流。

- **连接工具**：从多个本地或远程服务器发现工具。
- **控制工具执行**：验证连接身份，使用钩子调整参数和结果，并接收进度更新。
- **控制模型接收的信息**：将文本和多模态结果作为模型输入，或把结果保存在产物中交给应用处理。
- **请求用户输入**：当支持相应功能的 MCP 服务器要求用户填写表单或访问 URL 时，暂停智能体并在收到用户回应后恢复运行。

有关概念、配置和进阶用法，参阅 [MCP 指南](https://docs.langchain.com/oss/javascript/langchain/mcp)。此包也在 [npm](https://www.npmjs.com/package/@langchain/mcp-adapters) 发布。

## 安装 {#install}

要求 Node.js 20.10 或更高版本。安装适配器及其 LangChain 对等依赖：

```bash
npm install @langchain/mcp-adapters @langchain/core @langchain/langgraph
```

适配器自带 MCP SDK 客户端。只有在应用直接导入 MCP SDK 时，才需要单独安装 SDK。此版本的 [`package.json`](https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/package.json) 声明的对等依赖是 `@langchain/core ^1.2.6` 和 `@langchain/langgraph ^1.4.18`。官方入口的说明仍写作 `@langchain/langgraph ^1.4.13`，请以所安装版本声明的依赖为准。

## 快速入门：为智能体接入 MCP 工具 {#quickstart-give-an-agent-mcp-tools}

下例将智能体连接到公开的 [LangChain 文档 MCP 服务器](https://docs.langchain.com/use-these-docs)，使它能检索文档。该端点无需自行运行服务器或配置身份验证。

安装示例使用的 LangChain 和模型集成：

```bash
npm install langchain @langchain/openai
```

在环境中设置 `OPENAI_API_KEY`，然后运行：

```ts
import { createAgent } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { MCPAdapter } from "@langchain/mcp-adapters";

const adapter = new MCPAdapter({
  servers: {
    docs: { url: "https://docs.langchain.com/mcp" },
  },
});

try {
  const tools = await adapter.listTools();
  const agent = createAgent({
    model: new ChatOpenAI({ model: "gpt-4.1-mini" }),
    tools,
  });

  const result = await agent.invoke({
    messages: [
      {
        role: "user",
        content: "How do I add short-term memory to a LangChain agent?",
      },
    ],
  });
  console.log(result.messages.at(-1)?.content);
} finally {
  await adapter.close();
}
```

智能体使用工具期间，应保持适配器开启。用完后调用 `close()`。连接按需建立。`listTools()` 返回可执行的 LangChain 工具。除了交给模型，还可以直接调用工具，或在自定义的 LangGraph 工作流中使用它们。

## 请求用户输入的工具 {#tools-that-request-user-input}

某些 MCP 工具会要求用户先填写表单或访问 URL。对于支持这一功能的 MCP 服务器，适配器会通过 LangGraph 中断暂停智能体，让应用收集用户回应后恢复此次运行。

为这类工作流配置检查点保存器。不请求用户输入的工具可以在未配置检查点保存器的情况下运行。处理请求和恢复运行的做法，见 [MCP 工具指南](https://docs.langchain.com/oss/javascript/langchain/mcp/tools)。

## 文档与示例 {#documentation-and-examples}

| 要完成的任务 | 参阅 |
| --- | --- |
| 连接本地或远程服务器、管理连接或选择工具 | [连接](https://docs.langchain.com/oss/javascript/langchain/mcp/connections) |
| 使用令牌或 OAuth 验证身份 | [身份验证](https://docs.langchain.com/oss/javascript/langchain/mcp/auth) |
| 定制工具调用、处理结果或收集用户输入 | [工具](https://docs.langchain.com/oss/javascript/langchain/mcp/tools) |
| 修改工具参数和结果 | [钩子示例](https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/examples/hooks.ts) |
| 使用多模态内容和产物 | [内容示例](https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/examples/content.ts) |
| 接收服务器消息和工具进度 | [通知示例](https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/examples/notifications.ts) |
| 无需模型凭据，在本地运行示例 | [示例配置与操作步骤](https://github.com/langchain-ai/langchainjs/tree/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/examples) |

如果已经自行管理 MCP SDK 客户端，可以用 `loadMcpTools()` 转换工具，无需把连接交给 `MCPAdapter` 管理。

## 从 1.x 版本升级 {#upgrading-from-1x}

新代码请使用 `MCPAdapter`、`{ servers: { ... } }` 和 `listTools()`。`MultiServerMCPClient`、`mcpServers` 和 `getTools()` 仍作为已弃用的兼容接口保留。

2.x 版本还更改了默认工具名称、配置、连接行为和工具结果。升级前请阅读[迁移指南](https://docs.langchain.com/oss/javascript/migrate/langchain-mcp-adapters)，并检查是否有引用工具名称的审批规则需要调整。

## 致谢 {#acknowledgements}

感谢 [@vrknetha](https://github.com/vrknetha) 和 [@knacklabs](https://www.knacklabs.ai) 提供最初的实现。

## 参与贡献 {#contributing}

欢迎贡献代码或文档，具体流程见[贡献指南](https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/CONTRIBUTING.md)。

## 许可 {#license}

本包使用 [MIT 许可](https://github.com/langchain-ai/langchainjs/blob/609cc465dfa82d995be3200291ebb922a10944ea/libs/langchain-mcp-adapters/LICENSE)。

> 以下目录保留官方 API 名称。已收录的中文条目会打开站内页面，其余条目会打开官方英文参考。

## 类 {#section-classes}

- [`MCPAdapter`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter)
- [`MCPClientError`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPClientError)
- [`ToolException`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ToolException)
- [`MultiServerMCPClient`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MultiServerMCPClient)

## 函数 {#section-functions}

- [`createMCPElicitationResume()`](https://reference.langchain.com/javascript/langchain-mcp-adapters/createMCPElicitationResume)
- [`loadMcpTools()`](https://reference.langchain.com/javascript/langchain-mcp-adapters/loadMcpTools)

## 接口 {#section-interfaces}

- [`MCPElicitationContext`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPElicitationContext)

## 类型别名 {#section-types}

- [`ClientConfig`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ClientConfig)
- [`Connection`](https://reference.langchain.com/javascript/langchain-mcp-adapters/Connection)
- [`ConnectionErrorHandler`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ConnectionErrorHandler)
- [`HTTPConnection`](https://reference.langchain.com/javascript/langchain-mcp-adapters/HTTPConnection)
- [`LoadMcpToolsOptions`](https://reference.langchain.com/javascript/langchain-mcp-adapters/LoadMcpToolsOptions)
- [`MCPAdapterConfig`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapterConfig)
- [`MCPElicitationHandler`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPElicitationHandler)
- [`MCPElicitationInterrupt`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPElicitationInterrupt)
- [`MCPElicitationResponses`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPElicitationResponses)
- [`MCPElicitationResume`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPElicitationResume)
- [`MCPResource`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPResource)
- [`MCPResourceContent`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPResourceContent)
- [`MCPResourceTemplate`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPResourceTemplate)
- [`OutputHandling`](https://reference.langchain.com/javascript/langchain-mcp-adapters/OutputHandling)
- [`ResolvedConnection`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ResolvedConnection)
- [`ResolvedMCPAdapterConfig`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ResolvedMCPAdapterConfig)
- [`SSEConnection`](https://reference.langchain.com/javascript/langchain-mcp-adapters/SSEConnection)
- [`StdioConnection`](https://reference.langchain.com/javascript/langchain-mcp-adapters/StdioConnection)
- [`StreamableHTTPConnection`](https://reference.langchain.com/javascript/langchain-mcp-adapters/StreamableHTTPConnection)
- [`ToolDiscoveryOptions`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ToolDiscoveryOptions)
- [`ToolHooks`](https://reference.langchain.com/javascript/langchain-mcp-adapters/ToolHooks)
