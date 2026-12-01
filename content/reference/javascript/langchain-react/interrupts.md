---
title: "中断与无界面工具"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-react/interrupts"
descriptionZh: "读取和恢复根图或子图的中断，并注册自动处理中断的工具。"
status: "translated"
qualifiedName: "@langchain/react/interrupts"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/docs/interrupts.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# 中断与无界面工具

> `@langchain/react`

中断会暂停图的执行，等待输入。`@langchain/react` 在根 Hook 上公开中断，允许你主动恢复执行，也能通过已注册的无界面工具实现自动处理工具中断。

> **延伸阅读：** 人在回路（HITL）的界面设计见[人在回路文档](https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop)。

> **可运行示例：** [流式处理示例集](https://github.com/langchain-ai/streaming-cookbook)的 [`streaming`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/streaming) 包包含 `hitl:*` 脚本，演示如何在中断处暂停，再用 `Command` 恢复。

## 读取中断 {#reading-interrupts}

根 Hook 提供最新中断及完整列表：

```tsx
const stream = useStream<
  { messages: BaseMessage[] },
  { question: string } // InterruptType
>({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});

return (
  <>
    {stream.interrupt && (
      <div>
        <p>{stream.interrupt.value.question}</p>
        <button onClick={() => void stream.respond("Approved")}>Approve</button>
      </div>
    )}
  </>
);
```

`stream.interrupt` 是 `stream.interrupts[0]` 的便捷别名。这里公开的是供界面展示的中断，既可能来自根图，也可能来自子图；无界面工具中断会被滤掉。省略中断 ID 时，`respond()` 选中的不一定是这条中断，见下文。

## 恢复中断 {#resuming-an-interrupt}

只有一条中断等待处理时，调用 `stream.respond(value)`：

```tsx
void stream.respond({ approved: true });
```

如果可能同时有多条活动中断，应显式指定目标。

## 多条待处理的中断 {#multiple-pending-interrupts}

省略 `options.interruptId` 时，`respond()` 从**最新到最旧**遍历 `stream.getThread()?.interrupts`，恢复第一条还没有被此前的 `respond()` 调用处理过的中断。

协议列表同时包含根图和子图的中断。两类接口的区别是：React 的 `stream.interrupts` 会滤掉无需向用户呈现的无界面工具中断，协议列表保留它们。

| 接口 | 内容 | 用途 |
| -------------------------------- | --------------------------------------------------------------- | ------------------------------------- |
| `stream.interrupts` | 可向用户呈现的根图及子图中断，含 `id`、`value` 和相应命名空间 | 渲染人在回路界面 |
| `stream.getThread()?.interrupts` | 协议层的所有中断（`{ interruptId, payload, namespace }`） | 为 `respond()` 指定目标和命名空间 |

多条根图中断都在等待处理时，按 ID 指定：

```tsx
stream.interrupts.map((intr) => (
  <button
    key={intr.id}
    onClick={() => void stream.respond({ approved: true }, { interruptId: intr.id! })}
  >
    Approve {intr.id}
  </button>
));
```

## 子图中断与命名空间 {#subgraph-interrupts-and-namespace}

子智能体或嵌套图触发中断时，协议中的 `namespace` 元组**非空**，例如 `["task:research"]`。恢复时服务端会验证该元组。请从线程流中的中断条目读取 `namespace`，不要根据界面状态猜测：

```tsx
const thread = stream.getThread();

return (
  <>
    {thread?.interrupts.map((entry) => (
      <div key={entry.interruptId}>
        <p>{JSON.stringify(entry.payload)}</p>
        <button
          onClick={() =>
            void stream.respond(buildResponse(entry.payload), {
              interruptId: entry.interruptId,
              namespace: entry.namespace,
            })
          }
        >
          Resume
        </button>
      </div>
    ))}
  </>
);
```

可以像上面的示例一样显式传入 `interruptId` 和 `namespace`。固定版本也允许只传入 ID：SDK 会先从线程的协议中断中查找命名空间，再从界面中断快照中查找，只有都找不到时才回退到根命名空间（`[]`）。见 [SDK 的命名空间解析源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/controller.ts#L2784-L2805)。

## `respond(response, options?)` {#respondresponse-options}

签名：

```tsx
stream.respond(
  response: unknown,
  options?: {
    interruptId?: string;
    namespace?: string[];
    config?: { configurable?: Record<string, unknown>; [key: string]: unknown };
    metadata?: Record<string, unknown>;
  },
): Promise<void>;
```

| `options.interruptId` | 行为 |
| --------------------------- | ------------------------------------------------------------------------------------------- |
| 省略 | 选择 `getThread()?.interrupts` 中最新的未处理条目。只有一条中断待处理时可安全省略。 |
| 设置 `interruptId` | 恢复指定 ID 的中断。SDK 从当前快照查找对应的命名空间。 |
| `interruptId` 与 `namespace` | 在显式指定的命名空间中恢复该 ID 的中断，适用于调用方已取得准确命名空间时。 |

`options.config` / `options.metadata` 会并入用于恢复的运行，含义与传给 `submit()` 的 `config` / `metadata` 相同。

```tsx
// Single pending interrupt — omit target:
await stream.respond({ approved: true });

// Specific root interrupt:
await stream.respond({ approved: true }, { interruptId: myInterrupt.id! });

// Subgraph interrupt — namespace from getThread():
await stream.respond(
  { approved: true },
  { interruptId: entry.interruptId, namespace: entry.namespace },
);

// Resume carrying run config + metadata:
await stream.respond(
  { approved: true },
  {
    config: { configurable: { model: "gpt-4o" } },
    metadata: { source: "ui" },
  },
);
```

## `respondAll(responsesById, options?)` {#respondallresponsesbyid-options}

如果一次运行因**同一个检查点上的多条中断**而暂停，例如并行请求批准多个工具调用，应使用 `respondAll` 在一个命令中恢复。逐次调用 `respond()` 会失败：第一次恢复已启动新的运行，其余调用就没有处于中断状态的运行可供恢复。

```tsx
stream.respondAll(
  responsesById: Record<string, unknown>, // interruptId -> response payload
  options?: {
    config?: { configurable?: Record<string, unknown>; [key: string]: unknown };
    metadata?: Record<string, unknown>;
  },
): Promise<void>;
```

`responsesById` 将每个待处理的 `interruptId` 映射到各自的回复，不同中断可接收不同的负载。命名空间由内部从 `getThread()?.interrupts` 获取，只需提供 ID。`options.config` / `options.metadata` 会并入处理这批恢复请求的同一次运行。

```tsx
// Distinct payloads per interrupt:
await stream.respondAll({
  [interruptA.id]: { approved: true },
  [interruptB.id]: { approved: false },
});

// Same payload to every pending interrupt:
await stream.respondAll(
  Object.fromEntries(stream.interrupts.map((i) => [i.id!, { approved: true }])),
);
```

## 无界面工具 {#headless-tools}

在 Hook 上注册工具实现后，SDK 会用匹配处理函数的返回值自动恢复中断。过程对用户透明，界面无需展示这些工具中断：

```tsx
import { useStream } from "@langchain/react";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const getCurrentLocation = tool(async () => ({ latitude: 47.61, longitude: -122.33 }), {
  name: "get_current_location",
  description: "Get the user's current location",
  schema: z.object({}),
});

const stream = useStream({
  assistantId: "deep-agent",
  apiUrl: "http://localhost:2024",
  tools: [getCurrentLocation],
  onTool: (event) => {
    if (event.type === "error") console.error(event.error);
  },
});
```

> **版本说明：** 官方示例按原样保留，但固定版本的 [`ToolEvent` 源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L72-L79) 使用 `phase` 而非 `type`。运行上面的示例时，请将判断改为 `event.phase === "error"`。不要把这个字段与中断负载自身的 `type: "tool"` 混淆。

`onTool` 生命周期事件：

| `event.phase` | 说明 |
| ------------ | -------------------------------------------------- |
| `start` | SDK 找到了与中断匹配的已注册工具。 |
| `success` | 工具已返回结果，运行即将恢复。 |
| `error` | 工具抛出异常，SDK 会将错误告知服务端。 |

SDK 会自动去重。即使观察到同一条中断两次，例如在 `<StrictMode>` 下，也只调用一次工具。

## 底层辅助函数 {#lower-level-helpers}

对于自定义中断路由、后台工作进程或测试等组合场景，SDK 还导出了 [`flushPendingHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-react/flushPendingHeadlessToolInterrupts)、[`findHeadlessTool`](https://reference.langchain.com/javascript/langchain-react/findHeadlessTool)、[`handleHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-react/handleHeadlessToolInterrupt)、[`executeHeadlessTool`](https://reference.langchain.com/javascript/langchain-react/executeHeadlessTool)、[`headlessToolResumeCommand`](https://reference.langchain.com/javascript/langchain-react/headlessToolResumeCommand)、[`applyHeadlessToolResumeCommand`](https://reference.langchain.com/javascript/langchain-react/applyHeadlessToolResumeCommand)，以及用于识别和筛选的 [`isHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-react/isHeadlessToolInterrupt)、[`parseHeadlessToolInterruptPayload`](https://reference.langchain.com/javascript/langchain-react/parseHeadlessToolInterruptPayload) 和 [`filterOutHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-react/filterOutHeadlessToolInterrupts)。这些也是 `useStream` 处理 `tools` / `onTool` 时使用的底层接口。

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
