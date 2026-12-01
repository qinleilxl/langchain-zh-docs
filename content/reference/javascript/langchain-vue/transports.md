---
title: "传输方式"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/transports"
descriptionZh: "在 SSE、WebSocket、HTTP 后端与完全自定义适配器之间选择合适的传输方案。"
status: "translated"
qualifiedName: "@langchain/vue/transports"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 传输方式

> `@langchain/vue`

`useStream` 支持三种传输方式：默认的 SSE、WebSocket 和自定义适配器。配置选项使用可辨识联合类型；`transport` 决定组合式函数采用哪个分支。

它可以直接连接 LangGraph Platform，也能连接任何实现 Agent Streaming Protocol 的服务。首先需要区分：你究竟需要**自定义浏览器传输**，还是只需要**自定义后端**？

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)的 [`react-custom-transport`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/react-custom-transport) 应用用本地 Hono 服务器提供 LangGraph 协议事件，并在读取聊天流时读取自定义投影。

该示例展示了推荐的自定义后端做法：

- 客户端使用内置的 [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter)。
- 后端实现该适配器所需的协议端点。
- 服务端将自定义 A2A 事件归一化为协议约定的 `custom:<name>`，客户端用 `useExtension` 读取。

这样既能接入自己的服务器，也无须为每个应用分发自定义 [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter)。

## 选择传输方式 {#choosing-a-transport}

优先选择满足需求的最简单方式：

- **`"sse"` 加上自定义 `fetch`**：仍连接与 LangGraph 兼容的服务器，只需修改请求头、身份验证或请求内容。
- **[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter)**：使用自己的 HTTP 服务器，但可以提供 `POST /threads/:threadId/commands` 和 `POST /threads/:threadId/stream` 所要求的接口行为。
- **自定义 [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter)**：完全不用上述 HTTP 或 SSE 结构。例如 WebTransport、`postMessage`、内存测试替身、多路复用套接字或应用自有事件总线。

大多数用于生产的自定义后端应从 `HttpAgentServerAdapter` 开始。

## 内置 SSE（默认） {#built-in-sse-default}

```tsx
import { useStream } from "@langchain/vue";

const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  // transport defaults to "sse"
});
```

## 内置 WebSocket {#built-in-websocket}

```tsx
const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  transport: "websocket",
});
```

若需要调整 `WebSocket` 实例（例如附加子协议），可以传入自定义工厂函数：

```tsx
const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  transport: "websocket",
  webSocketFactory: (url) => new WebSocket(url, ["custom-protocol"]),
});
```

## 基于请求头的身份验证 {#header-based-auth}

浏览器不允许普通的 `WebSocket` 连接附带任意自定义请求头。如果身份验证必须使用请求头，请选择 `"sse"` 并传入自定义 `fetch`：

```tsx
const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  transport: "sse",
  fetch: async (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set("x-api-key", "my-key");
    return fetch(input, { ...init, headers });
  },
});
```

## 自定义 HTTP 后端 {#custom-http-backend}

若需让自定义 HTTP 或 SSE 后端支持相同的流式传输语义，请使用 [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter)。服务器负责实现 Agent Streaming Protocol 的端点，浏览器端仍用内置适配器。

将适配器直接交给 `useStream`。请在 `<script setup>` 或其他稳定的模块、组件作用域中只创建一次，以免响应式更新关闭原有流并重新打开连接：

```vue
<script setup lang="ts">
import { HttpAgentServerAdapter, useStream } from "@langchain/vue";

const threadId = "local";
const transport = new HttpAgentServerAdapter({
  apiUrl: window.location.origin,
  threadId,
  paths: {
    commands: `/api/threads/${threadId}/commands`,
    stream: `/api/threads/${threadId}/stream`,
  },
  defaultHeaders: { Authorization: `Bearer ${token}` },
});

const stream = useStream({ transport });
</script>
```

