---
title: "@langchain/vue"
kind: "package"
source: "https://reference.langchain.com/javascript/langchain-vue"
descriptionZh: "面向 Deep Agents、LangChain 和 LangGraph 的 Vue SDK，提供流式数据、组合式函数和传输适配。"
status: "translated"
qualifiedName: "@langchain/vue"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/README.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# @langchain/vue

<span id="langchainvue"></span>

使用 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview)、[LangChain](https://docs.langchain.com/oss/javascript/langchain/overview) 和 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview) 构建 AI 应用的 Vue SDK。

这个包以 Vue Composition API 为核心，基于 v2 流式传输协议提供框架绑定。`useStream` 返回一个精简且始终可用的根句柄，提供 `values`、`messages`、`isLoading`、`error` 等字段。子智能体、子图、媒体、提交队列和每条消息的元数据都由按引用计数管理的 **`use*` 选择器**按命名空间提供，组件只需订阅实际消费的数据。

> **从 `0.x` 升级？** 选项、返回结构和传输方式的完整变化对照见 [`docs/v1-migration.md`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/v1-migration.md)。

## 主要特性 {#highlights}

- **原生支持 v2 流式传输协议。** 传输以会话为基础，重新挂载组件时会自动接入，无需再组合 `reconnectOnMount` 和 `joinStream`。
- **以 Composition API 为核心。** 响应式数据使用 `ShallowRef` 或 `ComputedRef`。作用域卸载时，由 `onScopeDispose` 自动清理。
- **基于选择器订阅。** 只有组件实际挂载了相应的选择器组合式函数，才会流式传输该命名空间内的子智能体、子图或媒体数据；卸载时释放订阅。
- **可辨识的传输选项。** 托管 Agent Server 和自定义适配器是同一个可辨识联合类型的两个分支，同时传入两类选项会导致编译错误。
- **从智能体品牌类型推断。** `useStream<typeof agent>()` 可从智能体品牌类型提取状态、工具调用和子智能体状态映射。
- **多模态媒体流。** 内置音频、图像、视频和文件的组装功能，可搭配 `<img>`、`<audio>` 和 `<video>` 使用。
- **支持 `<Suspense>`。** 通过 `hydrationPromise`，可以让 `async setup()` 等到初始数据加载完成。

## 安装 {#installation}

```bash
npm install @langchain/vue @langchain/core
```

**对等依赖：** `vue`（^3.4.0）、`@langchain/core`（^1.0.1）。

> **版本说明：** 上述范围是官方包概览中的原有表述。安装时请以对应版本的 [`package.json`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/package.json) 为准：本页源码版本的依赖声明为 `vue: ^3.0.0` 和 `@langchain/core: ^1.1.48`。

## 快速上手 {#quick-start}

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});

function onSubmit() {
  void stream.submit({ messages: [{ type: "human", content: "Hello!" }] });
}
</script>

<template>
  <div>
    <div v-for="(msg, i) in stream.messages" :key="msg.id ?? i">
      {{ typeof msg.content === "string" ? msg.content : JSON.stringify(msg.content) }}
    </div>

    <button :disabled="stream.isLoading" @click="onSubmit">
      Send
    </button>
  </div>
