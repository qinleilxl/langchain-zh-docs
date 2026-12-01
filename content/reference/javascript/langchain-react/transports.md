---
title: "传输方式"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-react/transports"
descriptionZh: "选择 SSE、WebSocket 或自定义适配器，连接 Agent Server 或实现自定义后端。"
status: "translated"
qualifiedName: "@langchain/react/transports"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/docs/transports.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# 传输方式

> `@langchain/react`

`useStream` 支持三种传输方式：默认的 SSE、WebSocket 和自定义适配器。选项采用可判别联合类型，`transport` 决定 Hook 使用哪个分支。

它可以直接连接 LangGraph Platform，也可以连接任意实现 Agent Streaming Protocol 的服务。先判断你需要的是**自定义浏览器传输**，还是只需**自定义后端**。

> **可运行示例：** [流式处理示例集](https://github.com/langchain-ai/streaming-cookbook)的 [`react-custom-transport`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/react-custom-transport) 应用通过本地 Hono 服务发送 LangGraph 协议事件，并在聊天流旁读取自定义投影。

该示例展示了推荐的自定义后端方案：

- React 应用使用内置的 [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter)。
- 后端实现该适配器所需的协议端点。
- 在服务端把自定义 A2A 事件归一化为协议规定的 `custom:<name>` 形式，再通过 `useExtension` 读取。

这样可以接入你自己的服务，而不用给每个应用都配一套自定义 [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter)。

## 选择传输方式 {#choosing-a-transport}

选择足以解决问题的最简单方案：

- **`"sse"` 加自定义 `fetch`**：后端仍是 LangGraph 兼容服务，只需自定义请求头、身份验证或改写请求。
- **[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter)**：你有自己的 HTTP 服务，且可按协议实现 `POST /threads/:threadId/commands` 和 `POST /threads/:threadId/stream`。
- **自定义 [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter)**：完全不采用上述 HTTP/SSE 接口，例如使用 WebTransport、`postMessage`、内存测试数据、多路复用套接字或应用专用事件总线。

大多数生产环境的自定义后端应优先采用 `HttpAgentServerAdapter`。

## 内置 SSE（默认） {#built-in-sse-default}

```tsx
import { useStream } from "@langchain/react";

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

如果要调整 `WebSocket` 实例，例如指定子协议，请提供自定义工厂函数：

```tsx
const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  transport: "websocket",
  webSocketFactory: (url) => new WebSocket(url, ["custom-protocol"]),
});
```

## 基于请求头的身份验证 {#header-based-auth}

浏览器不允许为普通 `WebSocket` 连接设置任意自定义请求头。如果需要通过请求头验证，请使用 `"sse"` 并覆盖 `fetch`：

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

如果要对接自定义 HTTP/SSE 后端，同时保留流式传输语义，请使用 [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter)。服务端实现 Agent Streaming Protocol 的端点，浏览器仍使用内置适配器。

将适配器直接传给 `useStream`：

```tsx
import { useMemo } from "react";
import { useStream, HttpAgentServerAdapter } from "@langchain/react";

const transport = useMemo(
  () =>
    new HttpAgentServerAdapter({
      apiUrl: window.location.origin,
      threadId: "local",
      paths: {
        commands: "/api/threads/local/commands",
        stream: "/api/threads/local/stream",
      },
      defaultHeaders: { Authorization: `Bearer ${token}` },
      // Optional:
      // fetch: myAuthedFetch,
      // webSocketFactory: (url) => new WebSocket(url),
    }),
  [token],
);

const stream = useStream({ transport });
```

也可以通过 [`StreamProvider`](https://reference.langchain.com/javascript/langchain-react/StreamProvider) 共享：

```tsx
import { useMemo } from "react";
import { HttpAgentServerAdapter, StreamProvider } from "@langchain/react";

