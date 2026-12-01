---
title: "Connections"
titleZh: "MCP 连接"
source: https://docs.langchain.com/oss/javascript/langchain/mcp/connections
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# MCP 连接

> 了解 LangChain 中 MCP 的连接生命周期、多服务器连接、部署扩展、协议世代与缓存。

[`MCPAdapter`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter) 会发现 MCP 工具并保持连接，让智能体可以在多次调用中复用这些连接。通过 `listTools()` 或 `listToolsets()` 发现工具；应用不再使用工具时，关闭适配器。

根据场景选择适配器保持开启的时长：

| 场景 | 做法 | 参阅 |
| - | - | - |
| 脚本或单次智能体调用 | 创建适配器并运行智能体，最后在 `finally` 中关闭 | [连接生命周期](#connection-lifecycle) |
| 长期运行的工作进程 | 复用同一个适配器，在进程关闭时关闭适配器 | [扩展部署](#scale-a-deployment) |

有关各服务器的连接选项，请参阅[传输方式](https://docs.langchain.com/oss/javascript/langchain/mcp.md#transports)。

## 连接生命周期 {#connection-lifecycle}

创建适配器只会验证配置，不会建立连接。`listTools()`、`listToolsets()`、`getClient()` 和资源相关方法会在发现阶段连接服务器。智能体使用这些工具期间，请保持适配器开启。

将 MCP 服务器的 HTTP URL 传给 `runAgent`，即可发现工具、运行智能体并释放连接：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

async function runAgent(serverUrl: string) {
  const adapter = new MCPAdapter({
    servers: { weather: { url: serverUrl } },
  });

  try {
    const tools = await adapter.listTools();
    const agent = createAgent({
      model: "claude-sonnet-5",
      tools,
    });
    const result = await agent.invoke({
      messages: [{ role: "user", content: "What is the weather in Oslo?" }],
    });
    console.log(result.messages.at(-1)?.text);
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/2ec0a05d-a8c6-429f-a716-7f8a9711da39/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

`close()` 会中止适配器正在进行的操作、关闭连接并清空缓存。你可以再次调用 `listTools()` 建立新连接，但请使用这次返回的工具。此前返回的工具仍持有已关闭的客户端。

## 多个服务器 {#multiple-servers}

`servers` 中每个命名条目各有自己的连接、身份验证配置和[协议模式](#protocol-eras)。一个适配器可同时连接 HTTP 和 stdio 服务器。

要通过两种传输方式发现工具，请将日历服务器的 HTTP URL 和文件服务器的脚本路径传给 `listServerTools`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";

async function listServerTools(calendarUrl: string, filesServerPath: string) {
  const adapter = new MCPAdapter({
    servers: {
      calendar: { url: calendarUrl },
      files: { command: "node", args: [filesServerPath] },
    },
  });

  try {
    const toolsets = await adapter.listToolsets();
    console.log(toolsets.calendar.map((tool) => tool.name));

    const fileTools = await adapter.listTools("files");
    console.log(fileTools.map((tool) => tool.name));
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/f2bcc0d1-3bb6-4e73-a7b9-1871bce5c026/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

`listToolsets()` 按服务器名称对工具分组。`listTools()` 返回单个数组，可以传入一个服务器名称或名称数组来筛选返回的工具。筛选只影响结果，发现过程仍会访问所有已配置的服务器。即使未选择的服务器出错，本次调用也可能失败。

适配器默认在工具名称前加上服务器名称，例如 `calendar_search` 和 `files_search`。如需保留原始名称，请设置 `prefixToolNameWithServerName: false`。如果所选工具中存在同名项，`listTools()` 会抛出异常。

OpenAI 和 Anthropic 的工具名称只允许字母、数字、`_` 和 `-`（`^[a-zA-Z0-9_-]+$`），长度上限分别为 64 和 128 个字符。适配器不会自动改写不符合要求的带前缀名称，因此请使用简短且不含句点或空格的服务器名称。

在顶层设置 `defaultToolTimeout`（毫秒）可对所有服务器的工具生效。它优先于各服务器自己的 `defaultToolTimeout`。

## 扩展部署 {#scale-a-deployment}

在模块作用域内、图工厂函数之外创建适配器。每次调用工厂函数，都可以发现当前的工具目录，再用共享连接构建智能体：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

const servers = {
  weather: { url: "https://example.com/mcp" },
};
const adapter = new MCPAdapter({ servers });

export async function makeGraph() {
  const tools = await adapter.listTools([], { cacheMode: "refresh" });
  return createAgent({
    model: "claude-sonnet-5",
    tools,
  });
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/283db6d7-054c-44f5-8a64-03892137528d/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

在多次运行之间保持适配器开启。应用关闭时，请等待正在进行的运行结束，再关闭适配器。若不同运行需要使用不同用户的凭据，请参阅[按用户进行身份验证](https://docs.langchain.com/oss/javascript/langchain/mcp/auth.md#per-user-authentication)。

连接失败时，发现过程默认会抛出异常。设置 `onConnectionError: "ignore"`，或传入一个正常返回的回调，即可继续处理其余服务器。非身份验证错误会让后续发现继续跳过该连接，即使使用 `cacheMode: "refresh"` 也是如此。要清除跳过标记，请先关闭适配器再进行发现。身份验证失败则会在下次发现时重试。

stdio 服务器支持 `restart` 设置；HTTP 和 SSE 服务器在配置为 `mode: "legacy"` 时支持 `reconnect` 设置。重启后，请再次调用 `listTools()` 并使用这次返回的工具。重启前返回的工具仍持有已关闭的连接。

新版 MCP 服务器不保留会话，因此其副本可以部署在任意负载均衡器后面。保留会话的旧版服务器仍需要会话粘性，将同一会话路由到同一个副本。新版服务器运行多个副本时，必须在副本之间共享同一个 `requestState` 签名密钥；否则，补充输入的答复若到达另一个副本，就会被拒绝。请参阅 MCP TypeScript SDK 文档中的[使用编解码器保护 `requestState`](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/servers/input-required.md#protect-requeststate-with-the-codec)。

## 缓存 {#caching}

MCP SDK 为工具列表提供内存缓存。只要服务器提供的 `ttlMs` 提示仍然有效，重复发现就无需发起网络请求。没有正数形式的 `ttlMs` 时，发现会重新拉取列表。

使用 `cacheMode` 控制 `listTools()` 和 `listToolsets()` 如何读取响应缓存：

* **`"use"`**（默认）：有有效的工具列表缓存时使用缓存，否则拉取并存入缓存。
* **`"refresh"`**：拉取最新工具列表并更新缓存。
* **`"bypass"`**：拉取最新工具列表，既不读取也不更新缓存。

要重新获取所有已配置服务器的工具，请传入空的服务器选择数组和发现选项：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const tools = await adapter.listTools([], { cacheMode: "refresh" });
```

如果服务器描述未变，适配器还会复用已转换的 LangChain 工具封装。重新发现返回当前工具，但不会更新现有智能体的工具列表。请用返回的工具构建下一个智能体。

## 协议世代 {#protocol-eras}

适配器会为每台服务器单独协商 MCP 协议。默认的 `mode: "auto"` 让同一个适配器同时支持新版和旧版服务器。

旧版协议用 `initialize` 发起握手，新版协议使用 `server/discover` 发现服务器能力。如果需要强制使用特定世代的协议，请覆盖 `mode`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";

async function listToolsAcrossEras(modernUrl: string, legacyUrl: string) {
  const adapter = new MCPAdapter({
    servers: {
      current: { url: modernUrl, mode: "modern" },
      legacy: { url: legacyUrl, mode: "legacy" },
    },
  });

  try {
    const tools = await adapter.listTools();
    console.log(tools.map((tool) => tool.name));
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/8f10d935-eb3b-4b32-a323-4c27859e63e8/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

每台服务器的 `mode` 独立控制自己的协商过程：

* **`"auto"`**（默认）：尝试当前协议；若服务器仅支持旧版，则回退。
* **`"modern"`**：要求协议版本为 `2026-07-28`。不符合时直接失败，不回退到旧版 MCP。
* **`"legacy"`**：跳过对新版协议的探测，直接使用旧版客户端接口。

在 `"auto"` 模式下，如果按 URL 连接的服务器对 Streamable HTTP 请求返回 404 或 405，适配器会改用 SSE 重试。它先使用同一 URL，之后再尝试将末尾的 `/mcp` 替换为 `/sse`。在 `"legacy"` 模式下，所有 4xx 响应都会触发回退，除非设置 `automaticSSEFallback: false`。

`setLoggingLevel()` 仅适用于旧版。当已连接的服务器协商使用新版协议时，调用此方法会抛出异常。请改为在每台新版服务器的配置中设置 `logLevel`。

## 另请参阅 {#see-also}

* [身份验证](https://docs.langchain.com/oss/javascript/langchain/mcp/auth.md)：Bearer 令牌、OAuth 和按用户提供凭据。

* [人工介入](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)：暂停和恢复工具调用。

* [MCP 规范](https://modelcontextprotocol.io/specification/latest)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/connections.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