</template>
```

句柄中的响应式字段是 Vue ref（`ShallowRef` 或 `ComputedRef`）。在 `<script setup>` 中，用 `.value` 读取，例如 `stream.messages.value` 和 `stream.isLoading.value`。Vue 会在 `<template>` 中自动解包 ref，因此模板里可以直接用 `stream.messages` 和 `stream.isLoading`。

> **Vue 版本说明：** [`useStream` 的对应版本实现](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L717-L749) 返回的是普通对象，不会替你解包其中的 ref。 若和示例一样保留 `stream` 对象，在 `v-for` 和 `:disabled` 中应分别读取 `stream.messages.value` 与 `stream.isLoading.value`。也可把 `messages`、`isLoading` 解构为顶层变量，再让模板自动解包。详见 [Vue 模板中的 ref 解包规则](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#caveat-when-unwrapping-in-templates)。

## 文档 {#documentation}

深入指南位于 [`docs/`](https://github.com/langchain-ai/langgraphjs/tree/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs)：

- [API 参考](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/api-reference.md)：`useStream` 的选项和返回结构。
- [选择器](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/selectors.md)：以引用计数管理的读取接口，用于按命名空间或作用域读取数据。
- [传输方式](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/transports.md)：SSE、WebSocket 和自定义 `AgentServerAdapter` 实现。
- [自定义传输](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/custom-transport.md)：面向自己的后端实现 `AgentServerAdapter`，并详细介绍 [`examples/ui-react-transport`](https://github.com/langchain-ai/langgraphjs/tree/572657e381fdf5c421904169b0f8c7c54f7f68d4/examples/ui-react-transport) 示例。
- [中断与无界面工具](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/interrupts.md)：暂停运行、响应中断和注册浏览器端工具。
- [从消息分叉](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/forking.md)：配合 `useMessageMetadata` 和 `submit({ forkFrom })` 编辑或重试。
- [提交队列](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/submission-queue.md)：查看和取消排队的提交。
- [子智能体与子图](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/subagents.md)：通过限定作用域的选择器渲染各子智能体的消息、工具调用和状态。
- [多模态媒体](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/multimodal.md)：音频、图像、视频和文件流及内置播放器接口。
- [共享流](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/sharing-streams.md)：`provideStream`、`useStreamContext` 和 `LangChainPlugin` 的应用级默认值。
- [使用 Suspense 加载初始状态](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/suspense.md)：在 `async setup()` 中等待 `hydrationPromise`。
- [类型安全](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/type-safety.md)：品牌类型推断、泛型和导出的辅助类型。
- [测试](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/testing.md)：用模拟流或实际运行的开发服务器挂载组件。
- [从 0.x 迁移](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/docs/v1-migration.md)：选项、返回结构及传输类的完整变化对照。

## 在线演练场 {#playground}

想查看包含完整智能体界面的端到端示例，可以访问 [LangChain UI Playground](https://docs.langchain.com/playground)。

## 许可证 {#license}

MIT。

## 类 {#classes}

- [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter)：实现完整 Agent Server 协议的 HTTP 适配器，可为 useStream 提供 SSE 或 WebSocket 传输。
- [`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError)：媒体句柄在消息完成前发生故障时的结构化错误；可从 partialBytes 取得失败前已累计的数据。

## 函数 {#functions}