也可以通过 [`provideStream`](https://reference.langchain.com/javascript/langchain-vue/provideStream) 共享：

```vue
<script setup lang="ts">
import { HttpAgentServerAdapter, provideStream } from "@langchain/vue";

const threadId = "local";
const transport = new HttpAgentServerAdapter({
  apiUrl: window.location.origin,
  threadId,
  paths: {
    commands: `/api/threads/${threadId}/commands`,
    stream: `/api/threads/${threadId}/stream`,
  },
});

provideStream<GraphType>({ transport });
</script>

<template>
  <Chat />
</template>
```

在自定义适配器分支，`assistantId` 可省略，默认为 `"_"`。仅用于 Agent Server 的选项（`apiUrl`、`apiKey`、`fetch`、`webSocketFactory`）会在编译时被拒绝。适配器应保持为同一个对象；在频繁触发的侦听器或计算属性中重新创建它，会关闭旧流并打开新流。

### 服务器架构 {#server-architecture}

服务器通过两个协议端点为适配器提供支持：

```ts
app.post("/api/threads/:threadId/commands", handleCommands);
app.post("/api/threads/:threadId/stream", handleStream);
```

`POST /commands` 接收协议的 `Command` 对象，并返回 `CommandResponse` 或 `ErrorResponse`。`POST /stream` 接收 `SubscribeParams`，返回按条件筛选的 SSE 流。

```ts
async function handleCommands(ctx) {
  const threadId = ctx.req.param("threadId") ?? "local";
  const command = (await ctx.req.json()) as Command;
  return ctx.json(await session(threadId).handleCommand(command));
}

async function handleStream(ctx) {
  const threadId = ctx.req.param("threadId") ?? "local";
  const params = (await ctx.req.json()) as SubscribeParams;
  return new Response(session(threadId).stream(params), {
    headers: { "cache-control": "no-cache", "content-type": "text/event-stream" },
  });
}
```

### 命令 {#commands}

在 SSE 或 HTTP 传输中，命令采用普通的 JSON 请求和响应。以下是一个最简 `run.start` 处理函数：

```ts
async function handleCommand(command: Command): Promise<CommandResponse | ErrorResponse> {
  if (command.method !== "run.start") {
    return {
      type: "error",
      id: command.id,
      error: "unknown_command",
      message: `Unsupported command: ${command.method}`,
    };
  }
  void startRun((command.params as { input?: unknown }).input);
  return { type: "success", id: command.id, result: { run_id: crypto.randomUUID() } };
}
```

功能更完整的后端还会在此处理中断恢复命令、状态命令、取消、身份验证检查和应用特定的校验。

### 流式传输、重放与筛选 {#streaming-replay-and-filtering}

每次调用 `/stream` 都会建立独立的 SSE 连接。请求体为 `SubscribeParams`：

```ts
type SubscribeParams = {
  channels: Array<
    | "values"
    | "messages"
    | "updates"
    | "checkpoints"
    | "tasks"
    | "tools"
    | "custom"
    | "lifecycle"
    | "input.requested"
    | `custom:${string}`
  >;
  namespaces?: Array<string[]>;
  depth?: number;
  since?: number;
};
```

新流打开时，重放缓冲区中序列号晚于 `since`、并且匹配所请求的通道、命名空间与深度的事件。这样即使运行已开始，稍后挂载的选择器也能订阅，无需重启图。

服务器必须使用客户端请求的筛选规则：

- `channels` 选择事件类别：`messages`、`values`、`tools`、`lifecycle`、`tasks`、`custom`，或 `custom:a2a` 等具名自定义通道。
- `namespaces` 是命名空间前缀的列表。`[]` 代表根图；子级数组指定子图或嵌套智能体。
- `depth` 限制匹配的命名空间前缀之下，还会交付多深的事件。
- `since` 只重放客户端最后观察到的序列号之后的事件。

### 自定义事件的归一化 {#custom-event-normalization}

Agent Streaming Protocol 将 `method: "custom"` 保留给扩展。请在服务器端将协议之外的事件方法归一化为自定义事件封装：

```ts
function normalizeEvent(event: ProtocolEvent): ProtocolEvent {
  if (PROTOCOL_METHODS.has(event.method)) return event;
  return {
    ...event,
    method: "custom",
    params: {
      ...event.params,
      data: { name: event.method, payload: event.params.data },
    },
  } as ProtocolEvent;
}
```

归一化后，`useExtension(stream, "a2a")` 会订阅 `custom:a2a`，并收到 `params.data.payload`：

```tsx
const stream = useStreamContext<GraphType>();
const a2a = useExtension<A2AStreamEvent>(stream, "a2a");
```

### SSE 编码 {#sse-encoding}

`HttpAgentServerAdapter` 接收 SSE 帧。帧的 `data:` 字段必须包含 JSON 格式的 Agent Protocol 消息；把 `event_id` 或 `seq` 同步写入 SSE 的 `id:` 字段：

```ts
function encodeSse(event: ProtocolEvent) {
  const eventId = (event as { event_id?: string }).event_id;
  const id = eventId ?? (typeof event.seq === "number" ? `${event.seq}` : "");
  const idLine = id ? `id: ${id}\n` : "";
  return new TextEncoder().encode(`${idLine}event: message\ndata: ${JSON.stringify(event)}\n\n`);
}
```

在 `data:` 中保留完整的事件对象。不要把协议字段拆到 SSE 的 `event:` 和 JSON 载荷里，除非你也提供了一个可以反向转换的自定义浏览器适配器。

## 自定义浏览器适配器 {#custom-browser-adapter}

只有内置的 HTTP 或 SSE 适配器无法表达所需传输时，才需要自行实现 [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter)。例如内存测试、浏览器原生传输、在一条套接字连接上复用多个逻辑线程，或使用不符合 HTTP/SSE 结构的应用总线。

```ts
interface AgentServerAdapter {
  readonly threadId: string;
  open(): Promise<void>;
  close(): Promise<void>;
  send(command: Command): Promise<CommandResponse | ErrorResponse | void>;
  events(): AsyncIterable<Message>;
  openEventStream?(params: SubscribeParams): EventStreamHandle;
  getState?<S = unknown>(): Promise<{
    values: S;
    checkpoint?: { checkpoint_id?: string } | null;
  } | null>;
  getHistory?<S = unknown>(options?: {
    limit?: number;
  }): Promise<Array<{ values: S; checkpoint?: { checkpoint_id?: string } | null }>>;
}
```

如果后端可以提供命令和流端点，应优先使用 `HttpAgentServerAdapter` 并在服务器端处理协议。

完全自定义适配器的典型用途：

- 通过应用自有消息总线传送事件，如 Kafka、NATS 或 Pub/Sub。
- 在同一个物理连接上复用多个逻辑线程。
- 在测试或 Storybook 示例中使用内存传输。

## 摇树优化（tree shaking） {#tree-shaking}

传入自定义适配器时**不会**构造 LangGraph Platform 客户端，因此只使用自定义适配器的构建可以移除整套内置 SSE 或 WebSocket 传输代码。如果要将 `@langchain/vue` 嵌入体积敏感的扩展程序或小组件，这一点尤为有用。

## 常见问题 {#common-pitfalls}

- **后端能发出协议 SSE，却在浏览器里自行解析。** 优先在服务器端归一化，客户端继续使用 `HttpAgentServerAdapter`。
- **未实现重放。** 选择器订阅可能在运行开始后才打开。请缓冲事件并遵守 `since`，让后加入的订阅方补齐历史。
- **忽略命名空间筛选。** 子智能体和子图选择器依赖服务器正确应用 `namespaces` 和 `depth`。
- **用 `custom` 代替 `custom:<name>`。** 前者会收到所有自定义事件；`useExtension(stream, "a2a")` 订阅的是 `custom:a2a`。
- **在响应式更新时重新创建适配器。** 在稳定的初始化代码中只执行一次 `new HttpAgentServerAdapter(...)`，再把这个实例传给 `useStream` 或 `provideStream`。

## API 参考 {#api-reference}

### 类 {#classes}

- [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter)：实现完整 Agent Server 协议的 HTTP 适配器，可为 useStream 提供 SSE 或 WebSocket 传输。

### 接口 {#interfaces}

- [`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapterOptions)
- [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter)：TransportAdapter 在 v1 中公开使用的新名称；涵盖完整 Agent Server 协议，并可选择提供高层功能。
