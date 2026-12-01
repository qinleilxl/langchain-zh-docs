---
title: "选择器"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-react/selectors"
descriptionZh: "按命名空间读取根投影、子智能体状态、自定义流事件及媒体。"
status: "translated"
qualifiedName: "@langchain/react/选择器"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/docs/selectors.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# 选择器

> `@langchain/react`

根 `useStream` Hook 提供始终启用的投影（`values`、`messages`、`toolCalls`、`interrupts`、`error`、`isLoading` 及发现映射）。其他数据由**配套选择器 Hook** 提供，包括限定范围的子智能体状态、消息元数据、提交队列、原始通道及媒体。

第一个使用某个选择器 Hook 的组件挂载时，Hook 会打开一个**按引用计数管理的订阅**；最后一个使用者卸载后释放它。根调用不指定目标，直接读取已挂载的根投影，无额外订阅开销。

## 如何指定目标 {#how-targeting-works}

所有可限定范围的选择器都接受 `target` 参数。可传入：

- **`undefined`**（或省略）：根命名空间，无额外读取开销。
- **`SubagentDiscoverySnapshot`**：由 `stream.subagents.values()` 提供。
- **`SubgraphDiscoverySnapshot`**：由 `stream.subgraphs` 或 `stream.subgraphsByNode` 提供。
- **`{ namespace: string[] }`**（或原始的 `string[]`）：显式指定命名空间，可用于自定义路由。

订阅在挂载时建立，并在给定 `(channel, namespace)` 组合的最后一个使用者卸载时关闭。不渲染某个子智能体内容的组件不会产生该子智能体的传输流量。

## Hook 列表 {#full-hook-list}

