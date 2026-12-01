---
title: "HttpAgentServerAdapterOptions"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions"
descriptionZh: "配置 HTTP 智能体服务器适配器的线程、请求和传输方式。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapterOptions"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L7"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# HttpAgentServerAdapterOptions

> `@langchain/react`

配置 HTTP 智能体服务器适配器的线程、请求和传输方式。

## 签名 {#signature}

```javascript
interface HttpAgentServerAdapterOptions
```

## 属性 {#properties}

### `apiUrl` {#member-apiUrl-0}

类型：`string`。

### `asyncCaller` {#member-asyncCaller-1}

类型：`AsyncCaller`。

控制 SSE 和命令 HTTP 请求的重试及并发。省略时直接使用原生 `fetch`，不会自动重试，与构造 `ProtocolSseTransportAdapter` 时不传此选项相同。

### `defaultHeaders` {#member-defaultHeaders-2}

类型：`Record<string, HeaderValue>`。

应用于每个请求的身份验证、租户和诊断请求头。

### `fetch` {#member-fetch-3}

类型：`(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>`。

可选的 `fetch` 替代实现，会转发给 SSE 传输。可用于身份验证代理、Next.js 路由处理函数或注入模拟实现的测试。同时提供 `webSocketFactory` 时，此项会被忽略。

### `onRequest` {#member-onRequest-4}

类型：`ProtocolRequestHook`。

按请求调用的 Hook，可在发送前最后修改请求头。

### `paths` {#member-paths-5}

类型：`ProtocolTransportPaths`。

覆盖协议默认的 `/threads/:threadId/...` 路径。

### `threadId` {#member-threadId-6}

类型：`string`。

适配器指向的线程。此项为可选；省略时先构造未绑定的适配器，由框架通过 `HttpAgentServerAdapter.setThreadId` 建立绑定（`client.threads.stream` 会这样做）。例如，延迟创建线程时，只有第一次 `submit()` 后才知道 ID。

### `webSocketFactory` {#member-webSocketFactory-7}

类型：`(url: string) => WebSocket`。

可选的 WebSocket 工厂函数。提供后适配器将切换到 WebSocket 模式，完全跳过 SSE。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