function App() {
  const transport = useMemo(() => {
    const threadId = "local";
    return new HttpAgentServerAdapter({
      apiUrl: window.location.origin,
      threadId,
      paths: {
        commands: `/api/threads/${threadId}/commands`,
        stream: `/api/threads/${threadId}/stream`,
      },
    });
  }, []);

  return (
    <StreamProvider<GraphType> transport={transport}>
      <Chat />
    </StreamProvider>
  );
}
```

在自定义适配器分支中，`assistantId` 可选，默认是 `"_"`。仅适用于 Agent Server 的选项（`apiUrl`、`apiKey`、`fetch`、`webSocketFactory`）会在编译时报错。**用 `useMemo` 缓存适配器**：每次渲染都重新创建，会关闭旧流并打开新流。

### 服务端架构 {#server-architecture}

服务端通过以下两个协议端点为适配器提供支持：

```ts
app.post("/api/threads/:threadId/commands", handleCommands);
app.post("/api/threads/:threadId/stream", handleStream);
```

`POST /commands` 接收协议的 `Command` 对象，并返回 `CommandResponse` 或 `ErrorResponse`。`POST /stream` 接收 `SubscribeParams`，返回经过筛选的 SSE 流。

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

使用 SSE/HTTP 传输时，命令使用普通的 JSON 请求和响应。以下是最简的 `run.start` 处理函数：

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

功能更丰富的后端也可在这里处理恢复中断、状态操作、取消操作、鉴权和应用自身的验证。

### 流式传输、重放与筛选 {#streaming-replay-and-filtering}

每次调用 `/stream` 都会建立独立的 SSE 连接，请求正文为 `SubscribeParams`：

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

新流打开时，重新发送缓冲区中序号晚于 `since`，且符合所请求通道、命名空间和深度的事件。这样即使在运行开始后才挂载选择器订阅，也无需重启图。

服务端必须采用与客户端请求相同的筛选规则：

- `channels` 选择事件类别：`messages`、`values`、`tools`、`lifecycle`、`tasks`、`custom`，或 `custom:a2a` 之类的具名自定义通道。
- `namespaces` 是命名空间前缀列表。`[]` 表示根图，子数组定位到子图或嵌套智能体。
- `depth` 限制事件可向下匹配到命名空间前缀以下多少层。
- `since` 只重放序号大于客户端最后一次观察到的序号的事件。

### 归一化自定义事件 {#custom-event-normalization}

Agent Streaming Protocol 将 `method: "custom"` 保留给扩展。服务端应将协议未定义的事件方法归一化为自定义事件的封装格式：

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

归一化之后，`useExtension(stream, "a2a")` 会订阅 `custom:a2a` 并收到 `params.data.payload`：

```tsx
const stream = useStreamContext<GraphType>();
const a2a = useExtension<A2AStreamEvent>(stream, "a2a");
```

### SSE 编码 {#sse-encoding}

`HttpAgentServerAdapter` 所需的 SSE 帧，其 `data:` 字段须是 JSON 格式的 Agent Protocol 消息。把 `event_id` 或 `seq` 同步填入 SSE 的 `id:` 字段：

```ts
function encodeSse(event: ProtocolEvent) {
  const eventId = (event as { event_id?: string }).event_id;
  const id = eventId ?? (typeof event.seq === "number" ? `${event.seq}` : "");
  const idLine = id ? `id: ${id}\n` : "";
  return new TextEncoder().encode(`${idLine}event: message\ndata: ${JSON.stringify(event)}\n\n`);
}
```

请将完整的事件对象保存在 `data:` 中。不要把协议字段拆到 SSE 的 `event:` 名称和 JSON 负载中，除非自定义浏览器适配器能够还原。

## 自定义浏览器适配器 {#custom-browser-adapter}

只有在内置 HTTP/SSE 适配器无法描述所需传输方式时，才自行实现 [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter)。例如内存测试、浏览器原生传输、多个逻辑线程复用同一套接字，或不使用 HTTP/SSE 的应用总线。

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

如果后端可以提供命令和流端点，优先使用 `HttpAgentServerAdapter`，并在服务端处理协议。

完全自定义适配器的常见场景：

- 通过应用专用消息总线（Kafka、NATS、Pub/Sub）传递事件。
- 在单个物理连接上复用多个逻辑线程。
- 在测试或 Storybook 示例中使用内存传输。

## Tree shaking {#tree-shaking}

传入自定义适配器时，Hook **不会**构造 LangGraph Platform 客户端。因此只使用自定义适配器的应用可在打包时用 tree shaking 移除整套内置 SSE / WebSocket 实现。在扩展程序或小组件等严格限制体积的场景中，这一点尤其有用。

## 常见问题 {#common-pitfalls}

- **后端能发送符合协议的 SSE，却在浏览器里自定义解析。** 优先在服务端归一化，客户端继续使用 `HttpAgentServerAdapter`。
- **忘记重放。** 选择器可能在运行开始后才订阅。缓冲事件并遵守 `since`，使较晚加入的订阅者也能补齐之前的事件。
- **遗漏命名空间筛选。** 子智能体和子图选择器依赖服务端按 `namespaces` 和 `depth` 筛选。
- **用了 `custom`，而不是 `custom:<name>`。** `custom` 会接收全部自定义事件；`useExtension(stream, "a2a")` 则订阅 `custom:a2a`。
- **每次渲染都重新创建适配器。** 用 `useMemo` 包住 `new HttpAgentServerAdapter(...)`。

## API 参考 {#api-reference}

## 类 {#classes}

- [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter)
- [`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError)

