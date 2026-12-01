---
title: "@langchain/react"
kind: "package"
source: "https://reference.langchain.com/javascript/langchain-react"
descriptionZh: "面向 Deep Agents、LangChain 和 LangGraph 的 React SDK，提供流式数据、选择器及传输适配。"
status: "translated"
qualifiedName: "@langchain/react"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/README.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# @langchain/react

<span id="langchainreact"></span>

使用 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview)、[LangChain](https://docs.langchain.com/oss/javascript/langchain/overview) 和 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview) 构建 AI 应用的 React SDK。

`@langchain/react` v1 提供原生支持 v2 流式传输协议的 `useStream`，以及一组配套的选择器 Hook。根 Hook 始终提供线程状态、消息、工具调用和中断。选择器 Hook 则按引用计数订阅不必在每个视图都读取的数据，例如各子智能体的消息、媒体流、提交队列、消息元数据和原始通道。

## 主要特性 {#highlights}

- **原生支持 v2 流式传输协议。** 以会话为基础，组件重新挂载时会自动接入，无需再组合使用 `reconnectOnMount` 和 `joinStream`。
- **通过选择器订阅。** 组件只有在挂载相应的选择器 Hook 时才会流式接收指定命名空间中的数据，例如子智能体、子图和媒体；组件卸载时释放订阅。
- **始终启用的根投影。** 根流实时提供 `values`、`messages`、`toolCalls` 和 `interrupts`，无需支付额外订阅开销。
- **根据智能体品牌类型推断。** `useStream<typeof agent>()` 从智能体品牌类型提取状态、工具调用和子智能体状态映射。
- **可判别的传输选项。** 托管 Agent Server 和自定义适配器是一个可判别联合类型的两个分支。混用两个分支的参数会导致编译错误。
- **多模态媒体流。** 内置对音频、图片、视频和文件的组装支持。
- **接入 Suspense。** `useSuspenseStream` 将初始状态恢复交给 `<Suspense>`，非流式错误交由错误边界处理。

## 安装 {#installation}

```bash
npm install @langchain/react @langchain/core
```

**对等依赖：** `react`（^18 || ^19）、`@langchain/core`（^1.1.27）。

## 快速入门 {#quick-start}

```tsx
import { useStream } from "@langchain/react";

function Chat() {
  const { messages, submit, isLoading } = useStream({
    assistantId: "agent",
    apiUrl: "http://localhost:2024",
  });

  return (
    <div>
      {messages.map((msg, i) => (
        <div key={msg.id ?? i}>{String(msg.content)}</div>
      ))}

      <button
        disabled={isLoading}
        onClick={() =>
          void submit({
            messages: [{ type: "human", content: "Hello!" }],
          })
        }
      >
        Send
      </button>
    </div>
  );
}
```

## 工作原理 {#mental-model}

`@langchain/react` v1 的接口分为两层：

1. **根 Hook（`useStream`）。** 管理线程生命周期和传输，并始终提供一组投影：`values`、`messages`、`toolCalls`、`interrupts`、`error`、`isLoading` 和发现映射。每个线程只挂载一次。
2. **配套的选择器 Hook。** 第一个使用它的组件挂载时建立按引用计数管理的订阅，最后一个使用者卸载时释放订阅。用它读取特定命名空间、子智能体、子图、消息、扩展通道或媒体流。

```tsx
import {
  useStream,
  useMessages,
  useToolCalls,
  useSubmissionQueue,
} from "@langchain/react";

function Chat() {
  const stream = useStream({ assistantId: "agent", apiUrl: "/api" });

  // Root: free reads, no new subscription.
  const messages = useMessages(stream); // same as stream.messages

  // Scoped: opens a namespaced subscription on mount.
  const queue = useSubmissionQueue(stream);
}
```

## 文档 {#documentation}

详细指南见[源码文档目录](https://github.com/langchain-ai/langgraphjs/tree/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/docs/)。大多数应用可以先读这两篇：

- **[`useStream`](https://reference.langchain.com/javascript/langchain-react/use-stream)**：选项、返回结构、`submit()`、`stop()`、`respond()` 和 `hydrationPromise`。
- **[配套的选择器 Hook](https://reference.langchain.com/javascript/langchain-react/selectors)**：`useValues`、`useMessages`、`useToolCalls`、`useMessageMetadata`、`useChannel`、`useExtension` 等。

按功能查阅：

- **[传输方式](https://reference.langchain.com/javascript/langchain-react/transports)**：SSE、WebSocket、`HttpAgentServerAdapter` 和自定义 `AgentServerAdapter`。
- **[自定义传输](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/docs/custom-transport.md)**：为自己的后端实现 `AgentServerAdapter`，并逐步讲解 [`examples/ui-react-transport`](https://github.com/langchain-ai/langgraphjs/tree/572657e381fdf5c421904169b0f8c7c54f7f68d4/examples/ui-react-transport) 示例。
- **[中断与无界面工具](https://reference.langchain.com/javascript/langchain-react/interrupts)**：暂停运行、`respond()` 以及 `tools` 与 `onTool`。
- **[从检查点分叉并编辑](https://reference.langchain.com/javascript/langchain-react/fork-from-checkpoint)**：`useMessageMetadata` 与 `submit({ forkFrom })`。
- **[提交队列](https://reference.langchain.com/javascript/langchain-react/submission-queue)**：`multitaskStrategy: "enqueue"` 与 `useSubmissionQueue`。
- **[子智能体与子图](https://reference.langchain.com/javascript/langchain-react/subagents)**：发现映射与限定范围的选择器订阅。
- **[多模态媒体](https://reference.langchain.com/javascript/langchain-react/multimodal)**：`useAudio`、`useImages`、`useVideo`、`useFiles`、`useMediaURL` 及播放器。
- **[`useSuspenseStream`](https://reference.langchain.com/javascript/langchain-react/suspense)**：接入 Suspense 和错误边界。
- **[`StreamProvider` / `useStreamContext`](https://reference.langchain.com/javascript/langchain-react/context)**：在组件子树中共享同一个流。
- **[类型安全](https://reference.langchain.com/javascript/langchain-react/type-safety)**：从智能体品牌类型推断、逐层传递属性和类型辅助工具。

## 从 v0 迁移到 v1 {#migrating-from-v0-to-v1}

`useStream` 的导入名称不变，但返回结构、选项集合和协议语义都有调整。大多数聊天应用可以在不到一小时内完成迁移，具体变更和逐行对照见[完整迁移指南](https://reference.langchain.com/javascript/langchain-react/migration)。

`@langchain/react` **不再重新导出**旧版类型别名（`UseStream`、`UseSuspenseStream`、`UseStreamOptions`、`UseStreamTransport`、`QueueEntry`、`GetToolCallsType`、`SubagentStream` 等）或旧版 `FetchStreamTransport` 类。仍使用旧接口的应用在迁移期间，可以直接从 `@langchain/langgraph-sdk/ui` 导入。

## 在线演练场 {#playground}

要查看带完整智能体界面的端到端示例，请访问 [LangChain UI Playground](https://docs.langchain.com/playground)。

## 许可 {#license}

[MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE)。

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