| Hook | 返回值 | 用途 |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------- |
| [`useValues(stream, target?)`](https://reference.langchain.com/javascript/langchain-react/useValues)                        | `StateType` (root) / `T \| undefined` (scoped)                   | 任意状态或限定范围的快照。 |
| [`useMessages(stream, target?)`](https://reference.langchain.com/javascript/langchain-react/useMessages)                    | `BaseMessage[]`                                                  | 根消息流或限定范围的消息流。 |
| [`useToolCalls(stream, target?)`](https://reference.langchain.com/javascript/langchain-react/useToolCalls)                  | `AssembledToolCall[]`                                            | 工具调用流，每次调用都有自己的 `status`。 |
| [`useMessageMetadata(stream, msgId)`](https://reference.langchain.com/javascript/langchain-react/useMessageMetadata)        | `{ parentCheckpointId } \| undefined`                            | 用于分叉或编辑流程，参见[从检查点分叉并编辑](https://reference.langchain.com/javascript/langchain-react/fork-from-checkpoint)。 |
| [`useSubmissionQueue(stream)`](https://reference.langchain.com/javascript/langchain-react/useSubmissionQueue)               | `{ entries, size, cancel, clear }`                               | 响应式的客户端提交队列，参见[提交队列](https://reference.langchain.com/javascript/langchain-react/submission-queue)。 |
| [`useExtension(stream, name, target?)`](https://reference.langchain.com/javascript/langchain-react/useExtension)            | `T \| undefined`                                                 | 读取名为 `custom:<name>` 的扩展。 |
| [`useChannel(stream, channels, target?, options?)`](https://reference.langchain.com/javascript/langchain-react/useChannel)  | `Event[]`                                                        | 直接访问底层原始事件的备用接口。 |
| [`useChannelEffect(...)`](https://reference.langchain.com/javascript/langchain-react/useChannelEffect)                      | `void`                                                           | 对每个事件执行副作用，例如埋点或日志。 |
| `useAudio` / `useImages` / `useVideo` / `useFiles`                      | `AudioMedia[]` / `ImageMedia[]` / `VideoMedia[]` / `FileMedia[]` | 组装后的多模态流，参见[多模态媒体](https://reference.langchain.com/javascript/langchain-react/multimodal)。 |
| `useMediaURL(handle)`                                                   | `string \| undefined`                                            | 将媒体句柄转换为 `<img/audio/video src>` 可使用的 URL。 |
| `useAudioPlayer(handle, options?)` / `useVideoPlayer(handle, options?)` | 播放器句柄                                                   | 基于媒体 Hook 提供的常用播放操作。 |

## 根投影与限定范围的投影示例 {#root-vs-scoped-example}

```tsx
import {
  useStream,
  useMessages,
  useToolCalls,
  useValues,
  type AnyStream,
  type SubagentDiscoverySnapshot,
} from "@langchain/react";

function Chat() {
  const stream = useStream({ assistantId: "agent", apiUrl: "/api" });

  // Root projections — identical to `stream.messages` / `stream.values`.
  // These calls are free: no new subscription is opened.
  const rootMessages = useMessages(stream);
  const rootValues = useValues(stream);

  return (
    <>
      <ThreadView messages={rootMessages} />
      {[...stream.subagents.values()].map((s) => (
        <SubagentCard key={s.id} stream={stream} subagent={s} />
      ))}
    </>
  );
}

function SubagentCard({
  stream,
  subagent,
}: {
  stream: AnyStream;
  subagent: SubagentDiscoverySnapshot;
}) {
  // Scoped: opens a namespaced subscription for this subagent only.
  const messages = useMessages(stream, subagent);
  const toolCalls = useToolCalls(stream, subagent);
  const values = useValues<ResearcherState>(stream, subagent);

  return (
    <section>
      <header>
        {subagent.name} — {subagent.status}
      </header>
      {messages.map((m) => (
        <Bubble key={m.id} msg={m} />
      ))}
    </section>
  );
}
```

## `useMessageMetadata` {#usemessagemetadata}

返回 `{ parentCheckpointId }`，加载期间返回 `undefined`。可用它实现分叉或编辑界面：

```tsx
import { useMessageMetadata } from "@langchain/react";

function EditButton({ stream, message }) {
  const metadata = useMessageMetadata(stream, message.id);

  return (
    <button
      disabled={!metadata?.parentCheckpointId}
      onClick={() => {
        const forkFrom = metadata?.parentCheckpointId;
        if (!forkFrom) return;
        void stream.submit({ messages: [new HumanMessage("...revised prompt...")] }, { forkFrom });
      }}
    >
      Edit from here
    </button>
  );
}
```

完整流程参见[从检查点分叉并编辑](https://reference.langchain.com/javascript/langchain-react/fork-from-checkpoint)。

## `useChannel` {#usechannel}

当需要直接访问原始协议事件流时，可订阅一个或多个通道，以数组形式取得已缓冲的事件：

```tsx
const events = useChannel(stream, ["values", "updates"]);
```

传入 `target`（子智能体、子图或 `{ namespace }`）可限定范围。适合实现 `useValues` 或 `useMessages` 无法表达的自定义 reducer。

## `useChannelEffect` {#usechanneleffect}

[`useChannelEffect`](https://reference.langchain.com/javascript/langchain-react/useChannelEffect) 是配套 `useChannel` 的副作用 Hook。需要渲染事件时用 `useChannel`；如果想在不重新渲染的情况下响应每个事件，例如埋点、日志、计数或后台写入，则使用 `useChannelEffect`：

```tsx
import { useChannelEffect } from "@langchain/react";

useChannelEffect(stream, ["lifecycle", "tools"], {
  replay: false,
  onEvent(event) {
    sendAnalytics(event);
  },
  onError(error) {
    logger.error(error);
  },
});
```

在 v1 中，此 Hook 取代旧版 `onLangChainEvent` 和 `onCustomEvent` 回调，让副作用远离渲染过程，并限定在需要处理的通道内。完整的回调迁移方法见[迁移指南](https://reference.langchain.com/javascript/langchain-react/migration)。

选项：

| 选项 | 默认值 | 说明 |
| ------------ | ------- | ------------------------------------------------------------------------------------------------- |
| `onEvent`    | —       | 必填。挂载期间每观察到一个事件就调用一次。 |
| `onError`    | —       | 当 `onEvent` 抛出错误时调用。省略时会尽力继续处理，忽略 `onEvent` 抛出的错误。 |
| `target` | 根命名空间 | 将范围限定为一个子智能体、子图或 `{ namespace }`。 |
| `enabled`    | `true`  | 启用或关闭订阅。切换为 `false` 可暂停投递，例如用户正在查看另一个视图时。 |
| `replay`     | `false` | 是否处理重放的历史事件。默认只处理实时事件，与 `useChannel` 的默认行为相反。 |
| `bufferSize` | `4096`  | 转发给底层投影。 |

使用说明：

- `onEvent` 和 `onError` 从 ref 读取，因此每次渲染传入新的内联闭包不会重新订阅。
- 此订阅与匹配的 `useChannel` 调用按引用计数共用，因此每组通道只有一个服务端订阅。
- 默认不会重新投递 Hook 挂载前已缓冲的事件，以免较晚挂载时重复统计历史事件。

## `useExtension` {#useextension}

将单个自定义扩展（线路协议上的 `custom:<name>` 通道）读取为响应式快照：

```tsx
const telemetry = useExtension<Telemetry>(stream, "telemetry");
```

> **可运行示例：** [流式处理示例集](https://github.com/langchain-ai/streaming-cookbook)的 [`a2ui`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/a2ui) 应用通过 `useExtension(stream, "a2ui")` 驱动生成式界面；`streaming` 包中的 `custom-transformer:*` 脚本展示了服务端用法。

## `useProjection`：构建自己的选择器 {#useprojection--building-your-own-selector}

每个内置选择器都基于底层 Hook [`useProjection`](https://reference.langchain.com/javascript/langchain-react/useProjection) 构建。只有需要内置 Hook 无法表达的自定义投影时才使用它。它从流的通道注册表获取一个按引用计数管理的投影，并通过 `useSyncExternalStore` 订阅其存储：

```tsx
import { useProjection } from "@langchain/react";
import { STREAM_CONTROLLER } from "@langchain/react"; // low-level access key
import { valuesProjection } from "@langchain/langgraph-sdk/stream";

function useScoredValues<T>(stream: AnyStream, namespace: readonly string[]) {
  const registry = stream[STREAM_CONTROLLER].registry;
  return useProjection<T | undefined>(
    registry,
    () => valuesProjection<T>(namespace, "messages"),
    `values|${namespace.join(">")}`,
    undefined,
  );
}
```

首次渲染时，effect 尚未运行，会返回 `initialValue`。后续渲染从已取得的存储中读取。给定 `key` 的最后一个使用者卸载后，底层服务端订阅会自动释放。大多数应用应优先使用 `useValues`、`useMessages`、`useToolCalls` 或 `useChannel`。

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