## 函数 {#functions}

- [`applyHeadlessToolResumeCommand()`](https://reference.langchain.com/javascript/langchain-react/applyHeadlessToolResumeCommand)
- [`executeHeadlessTool()`](https://reference.langchain.com/javascript/langchain-react/executeHeadlessTool)
- [`filterOutHeadlessToolInterrupts()`](https://reference.langchain.com/javascript/langchain-react/filterOutHeadlessToolInterrupts)
- [`findHeadlessTool()`](https://reference.langchain.com/javascript/langchain-react/findHeadlessTool)
- [`flushPendingHeadlessToolInterrupts()`](https://reference.langchain.com/javascript/langchain-react/flushPendingHeadlessToolInterrupts)
- [`handleHeadlessToolInterrupt()`](https://reference.langchain.com/javascript/langchain-react/handleHeadlessToolInterrupt)
- [`headlessToolResumeCommand()`](https://reference.langchain.com/javascript/langchain-react/headlessToolResumeCommand)
- [`isHeadlessToolInterrupt()`](https://reference.langchain.com/javascript/langchain-react/isHeadlessToolInterrupt)
- [`parseHeadlessToolInterruptPayload()`](https://reference.langchain.com/javascript/langchain-react/parseHeadlessToolInterruptPayload)
- [`StreamProvider()`](https://reference.langchain.com/javascript/langchain-react/StreamProvider)
- [`useAudio()`](https://reference.langchain.com/javascript/langchain-react/useAudio)
- [`useAudioPlayer()`](https://reference.langchain.com/javascript/langchain-react/useAudioPlayer)
- [`useChannel()`](https://reference.langchain.com/javascript/langchain-react/useChannel)
- [`useChannelEffect()`](https://reference.langchain.com/javascript/langchain-react/useChannelEffect)
- [`useExtension()`](https://reference.langchain.com/javascript/langchain-react/useExtension)
- [`useFiles()`](https://reference.langchain.com/javascript/langchain-react/useFiles)
- [`useImages()`](https://reference.langchain.com/javascript/langchain-react/useImages)
- [`useMediaURL()`](https://reference.langchain.com/javascript/langchain-react/useMediaURL)
- [`useMessageMetadata()`](https://reference.langchain.com/javascript/langchain-react/useMessageMetadata)
- [`useMessages()`](https://reference.langchain.com/javascript/langchain-react/useMessages)
- [`useProjection()`](https://reference.langchain.com/javascript/langchain-react/useProjection)
- [`useStream()`](https://reference.langchain.com/javascript/langchain-react/useStream)
- [`useStreamContext()`](https://reference.langchain.com/javascript/langchain-react/useStreamContext)
- [`useSubmissionQueue()`](https://reference.langchain.com/javascript/langchain-react/useSubmissionQueue)
- [`useSuspenseStream()`](https://reference.langchain.com/javascript/langchain-react/useSuspenseStream)
- [`useToolCalls()`](https://reference.langchain.com/javascript/langchain-react/useToolCalls)
- [`useValues()`](https://reference.langchain.com/javascript/langchain-react/useValues)
- [`useVideo()`](https://reference.langchain.com/javascript/langchain-react/useVideo)
- [`useVideoPlayer()`](https://reference.langchain.com/javascript/langchain-react/useVideoPlayer)

## 接口 {#interfaces}

- [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter)
- [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall)
- [`AudioMedia`](https://reference.langchain.com/javascript/langchain-react/AudioMedia)
- [`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle)
- [`FileMedia`](https://reference.langchain.com/javascript/langchain-react/FileMedia)
- [`FlushPendingHeadlessToolInterruptsOptions`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions)
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation)
- [`HeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt)
- [`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions)
- [`ImageMedia`](https://reference.langchain.com/javascript/langchain-react/ImageMedia)
- [`MediaBase`](https://reference.langchain.com/javascript/langchain-react/MediaBase)
- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata)
- [`StreamStopOptions`](https://reference.langchain.com/javascript/langchain-react/StreamStopOptions)
- [`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions)
- [`SubagentDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot)
- [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot)
- [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry)
- [`ToolEvent`](https://reference.langchain.com/javascript/langchain-react/ToolEvent)
- [`UseAudioPlayerOptions`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions)
- [`UseChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions)
- [`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn)
- [`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn)
- [`UseVideoPlayerOptions`](https://reference.langchain.com/javascript/langchain-react/UseVideoPlayerOptions)
- [`VideoMedia`](https://reference.langchain.com/javascript/langchain-react/VideoMedia)
- [`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle)

## 类型 {#types}

- [`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-react/AgentServerOptions)
- [`AnyHeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-react/AnyHeadlessToolImplementation)
- [`AnyMediaHandle`](https://reference.langchain.com/javascript/langchain-react/AnyMediaHandle)
- [`AnyStream`](https://reference.langchain.com/javascript/langchain-react/AnyStream)
- [`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/CustomAdapterOptions)
- [`DefaultToolCall`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall)
- [`InferStateType`](https://reference.langchain.com/javascript/langchain-react/InferStateType)
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-react/InferSubagentStates)
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-react/InferToolCalls)
- [`InferToolOutput`](https://reference.langchain.com/javascript/langchain-react/InferToolOutput)
- [`MediaAssemblyErrorKind`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyErrorKind)
- [`MediaBlockType`](https://reference.langchain.com/javascript/langchain-react/MediaBlockType)
- [`MessageMetadataMap`](https://reference.langchain.com/javascript/langchain-react/MessageMetadataMap)
- [`OnToolCallback`](https://reference.langchain.com/javascript/langchain-react/OnToolCallback)
- [`PlayerStatus`](https://reference.langchain.com/javascript/langchain-react/PlayerStatus)
- [`SelectorTarget`](https://reference.langchain.com/javascript/langchain-react/SelectorTarget)
- [`StreamProviderCustomProps`](https://reference.langchain.com/javascript/langchain-react/StreamProviderCustomProps)
- [`StreamProviderProps`](https://reference.langchain.com/javascript/langchain-react/StreamProviderProps)
- [`SubmissionQueueSnapshot`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueSnapshot)
- [`ToolCallFromTool`](https://reference.langchain.com/javascript/langchain-react/ToolCallFromTool)
- [`ToolCallsFromTools`](https://reference.langchain.com/javascript/langchain-react/ToolCallsFromTools)
- [`ToolCallState`](https://reference.langchain.com/javascript/langchain-react/ToolCallState)
- [`ToolCallStatus`](https://reference.langchain.com/javascript/langchain-react/ToolCallStatus)
- [`ToolCallWithResult`](https://reference.langchain.com/javascript/langchain-react/ToolCallWithResult)
- [`UseStreamOptions`](https://reference.langchain.com/javascript/langchain-react/UseStreamOptions)
- [`UseStreamResult`](https://reference.langchain.com/javascript/langchain-react/UseStreamResult)
- [`UseSuspenseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseSuspenseStreamReturn)
- [`WidenUpdateMessages`](https://reference.langchain.com/javascript/langchain-react/WidenUpdateMessages)

## 常量 {#constants}

- [`apiUrl`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/apiUrl)
- [`getState`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/getState)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/threadId)
- [`cause`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/cause)
- [`kind`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/kind)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/messageId)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/partialBytes)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter/threadId)
- [`args`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/args)
- [`callId`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/callId)
- [`error`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/id)
- [`input`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/input)
- [`name`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/name)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/namespace)
- [`output`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/output)
- [`status`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/status)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/stream)
- [`transcript`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/transcript)
- [`type`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/url)
- [`currentTime`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/currentTime)
- [`duration`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/error)
- [`level`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/level)
- [`status`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/status)
- [`strategy`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/strategy)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/FileMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/FileMedia/error)
- [`filename`](https://reference.langchain.com/javascript/langchain-react/FileMedia/filename)
- [`id`](https://reference.langchain.com/javascript/langchain-react/FileMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/FileMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/FileMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/FileMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/FileMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/FileMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/FileMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/FileMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/FileMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-react/FileMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/FileMedia/url)
- [`defer`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/defer)
- [`onTool`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/onTool)
- [`resumeSubmit`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/resumeSubmit)
- [`execute`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation/execute)
- [`tool`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation/tool)
- [`toolCall`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt/toolCall)
- [`type`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt/type)
- [`apiUrl`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/apiUrl)
- [`asyncCaller`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/asyncCaller)
- [`defaultHeaders`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/defaultHeaders)
- [`fetch`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/fetch)
- [`onRequest`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/onRequest)
- [`paths`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/paths)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/threadId)
- [`webSocketFactory`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/webSocketFactory)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/error)
- [`height`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/height)
- [`id`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/url)
- [`width`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/width)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/MediaBase/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/MediaBase/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/MediaBase/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/MediaBase/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/MediaBase/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/MediaBase/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/MediaBase/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/MediaBase/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/MediaBase/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/MediaBase/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/MediaBase/stream)
- [`url`](https://reference.langchain.com/javascript/langchain-react/MediaBase/url)
- [`optimisticStatus`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata/optimisticStatus)
- [`parentCheckpointId`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata/parentCheckpointId)
- [`cancel`](https://reference.langchain.com/javascript/langchain-react/StreamStopOptions/cancel)
- [`_stateType`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/_stateType)
- [`config`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/config)
- [`forkFrom`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/forkFrom)
- [`metadata`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/metadata)
- [`multitaskStrategy`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/multitaskStrategy)
- [`onError`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/onError)
- [`signal`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/signal)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/threadId)
- [`completedAt`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/completedAt)
- [`depth`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/depth)
- [`error`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/id)
- [`name`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/name)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/namespace)
- [`output`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/output)
- [`parentId`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/parentId)
- [`startedAt`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/startedAt)
- [`status`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/status)
- [`taskInput`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/taskInput)
- [`completedAt`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/completedAt)
- [`id`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/id)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/namespace)
- [`nodeName`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/nodeName)
- [`startedAt`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/startedAt)
- [`status`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/status)
- [`createdAt`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/createdAt)
- [`id`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/id)
- [`options`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/options)
- [`runId`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/runId)
- [`values`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/values)
- [`args`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/args)
- [`duration`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/error)
- [`name`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/name)
- [`phase`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/phase)
- [`result`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/result)
- [`autoPlay`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/autoPlay)
- [`pcm`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/pcm)
- [`pcmMimePrefixes`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/pcmMimePrefixes)
- [`strategy`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/strategy)
- [`bufferSize`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/bufferSize)
- [`enabled`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/enabled)
- [`onError`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/onError)
- [`onEvent`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/onEvent)
- [`replay`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/replay)
- [`target`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/target)
- [`assistantId`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/assistantId)
- [`client`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/client)
- [`error`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/error)
- [`hydrationPromise`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/hydrationPromise)
- [`interrupt`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/interrupt)
- [`interrupts`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/interrupts)
- [`isLoading`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/isLoading)
- [`isThreadLoading`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/isThreadLoading)
- [`messages`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/messages)
- [`subagents`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subagents)
- [`subgraphs`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subgraphs)
- [`subgraphsByNode`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subgraphsByNode)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/threadId)
- [`toolCalls`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/toolCalls)
- [`values`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/values)
- [`entries`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/entries)
- [`size`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/size)
- [`autoPlay`](https://reference.langchain.com/javascript/langchain-react/UseVideoPlayerOptions/autoPlay)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/url)
- [`currentTime`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/currentTime)
- [`duration`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/error)
- [`status`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/status)
- [`args`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/args)
- [`id`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/id)
- [`name`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/name)
- [`type`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/type)
- [`STREAM_CONTROLLER`](https://reference.langchain.com/javascript/langchain-react/STREAM_CONTROLLER)
