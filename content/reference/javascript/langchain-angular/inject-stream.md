---
title: injectStream
kind: module
source: https://reference.langchain.com/javascript/langchain-angular/inject-stream
descriptionZh: 在 Angular 中注入线程流句柄，使用响应式信号读取数据并控制运行。
status: translated
version: 1.2.14
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-angular/docs/inject-stream.md
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-angular/LICENSE
---

# injectStream

> @langchain/angular → injectStream

[`injectStream`](https://reference.langchain.com/javascript/langchain-angular/injectStream) 是 `@langchain/angular` 的根注入函数。每个线程只需挂载一次。它管理线程的生命周期和传输，并提供一组始终可用的投影（`values`、`messages`、`toolCalls`、`interrupts`、`error`、`isLoading` 及发现映射）。

> **延伸阅读：** 初次使用 SDK，请从[快速入门](https://reference.langchain.com/javascript/langchain-angular/getting-started)开始。有关界面实现方式，请参阅 [LangChain 前端文档](https://docs.langchain.com/oss/javascript/langchain/frontend/overview)。

> **可运行示例：** [流式处理示例集](https://github.com/langchain-ai/streaming-cookbook)的 [`ui-angular`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/ui-angular) 应用是一个完整的 `injectStream` 聊天示例，支持重新连接和重放。

## 选项 {#options}

选项类型是以 `transport` 为判别字段的联合类型：

- **Agent Server（默认）：** 省略 `transport`，或传入 `"sse"` / `"websocket"`。需要提供 `assistantId`，以及 `apiUrl` 或预先构建好的 `client`。
- **自定义适配器：** 传入 `AgentServerAdapter` 实例。注入函数将所有命令和订阅委托给该适配器。参见[传输方式](https://reference.langchain.com/javascript/langchain-angular/transports)。

### 通用选项 {#common-options}

| 选项 | 类型 | 说明 |
| --------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `assistantId`   | `string`                                                                                       | 助手或图的 ID。Agent Server 分支必填；自定义适配器分支选填，默认值为 `"_"`。 |
| `threadId`      | `string \| null \| Signal<string \| null>`                                                     | 绑定到已有线程。传入 `null` 会在下次提交时启动新线程；信号值变化后会恢复对应线程的状态并重新订阅。 |
| `initialValues` | `StateType`                                                                                    | 首个 `values` 事件到达前使用的初始状态值。 |
| `messagesKey`   | `string`                                                                                       | 包含消息数组的状态字段名，默认为 `"messages"`。 |
| `onThreadId`    | `(id: string) => void`                                                                         | 服务端分配新线程 ID 时触发。 |
| `onCreated`     | `(info: { runId: string }) => void`                                                            | 服务端接受此注入函数提交的运行时触发。 |
| `onCompleted`   | `(info: { runId?: string; reason: "success" \| "error" \| "interrupt" \| "stopped" }) => void` | 运行结束活动流式阶段时触发。重新接入正在进行的运行时，可能没有 `runId`。 |
| `tools`         | `HeadlessToolImplementation[]`                                                                 | 无界面工具。匹配的中断会用处理函数的返回值自动处理。参见[中断](https://reference.langchain.com/javascript/langchain-angular/interrupts)。 |
| `onTool`        | `OnToolCallback`                                                                               | 观察无界面工具生命周期事件（`start`、`success`、`error`）。 |

### Agent Server 分支（[`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-angular/AgentServerOptions)） {#agent-server-branch-agentserveroptions}

| 选项 | 类型 | 说明 |
| --------------------------------- | ---------------------------- | -------------------------------------------------- |
| `apiUrl`                          | `string`                     | 兼容 LangGraph 的智能体服务器的基准 URL。 |
| `client`                          | `Client`                     | 预先构建的 SDK 客户端，可替代 `apiUrl`。 |
| `apiKey`                          | `string`                     | 转发给内置客户端的 API 密钥。 |
| `callerOptions`, `defaultHeaders` | `ClientConfig[...]`          | 转发给内置客户端。 |
| `transport`                       | `"sse" \| "websocket"`       | 内置的传输协议，默认为 `"sse"`。 |
| `fetch`                           | `typeof fetch`               | 可选，用于替换 SSE 传输所用的 `fetch`。 |
| `webSocketFactory`                | `(url: string) => WebSocket` | 可选，用于创建 WebSocket 传输连接的工厂函数。 |

### 自定义适配器分支（[`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-angular/CustomAdapterOptions)） {#custom-adapter-branch-customadapteroptions}

| 选项 | 类型 | 说明 |
| ----------- | -------------------- | ----------------------------------------------------------------- |
| `transport` | `AgentServerAdapter` | 适配器实例，完全替代内置传输层。 |

在自定义适配器分支上传入 `apiUrl`、`apiKey`、`fetch` 或 `webSocketFactory` 会导致编译错误。

v1 移除了 `onError`、`onFinish`、`onUpdateEvent`、`onCustomEvent`、`onMetadataEvent`、`onStop`、`fetchStateHistory`、`reconnectOnMount` 和 `throttle`。这些选项都有基于信号的替代方案，详见[迁移指南](https://reference.langchain.com/javascript/langchain-angular/migration)第 3 节。

## 返回值 {#return-values}

`injectStream` 返回公开类型 [`StreamApi<T>`](https://reference.langchain.com/javascript/langchain-angular/StreamApi) 的根句柄。它是一个包含 Angular `Signal` 和命令式方法的普通对象。在组件代码和模板中，需像调用函数一样读取响应式字段，例如 `stream.messages()`。[`UseStreamReturn<T>`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn) 和 [`UseStreamResult<T>`](https://reference.langchain.com/javascript/langchain-angular/UseStreamResult) 描述的是相同结构。在 Angular 应用和库中推荐使用 `StreamApi<T>`。

| 属性 | 类型 | 说明 |
| ------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `values`                              | `Signal<StateType>`                                                 | 根 `values` 通道的最新快照，尚未收到时回退到 `initialValues ?? {}`。 |
| `messages`                            | `Signal<BaseMessage[]>`                                             | 根消息投影，合并 `messages` 通道的增量与 `values.messages` 快照。 |
| `toolCalls`                           | `Signal<AssembledToolCall[]>`                                       | 从根运行组装而成的工具调用；每项包含 `status`、`args`、`result` 和 `aiMessageId`。 |
| `interrupt` / `interrupts`            | `Signal<Interrupt \| undefined>` / `Signal<Interrupt[]>`            | 最近一次根级中断和完整的中断列表。 |
| `isLoading`                           | `Signal<boolean>`                                                   | 运行正在进行或初次状态恢复尚未完成时为 `true`。 |
| `isThreadLoading`                     | `Signal<boolean>`                                                   | 仅在线程进行初始状态恢复时为 `true`。 |
| `hydrationPromise`                    | `Signal<Promise<void>>`                                             | 在当前线程初始状态恢复成功时兑现。 |
| `error`                               | `Signal<unknown>`                                                   | 最近一次传输或状态恢复错误。 |
| `threadId`                            | `Signal<string \| null>`                                            | 当前绑定的线程 ID。 |
| `subagents`                           | `Signal<ReadonlyMap<string, SubagentDiscoverySnapshot>>`            | 线程上子智能体的发现快照，只包含身份信息，不含消息或工具调用。 |
| `subgraphs`                           | `Signal<ReadonlyMap<string, SubgraphDiscoverySnapshot>>`            | 此运行发现的子图。 |
| `subgraphsByNode`                     | `Signal<ReadonlyMap<string, readonly SubgraphDiscoverySnapshot[]>>` | 同一组快照，按产生它们的图节点分组。 |
| `submit(input, options?)`             | 函数 | 在绑定的线程上发起新运行。 |
| `stop(options?)`                      | `(options?: { cancel?: boolean }) => Promise<void>`                 | 断开连接，默认同时取消正在进行的运行。传入 `{ cancel: false }` 则只断开连接。 |
| `disconnect()`                        | `() => Promise<void>`                                               | 断开客户端但不取消运行，相当于 `stop({ cancel: false })`。 |
| `respond(response, options?)`         | 函数 | 传入响应数据恢复单个中断，可通过 `options.interruptId` 或 `namespace` 指定目标。 |
| `respondAll(responsesById, options?)` | 函数 | 用一条命令恢复同一检查点上的多个待处理中断，传入从 `interruptId` 到响应数据的映射。 |
| `getThread()`                         | `() => ThreadStream \| undefined`                                   | 返回绑定的 `ThreadStream`，可用来访问底层协议；绑定线程前返回 `undefined`。 |
| `client`                              | `Client`                                                            | 绑定的客户端；自定义适配器分支上对应 `HttpAgentServerAdapter` 的客户端。 |
| `assistantId`                         | `string`                                                            | 解析后的助手 ID，包括使用自定义适配器时的默认值 `"_"`。 |

## `submit()` 选项 {#submit-options}

`submit()` 接收 `Partial<StateType>` 作为输入（`messages` 的类型经过拓宽，也接受 `BaseMessage` 的实例或单条消息）。若要恢复等待处理的中断，请改用 `stream.respond()`。

| 选项 | 类型 | 说明 |
| ----------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `config`                            | `{ configurable?, tags?, recursion_limit?, ... }`    | 转发给服务端的运行配置。 |
| `metadata`                          | `Record<string, unknown>`                            | 运行元数据。 |
| `multitaskStrategy`                 | `"rollback" \| "interrupt" \| "reject" \| "enqueue"` | 已有运行在执行时，如何处理新的提交。参见[提交队列](https://reference.langchain.com/javascript/langchain-angular/submission-queue)。 |
| `forkFrom`                          | `string`                                             | 从指定检查点 ID 分叉出新运行，适用于编辑或重试。参见[从检查点分叉和编辑](https://reference.langchain.com/javascript/langchain-angular/fork-from-checkpoint)。 |
| `interruptBefore`, `interruptAfter` | `string[]`                                           | 用断点进行调试。 |
| `runId`                             | `string`                                             | 预生成运行 ID，可用于乐观界面或遥测。 |
| `durability`                        | `"async" \| "sync" \| "exit"`                        | 检查点写入策略。 |
| `context`                           | `unknown`                                            | 运行时上下文，不同于 `config.configurable`。 |
| `feedbackKeys`                      | `string[]`                                           | LangSmith 集成。 |
| `threadId`                          | `string`                                             | 覆盖本次提交的线程：发送运行前，注入函数会重新绑定到 `threadId`。 |
| `onError`                           | `(error: unknown) => void`                           | 本次提交的错误回调。传输层仍会更新 `stream.error`。 |

## 停止运行与响应中断 {#stopping-a-run-and-responding-to-interrupts}

### `stop()` {#stop}

默认情况下，`stream.stop()` 会取消正在进行的运行：它断开客户端传输连接，在服务端调用 `client.runs.cancel`，并使 `isLoading()` 返回 `false`。此前收到的消息和值会保留。无论当前是否有运行，都可以调用它；没有正在进行的运行时，它不会执行任何操作。

```ts
@Component({
  template: ` <button (click)="stop()" [disabled]="!stream.isLoading()">Stop</button> `,
})
export class StopButtonComponent {
  readonly stream = injectStream();

  stop() {
    void this.stream.stop();
  }
}
```

若只想断开连接，且不取消服务端执行，请传入 `{ cancel: false }`，或调用 `stream.disconnect()`。

### `disconnect()` {#disconnect}

`stream.disconnect()` 是 `stop({ cancel: false })` 的别名。适用于支持加入或重新加入流的界面，让智能体在客户端离开流后继续运行。

### `respond(response, options?)` {#respondresponse-options}

提交响应数据以恢复一个待处理的中断。如果省略 `options.interruptId`，`respond()` 会从最新一项向前扫描 `stream.getThread()?.interrupts`，恢复第一项尚未被先前 `respond()` 调用处理的中断。只有一个待处理中断时可以省略该选项；有多个时应传入 `options.interruptId`（子图中断还需指定 `namespace`）。参见[中断](https://reference.langchain.com/javascript/langchain-angular/interrupts)。

```ts
// Single pending interrupt — omit target:
await stream.respond({ approved: true });

// Multiple root interrupts — target by id:
await stream.respond({ approved: true }, { interruptId: myInterrupt.id! });

// Carry run config + metadata onto the resume:
await stream.respond(
  { approved: true },
  { config: { configurable: { model: "gpt-4o" } }, metadata: { source: "ui" } },
);
```

### `respondAll(responsesById, options?)` {#respondallresponsesbyid-options}

通过一条命令恢复同一检查点上的多个待处理中断，例如并行的工具授权提示。`responsesById` 将每个待处理的 `interruptId` 映射到相应的响应数据，命名空间则在内部通过 `getThread()?.interrupts` 解析。

```ts
await stream.respondAll({
  [interruptA.id]: { approved: true },
  [interruptB.id]: { approved: false },
});
```

### `hydrationPromise` {#hydrationpromise}

当前线程的初始恢复完成或失败时，`stream.hydrationPromise()` 返回的 Promise 即兑现或拒绝。每次注入函数绑定新的 `threadId` 都会创建新的 Promise。服务端渲染（SSR）或路由守卫需要等待首个快照时可以使用它；大多数组件模板用 `stream.isThreadLoading()` 判断是否加载中即可。

## API 参考 {#api-reference}

## 类 {#classes}

- [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapter)
- [`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-angular/MediaAssemblyError)
- [`StreamService`](https://reference.langchain.com/javascript/langchain-angular/StreamService)

## 函数 {#functions}

- [`executeHeadlessTool()`](https://reference.langchain.com/javascript/langchain-angular/executeHeadlessTool)
- [`filterOutHeadlessToolInterrupts()`](https://reference.langchain.com/javascript/langchain-angular/filterOutHeadlessToolInterrupts)
- [`findHeadlessTool()`](https://reference.langchain.com/javascript/langchain-angular/findHeadlessTool)
- [`flushPendingHeadlessToolInterrupts()`](https://reference.langchain.com/javascript/langchain-angular/flushPendingHeadlessToolInterrupts)
- [`handleHeadlessToolInterrupt()`](https://reference.langchain.com/javascript/langchain-angular/handleHeadlessToolInterrupt)
- [`headlessToolResumeCommand()`](https://reference.langchain.com/javascript/langchain-angular/headlessToolResumeCommand)
- [`injectAudio()`](https://reference.langchain.com/javascript/langchain-angular/injectAudio)
- [`injectChannel()`](https://reference.langchain.com/javascript/langchain-angular/injectChannel)
- [`injectChannelEffect()`](https://reference.langchain.com/javascript/langchain-angular/injectChannelEffect)
- [`injectExtension()`](https://reference.langchain.com/javascript/langchain-angular/injectExtension)
- [`injectFiles()`](https://reference.langchain.com/javascript/langchain-angular/injectFiles)
- [`injectImages()`](https://reference.langchain.com/javascript/langchain-angular/injectImages)
- [`injectMediaUrl()`](https://reference.langchain.com/javascript/langchain-angular/injectMediaUrl)
- [`injectMessageMetadata()`](https://reference.langchain.com/javascript/langchain-angular/injectMessageMetadata)
- [`injectMessages()`](https://reference.langchain.com/javascript/langchain-angular/injectMessages)
- [`injectProjection()`](https://reference.langchain.com/javascript/langchain-angular/injectProjection)
- [`injectStream()`](https://reference.langchain.com/javascript/langchain-angular/injectStream)
- [`injectSubmissionQueue()`](https://reference.langchain.com/javascript/langchain-angular/injectSubmissionQueue)
- [`injectToolCalls()`](https://reference.langchain.com/javascript/langchain-angular/injectToolCalls)
- [`injectValues()`](https://reference.langchain.com/javascript/langchain-angular/injectValues)
- [`injectVideo()`](https://reference.langchain.com/javascript/langchain-angular/injectVideo)
- [`isHeadlessToolInterrupt()`](https://reference.langchain.com/javascript/langchain-angular/isHeadlessToolInterrupt)
- [`parseHeadlessToolInterruptPayload()`](https://reference.langchain.com/javascript/langchain-angular/parseHeadlessToolInterruptPayload)
- [`provideStream()`](https://reference.langchain.com/javascript/langchain-angular/provideStream)
- [`provideStreamDefaults()`](https://reference.langchain.com/javascript/langchain-angular/provideStreamDefaults)
- [`useStream()`](https://reference.langchain.com/javascript/langchain-angular/useStream)

## 接口 {#interfaces}

- [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-angular/AgentServerAdapter)
- [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall)
- [`AudioMedia`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia)
- [`FileMedia`](https://reference.langchain.com/javascript/langchain-angular/FileMedia)
- [`FlushPendingHeadlessToolInterruptsOptions`](https://reference.langchain.com/javascript/langchain-angular/FlushPendingHeadlessToolInterruptsOptions)
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-angular/HeadlessToolImplementation)
- [`HeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-angular/HeadlessToolInterrupt)
- [`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions)
- [`ImageMedia`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia)
- [`InjectChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions)
- [`InjectSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-angular/InjectSubmissionQueueReturn)
- [`MediaBase`](https://reference.langchain.com/javascript/langchain-angular/MediaBase)
- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-angular/MessageMetadata)
- [`StreamDefaults`](https://reference.langchain.com/javascript/langchain-angular/StreamDefaults)
- [`StreamStopOptions`](https://reference.langchain.com/javascript/langchain-angular/StreamStopOptions)
- [`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions)
- [`SubagentDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot)
- [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot)
- [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueEntry)
- [`ThreadStream`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream)
- [`ToolEvent`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent)
- [`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn)
- [`VideoMedia`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia)

## 类型 {#types}

- [`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-angular/AgentServerOptions)
- [`AnyHeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-angular/AnyHeadlessToolImplementation)
- [`AnyMediaHandle`](https://reference.langchain.com/javascript/langchain-angular/AnyMediaHandle)
- [`AnyStream`](https://reference.langchain.com/javascript/langchain-angular/AnyStream)
- [`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-angular/CustomAdapterOptions)
- [`DefaultToolCall`](https://reference.langchain.com/javascript/langchain-angular/DefaultToolCall)
- [`InferStateType`](https://reference.langchain.com/javascript/langchain-angular/InferStateType)
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-angular/InferSubagentStates)
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-angular/InferToolCalls)
- [`MediaAssemblyErrorKind`](https://reference.langchain.com/javascript/langchain-angular/MediaAssemblyErrorKind)
- [`MediaBlockType`](https://reference.langchain.com/javascript/langchain-angular/MediaBlockType)
- [`MessageMetadataMap`](https://reference.langchain.com/javascript/langchain-angular/MessageMetadataMap)
- [`OnToolCallback`](https://reference.langchain.com/javascript/langchain-angular/OnToolCallback)
- [`SelectorTarget`](https://reference.langchain.com/javascript/langchain-angular/SelectorTarget)
- [`StreamApi`](https://reference.langchain.com/javascript/langchain-angular/StreamApi)
- [`SubmissionQueueSnapshot`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueSnapshot)
- [`ToolCallFromTool`](https://reference.langchain.com/javascript/langchain-angular/ToolCallFromTool)
- [`ToolCallsFromTools`](https://reference.langchain.com/javascript/langchain-angular/ToolCallsFromTools)
- [`ToolCallState`](https://reference.langchain.com/javascript/langchain-angular/ToolCallState)
- [`ToolCallStatus`](https://reference.langchain.com/javascript/langchain-angular/ToolCallStatus)
- [`UseStreamOptions`](https://reference.langchain.com/javascript/langchain-angular/UseStreamOptions)
- [`UseStreamResult`](https://reference.langchain.com/javascript/langchain-angular/UseStreamResult)
- [`WidenUpdateMessages`](https://reference.langchain.com/javascript/langchain-angular/WidenUpdateMessages)

## 常量 {#constants}

- [`apiUrl`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapter/apiUrl)
- [`getState`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapter/getState)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapter/threadId)
- [`cause`](https://reference.langchain.com/javascript/langchain-angular/MediaAssemblyError/cause)
- [`kind`](https://reference.langchain.com/javascript/langchain-angular/MediaAssemblyError/kind)
- [`messageId`](https://reference.langchain.com/javascript/langchain-angular/MediaAssemblyError/messageId)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-angular/MediaAssemblyError/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-angular/StreamService/stream)
- [`assistantId`](https://reference.langchain.com/javascript/langchain-angular/StreamService/assistantId)
- [`client`](https://reference.langchain.com/javascript/langchain-angular/StreamService/client)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/StreamService/error)
- [`hydrationPromise`](https://reference.langchain.com/javascript/langchain-angular/StreamService/hydrationPromise)
- [`interrupt`](https://reference.langchain.com/javascript/langchain-angular/StreamService/interrupt)
- [`interrupts`](https://reference.langchain.com/javascript/langchain-angular/StreamService/interrupts)
- [`isLoading`](https://reference.langchain.com/javascript/langchain-angular/StreamService/isLoading)
- [`isThreadLoading`](https://reference.langchain.com/javascript/langchain-angular/StreamService/isThreadLoading)
- [`messages`](https://reference.langchain.com/javascript/langchain-angular/StreamService/messages)
- [`subagents`](https://reference.langchain.com/javascript/langchain-angular/StreamService/subagents)
- [`subgraphs`](https://reference.langchain.com/javascript/langchain-angular/StreamService/subgraphs)
- [`subgraphsByNode`](https://reference.langchain.com/javascript/langchain-angular/StreamService/subgraphsByNode)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/StreamService/threadId)
- [`toolCalls`](https://reference.langchain.com/javascript/langchain-angular/StreamService/toolCalls)
- [`values`](https://reference.langchain.com/javascript/langchain-angular/StreamService/values)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/AgentServerAdapter/threadId)
- [`args`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/args)
- [`callId`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/callId)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/error)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/id)
- [`input`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/input)
- [`name`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/name)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/namespace)
- [`output`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/output)
- [`status`](https://reference.langchain.com/javascript/langchain-angular/AssembledToolCall/status)
- [`blob`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/error)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/stream)
- [`transcript`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/transcript)
- [`type`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-angular/AudioMedia/url)
- [`blob`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/error)
- [`filename`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/filename)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-angular/FileMedia/url)
- [`defer`](https://reference.langchain.com/javascript/langchain-angular/FlushPendingHeadlessToolInterruptsOptions/defer)
- [`onTool`](https://reference.langchain.com/javascript/langchain-angular/FlushPendingHeadlessToolInterruptsOptions/onTool)
- [`resumeSubmit`](https://reference.langchain.com/javascript/langchain-angular/FlushPendingHeadlessToolInterruptsOptions/resumeSubmit)
- [`execute`](https://reference.langchain.com/javascript/langchain-angular/HeadlessToolImplementation/execute)
- [`tool`](https://reference.langchain.com/javascript/langchain-angular/HeadlessToolImplementation/tool)
- [`toolCall`](https://reference.langchain.com/javascript/langchain-angular/HeadlessToolInterrupt/toolCall)
- [`type`](https://reference.langchain.com/javascript/langchain-angular/HeadlessToolInterrupt/type)
- [`apiUrl`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/apiUrl)
- [`asyncCaller`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/asyncCaller)
- [`defaultHeaders`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/defaultHeaders)
- [`fetch`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/fetch)
- [`onRequest`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/onRequest)
- [`paths`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/paths)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/threadId)
- [`webSocketFactory`](https://reference.langchain.com/javascript/langchain-angular/HttpAgentServerAdapterOptions/webSocketFactory)
- [`blob`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/error)
- [`height`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/height)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/url)
- [`width`](https://reference.langchain.com/javascript/langchain-angular/ImageMedia/width)
- [`bufferSize`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions/bufferSize)
- [`enabled`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions/enabled)
- [`onError`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions/onError)
- [`onEvent`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions/onEvent)
- [`replay`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions/replay)
- [`target`](https://reference.langchain.com/javascript/langchain-angular/InjectChannelEffectOptions/target)
- [`entries`](https://reference.langchain.com/javascript/langchain-angular/InjectSubmissionQueueReturn/entries)
- [`size`](https://reference.langchain.com/javascript/langchain-angular/InjectSubmissionQueueReturn/size)
- [`blob`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/error)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/stream)
- [`url`](https://reference.langchain.com/javascript/langchain-angular/MediaBase/url)
- [`optimisticStatus`](https://reference.langchain.com/javascript/langchain-angular/MessageMetadata/optimisticStatus)
- [`parentCheckpointId`](https://reference.langchain.com/javascript/langchain-angular/MessageMetadata/parentCheckpointId)
- [`apiKey`](https://reference.langchain.com/javascript/langchain-angular/StreamDefaults/apiKey)
- [`apiUrl`](https://reference.langchain.com/javascript/langchain-angular/StreamDefaults/apiUrl)
- [`client`](https://reference.langchain.com/javascript/langchain-angular/StreamDefaults/client)
- [`cancel`](https://reference.langchain.com/javascript/langchain-angular/StreamStopOptions/cancel)
- [`_stateType`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/_stateType)
- [`config`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/config)
- [`forkFrom`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/forkFrom)
- [`metadata`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/metadata)
- [`multitaskStrategy`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/multitaskStrategy)
- [`onError`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/onError)
- [`signal`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/signal)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/StreamSubmitOptions/threadId)
- [`completedAt`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/completedAt)
- [`depth`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/depth)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/error)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/id)
- [`name`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/name)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/namespace)
- [`output`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/output)
- [`parentId`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/parentId)
- [`startedAt`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/startedAt)
- [`status`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/status)
- [`taskInput`](https://reference.langchain.com/javascript/langchain-angular/SubagentDiscoverySnapshot/taskInput)
- [`completedAt`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot/completedAt)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot/id)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot/namespace)
- [`nodeName`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot/nodeName)
- [`startedAt`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot/startedAt)
- [`status`](https://reference.langchain.com/javascript/langchain-angular/SubgraphDiscoverySnapshot/status)
- [`createdAt`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueEntry/createdAt)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueEntry/id)
- [`options`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueEntry/options)
- [`runId`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueEntry/runId)
- [`values`](https://reference.langchain.com/javascript/langchain-angular/SubmissionQueueEntry/values)
- [`agent`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/agent)
- [`assistantId`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/assistantId)
- [`input`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/input)
- [`interrupted`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/interrupted)
- [`interrupts`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/interrupts)
- [`ordering`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/ordering)
- [`run`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/run)
- [`state`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/state)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/threadId)
- [`audio`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/audio)
- [`extensions`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/extensions)
- [`files`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/files)
- [`images`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/images)
- [`messages`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/messages)
- [`output`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/output)
- [`subagents`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/subagents)
- [`subgraphs`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/subgraphs)
- [`toolCalls`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/toolCalls)
- [`values`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/values)
- [`video`](https://reference.langchain.com/javascript/langchain-angular/ThreadStream/video)
- [`args`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent/args)
- [`duration`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent/error)
- [`name`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent/name)
- [`phase`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent/phase)
- [`result`](https://reference.langchain.com/javascript/langchain-angular/ToolEvent/result)
- [`assistantId`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/assistantId)
- [`client`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/client)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/error)
- [`hydrationPromise`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/hydrationPromise)
- [`interrupt`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/interrupt)
- [`interrupts`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/interrupts)
- [`isLoading`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/isLoading)
- [`isThreadLoading`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/isThreadLoading)
- [`messages`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/messages)
- [`subagents`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/subagents)
- [`subgraphs`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/subgraphs)
- [`subgraphsByNode`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/subgraphsByNode)
- [`threadId`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/threadId)
- [`toolCalls`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/toolCalls)
- [`values`](https://reference.langchain.com/javascript/langchain-angular/UseStreamReturn/values)
- [`blob`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/error)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-angular/VideoMedia/url)
- [`args`](https://reference.langchain.com/javascript/langchain-angular/DefaultToolCall/args)
- [`id`](https://reference.langchain.com/javascript/langchain-angular/DefaultToolCall/id)
- [`name`](https://reference.langchain.com/javascript/langchain-angular/DefaultToolCall/name)
- [`type`](https://reference.langchain.com/javascript/langchain-angular/DefaultToolCall/type)
- [`STREAM_CONTROLLER`](https://reference.langchain.com/javascript/langchain-angular/STREAM_CONTROLLER)
- [`STREAM_DEFAULTS`](https://reference.langchain.com/javascript/langchain-angular/STREAM_DEFAULTS)
- [`STREAM_INSTANCE`](https://reference.langchain.com/javascript/langchain-angular/STREAM_INSTANCE)