- [`executeHeadlessTool`](https://reference.langchain.com/javascript/langchain-vue/executeHeadlessTool)
- [`filterOutHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-vue/filterOutHeadlessToolInterrupts)：从面向用户的中断列表中剔除无界面工具的中断。
- [`findHeadlessTool`](https://reference.langchain.com/javascript/langchain-vue/findHeadlessTool)
- [`flushPendingHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-vue/flushPendingHeadlessToolInterrupts)：从 `values` 载荷中找出新出现的无界面工具中断，执行工具并恢复运行。
- [`handleHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/handleHeadlessToolInterrupt)
- [`headlessToolResumeCommand`](https://reference.langchain.com/javascript/langchain-vue/headlessToolResumeCommand)
- [`isHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/isHeadlessToolInterrupt)
- [`parseHeadlessToolInterruptPayload`](https://reference.langchain.com/javascript/langchain-vue/parseHeadlessToolInterruptPayload)：解析图中无界面工具中断的 `value`。
- [`provideStream`](https://reference.langchain.com/javascript/langchain-vue/provideStream)：创建共享的 useStream 实例，通过 Vue 的 provide 和 inject 将它提供给后代组件。
- [`useAudio`](https://reference.langchain.com/javascript/langchain-vue/useAudio)：订阅指定作用域的音频流，可实时读取已累积的字节，收到消息完成事件后得到最终媒体数据。
- [`useAudioPlayer`](https://reference.langchain.com/javascript/langchain-vue/useAudioPlayer)：为音频句柄提供渐进式播放，无论使用流式 PCM 还是容器格式，调用方式相同。
- [`useChannel`](https://reference.langchain.com/javascript/langchain-vue/useChannel)
- [`useChannelEffect`](https://reference.langchain.com/javascript/langchain-vue/useChannelEffect)：逐条调用事件回调以处理副作用，不返回响应式缓冲区，适合日志与分析等用途。
- [`useExtension`](https://reference.langchain.com/javascript/langchain-vue/useExtension)：读取目标命名空间中指定流扩展的最新载荷，并可跨连续运行保持订阅。
- [`useFiles`](https://reference.langchain.com/javascript/langchain-vue/useFiles)：订阅指定作用域的文件流，可用 useMediaURL 获取下载地址。
- [`useImages`](https://reference.langchain.com/javascript/langchain-vue/useImages)：订阅指定作用域的图像流，可用 useMediaURL 获取图像地址。
- [`useMediaURL`](https://reference.langchain.com/javascript/langchain-vue/useMediaURL)：从媒体句柄解析可供播放器、图像或下载链接使用的响应式 URL；尚未就绪时为 undefined。
- [`useMessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/useMessageMetadata)：按消息 ID 读取元数据，例如该消息首次出现时所在的检查点 parentCheckpointId，适用于分叉或编辑。
- [`useMessages`](https://reference.langchain.com/javascript/langchain-vue/useMessages)：订阅指定作用域的消息流。根作用域直接读取 stream.messages；非根命名空间按引用计数订阅。
- [`useProjection`](https://reference.langchain.com/javascript/langchain-vue/useProjection)：将 ChannelRegistry.acquire 接到 Vue 的响应式系统和作用域生命周期。
- [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream)：将原生支持 v2 流协议的运行时绑定到 Vue Composition API。投影使用 Vue ref，模板可自动解包，脚本可交给 computed 或 watch。
- [`useStreamContext`](https://reference.langchain.com/javascript/langchain-vue/useStreamContext)：从最近一个调用过 provideStream() 的祖先组件读取共享流实例。若祖先未提供流，则抛出异常。
- [`useSubmissionQueue`](https://reference.langchain.com/javascript/langchain-vue/useSubmissionQueue)
- [`useToolCalls`](https://reference.langchain.com/javascript/langchain-vue/useToolCalls)：订阅指定作用域的工具调用流。目标和生命周期与 useMessages 一致；根作用域直接返回 stream.toolCalls。
- [`useValues`](https://reference.langchain.com/javascript/langchain-vue/useValues)：订阅局部状态流。未指定目标时直接读取根投影 stream.values。
- [`useVideo`](https://reference.langchain.com/javascript/langchain-vue/useVideo)：订阅指定作用域的视频流，可用 useMediaURL 获取视频地址。
- [`useVideoPlayer`](https://reference.langchain.com/javascript/langchain-vue/useVideoPlayer)：把视频句柄绑定到调用方提供的 video 元素，支持传入元素、ref 或 getter。

## 接口 {#interfaces}

- [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter)：TransportAdapter 在 v1 中公开使用的新名称；涵盖完整 Agent Server 协议，并可选择提供高层功能。
- [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-vue/AssembledToolCall)：供框架绑定使用的响应式工具调用句柄，组装器在收到事件时更新状态、错误与输出。
- [`AudioMedia`](https://reference.langchain.com/javascript/langchain-vue/AudioMedia)：MediaAssembler 返回的音频句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle)：useAudioPlayer 返回的播放控制和实时状态。状态是 Vue ref，控制方法是普通函数。
- [`FileMedia`](https://reference.langchain.com/javascript/langchain-vue/FileMedia)：MediaAssembler 返回的文件句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`FlushPendingHeadlessToolInterruptsOptions`](https://reference.langchain.com/javascript/langchain-vue/FlushPendingHeadlessToolInterruptsOptions)
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-vue/HeadlessToolImplementation)：headlessTool.implement(...) 返回的客户端实现。
- [`HeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/HeadlessToolInterrupt)：由仅提供模式的无界面 tool({ ... }) 重载发出的中断载荷；可归一化 JavaScript 的 toolCall 与 Python 的 tool_call。
- [`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapterOptions)
- [`ImageMedia`](https://reference.langchain.com/javascript/langchain-vue/ImageMedia)：MediaAssembler 返回的图像句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`LangChainPluginOptions`](https://reference.langchain.com/javascript/langchain-vue/LangChainPluginOptions)：LangChain Vue 插件的配置选项，为 useStream 设置自动采用的默认值。
- [`MediaBase`](https://reference.langchain.com/javascript/langchain-vue/MediaBase)：MediaAssembler 返回的所有媒体句柄共有的接口，可在所属消息传输时实时读取收到的数据。
- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/MessageMetadata)：按消息 ID 记录的元数据，通过 useMessageMetadata(stream, messageId) 提供给应用。
- [`StreamStopOptions`](https://reference.langchain.com/javascript/langchain-vue/StreamStopOptions)：StreamController.stop 和框架 stop() 的选项。
- [`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions)
- [`SubagentDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubagentDiscoverySnapshot)：线程内子智能体的轻量发现记录，由根订阅的 tools 和 lifecycle 通道填充；内容投影按需打开。
- [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubgraphDiscoverySnapshot)：线程内子图的轻量发现记录。
- [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueEntry)：一项排队等待派发的提交。
- [`ThreadStream`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream)：特定线程协议连接的高层封装。线程由检查点持久化，连接则是临时的。
- [`ToolEvent`](https://reference.langchain.com/javascript/langchain-vue/ToolEvent)
- [`UseAudioPlayerOptions`](https://reference.langchain.com/javascript/langchain-vue/UseAudioPlayerOptions)：useAudioPlayer 的配置选项。
- [`UseChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-vue/UseChannelEffectOptions)：useChannelEffect 的配置，在投影选项上增加逐事件回调、可选的错误处理、响应式目标和启用开关。
- [`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn)：Vue 绑定中的 useStream 返回类型；响应式投影遵循 Vue 的引用约定。
- [`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn)：提交队列的响应式访问接口。已有运行进行时，用 multitaskStrategy: "enqueue" 提交会向队列添加条目。多次调用共享响应式引用。
- [`UseVideoPlayerOptions`](https://reference.langchain.com/javascript/langchain-vue/UseVideoPlayerOptions)：useVideoPlayer 的配置选项。
- [`VideoMedia`](https://reference.langchain.com/javascript/langchain-vue/VideoMedia)：MediaAssembler 返回的视频句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle)：useVideoPlayer 返回的播放控制和实时状态，与 AudioPlayerHandle 的共有部分使用同样的结构。

## 类型别名 {#types}

- [`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-vue/AgentServerOptions)
- [`AnyHeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-vue/AnyHeadlessToolImplementation)
- [`AnyMediaHandle`](https://reference.langchain.com/javascript/langchain-vue/AnyMediaHandle)
- [`AnyStream`](https://reference.langchain.com/javascript/langchain-vue/AnyStream)：擦除具体状态类型的流句柄，适用于只向选择器转交流而不直接读取 values 的辅助函数与包装组件，对应 React 的 AnyStream。
- [`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-vue/CustomAdapterOptions)
- [`DefaultToolCall`](https://reference.langchain.com/javascript/langchain-vue/DefaultToolCall)：没有具体工具定义时使用的默认工具调用类型。
- [`InferStateType`](https://reference.langchain.com/javascript/langchain-vue/InferStateType)：从智能体、图或直接提供的状态类型推断状态。按约定识别智能体和已编译图等不同输入。
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-vue/InferSubagentStates)：从 DeepAgent 推断由子智能体名称到状态类型的映射。其他输入则返回 DefaultSubagentStates。
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-vue/InferToolCalls)：按智能体品牌类型或 LangChain 工具数组推断 AssembledToolCall 的可辨识联合类型；无法推断时使用无具体类型的默认句柄。
- [`MediaAssemblyErrorKind`](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyErrorKind)：媒体句柄提前失败的类型，例如上游消息报错、传输关闭或 URL 请求失败。
- [`MediaBlockType`](https://reference.langchain.com/javascript/langchain-vue/MediaBlockType)：媒体组装器可重新组装为句柄的内容块类型。
- [`MessageMetadataMap`](https://reference.langchain.com/javascript/langchain-vue/MessageMetadataMap)：MessageMetadataTracker.store 暴露的只读映射。
- [`OnToolCallback`](https://reference.langchain.com/javascript/langchain-vue/OnToolCallback)
- [`PlayerStatus`](https://reference.langchain.com/javascript/langchain-vue/PlayerStatus)：useAudioPlayer 和 useVideoPlayer 返回的播放器生命周期状态。
- [`SelectorTarget`](https://reference.langchain.com/javascript/langchain-vue/SelectorTarget)：选择器可读取的目标，包括根命名空间、子智能体、子图或显式命名空间。
- [`SubmissionQueueSnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueSnapshot)：队列的只读快照，由队列存储直接提供。调用方不应修改此数组。
- [`ToolCallFromTool`](https://reference.langchain.com/javascript/langchain-vue/ToolCallFromTool)：从单个 LangChain 工具推断流式 AssembledToolCall 句柄。
- [`ToolCallsFromTools`](https://reference.langchain.com/javascript/langchain-vue/ToolCallsFromTools)：从一组工具推断工具调用的联合类型，支持用 @langchain/core/tools 的 tool() 创建的工具。
- [`ToolCallState`](https://reference.langchain.com/javascript/langchain-vue/ToolCallState)：工具调用的生命周期状态：pending 等待结果，completed 表示执行成功，error 表示执行失败（result.status === "error"）。
- [`ToolCallStatus`](https://reference.langchain.com/javascript/langchain-vue/ToolCallStatus)：单次工具调用的高层结果状态。
- [`ToolCallWithResult`](https://reference.langchain.com/javascript/langchain-vue/ToolCallWithResult)：将工具调用与其结果配对，便于在界面上同时呈现两者。
- [`UseStreamOptions`](https://reference.langchain.com/javascript/langchain-vue/UseStreamOptions)
- [`UseStreamResult`](https://reference.langchain.com/javascript/langchain-vue/UseStreamResult)：完整解析后的流句柄类型的便捷别名。
- [`VueReactiveOptions`](https://reference.langchain.com/javascript/langchain-vue/VueReactiveOptions)：将特定 Vue 选项转换为 MaybeRefOrGetter，使 assistantId、apiUrl 和 threadId 等可接收普通值、Vue ref 或 getter。
- [`WidenUpdateMessages`](https://reference.langchain.com/javascript/langchain-vue/WidenUpdateMessages)：扩宽更新类型，使 messages 也接受 @langchain/core 的单个 BaseMessage 实例或实例数组。
