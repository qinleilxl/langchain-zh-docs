---
title: HttpAgentServerAdapterOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapterOptions
descriptionZh: HTTP 适配器的构造选项，包括请求、自定义路径和 WebSocket 配置。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapterOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L39
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# HttpAgentServerAdapterOptions

> `@langchain/vue` 接口

HTTP 适配器的构造选项，包括请求、自定义路径和 WebSocket 配置。

## 签名 {#signature}

```javascript
interface HttpAgentServerAdapterOptions
```

## 属性 {#properties}

### `apiUrl` {#member-apiUrl-0}

`apiUrl: string`

Agent Server API 的基础 URL。

### `asyncCaller` {#member-asyncCaller-1}

`asyncCaller?: AsyncCaller`

用于 SSE 和命令 HTTP 请求的重试与并发配置。省略时直接使用原始 `fetch`，不会自动重试，与不设置此项就构造 `ProtocolSseTransportAdapter` 相同。

### `defaultHeaders` {#member-defaultHeaders-2}

`defaultHeaders?: Record<string, HeaderValue>`

每个请求都会带上的身份验证、租户或诊断请求头。

### `fetch` {#member-fetch-3}

`fetch?: typeof fetch`

可选的 `fetch` 实现，转发给 SSE 传输。适合认证代理、Next.js 路由处理器，或注入模拟实现进行测试。同时传入 `webSocketFactory` 时，将忽略此选项。

### `onRequest` {#member-onRequest-4}

`onRequest?: ProtocolRequestHook`

逐请求执行的钩子，可在发出请求前最后修改请求头。

### `paths` {#member-paths-5}

`paths?: ProtocolTransportPaths`

覆盖默认的 `/threads/:threadId/...` 协议路径。

### `threadId` {#member-threadId-6}

`threadId?: string`

此适配器使用的线程。可省略以构造未绑定的适配器，再让框架通过 `HttpAgentServerAdapter.setThreadId` 绑定；`client.threads.stream` 会进行这一步。例如惰性创建线程时，到第一次 `submit()` 后才会知道线程 ID。

### `webSocketFactory` {#member-webSocketFactory-7}

`webSocketFactory?: (url: string) => WebSocket`

可选的 WebSocket 工厂。传入后会切换到 WebSocket 模式，完全绕过 SSE。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L39)。
