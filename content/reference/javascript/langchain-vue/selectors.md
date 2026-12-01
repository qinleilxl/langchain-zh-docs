---
title: "选择器"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/selectors"
descriptionZh: "使用按引用计数的组合式函数读取根投影或指定命名空间的流数据。"
status: "translated"
qualifiedName: "@langchain/vue/selectors"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 选择器

> `@langchain/vue`

根 [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream) 句柄提供始终可用的投影，包括 `values`、`messages`、`toolCalls`、`interrupts`、`error`、`isLoading` 和发现映射。限定到某个子智能体、子图或命名空间的数据由配套的选择器组合式函数提供。

选择器**按引用计数**管理订阅：第一个调用方建立订阅，最后一个使用方的 Vue 作用域销毁时关闭订阅。不传目标时，调用直接读取已经挂载的根投影，无须建立额外订阅。

## 如何指定目标 {#how-targeting-works}

所有有作用域的选择器都接受 `target` 参数。有效目标包括：

- **`undefined`**（或不传）：读取根命名空间，不产生额外订阅。
- **`SubagentDiscoverySnapshot`**：例如从 `stream.subagents.value.values()` 获得的快照。
- **`SubgraphDiscoverySnapshot`**：例如 `stream.subgraphs` 或 `stream.subgraphsByNode` 提供的快照。
- **`{ namespace: string[] }`**（或直接传入 `string[]`）：显式指定命名空间，用于自定义路由。
- **返回上述任一值的 `ref`、`computed` 或 getter**：目标变化时，投影会自动重新绑定。

订阅在组件挂载时开启，相同 `(channel, namespace)` 的最后一个使用方卸载时关闭。不渲染某个子智能体内容的组件，不会为它产生网络流量。

## 完整的组合式函数列表 {#full-composable-list}

| 组合式函数 | 返回值 | 用途 |
| --- | --- | --- |
| [`useValues(stream, target?)`](https://reference.langchain.com/javascript/langchain-vue/useValues) | `StateType`（根）或 `T \| undefined`（指定作用域） | 任意状态或指定作用域的快照。 |
| [`useMessages(stream, target?)`](https://reference.langchain.com/javascript/langchain-vue/useMessages) | `BaseMessage[]` | 根或指定作用域的消息流。 |
| [`useToolCalls(stream, target?)`](https://reference.langchain.com/javascript/langchain-vue/useToolCalls) | `AssembledToolCall[]` | 工具调用流，含每个调用的 `status`。 |
| [`useMessageMetadata(stream, msgId)`](https://reference.langchain.com/javascript/langchain-vue/useMessageMetadata) | `ComputedRef<{ parentCheckpointId } \| undefined>` | 支持分叉和编辑流程。 |
| [`useSubmissionQueue(stream)`](https://reference.langchain.com/javascript/langchain-vue/useSubmissionQueue) | `{ entries, size, cancel, clear }` | 响应式的客户端提交队列。 |
| [`useExtension(stream, name, target?)`](https://reference.langchain.com/javascript/langchain-vue/useExtension) | `T \| undefined` | 读取指定名称的 `custom:<name>` 扩展。 |
| [`useChannel(stream, channels, target?, options?)`](https://reference.langchain.com/javascript/langchain-vue/useChannel) | `Event[]` | 直接访问低层原始事件，为渲染保留事件缓冲区。 |
| [`useChannelEffect(stream, channels, options)`](https://reference.langchain.com/javascript/langchain-vue/useChannelEffect) | `void` | 对每条事件执行分析等副作用，无须重新渲染。 |
| `useAudio` / `useImages` / `useVideo` / `useFiles` | `AudioMedia[]` / `ImageMedia[]` / `VideoMedia[]` / `FileMedia[]` | 已组装的多模态流。参见**多模态**。 |
| `useMediaURL(handle)` | `string \| undefined` | 将媒体句柄转换为可用于 `<img>`、`<audio>` 或 `<video>` 的 `src`。 |
| `useAudioPlayer(handle, options?)` / `useVideoPlayer(handle, options?)` | 播放器句柄 | 基于媒体组合式函数封装的播放辅助接口。 |

> **版本说明：** 上表描述便于读取的值；在脚本中，多数组合式函数实际返回 Vue ref，需按各函数签名通过 `.value` 获取值。

## 根投影与指定作用域的示例 {#root-vs-scoped-example}

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useStream, useMessages, useValues } from "@langchain/vue";

const stream = useStream({ assistantId: "agent", apiUrl: "/api" });

// Root projections — identical to `stream.messages` / `stream.values`.
// These calls are free: no new subscription is opened.
const rootMessages = useMessages(stream);
const rootValues = useValues(stream);

// Selector composables return refs in script.
const latestMessage = computed(() => rootMessages.value.at(-1));
const hasValues = computed(() => rootValues.value != null);
</script>

<template>
  <ThreadView :messages="rootMessages" />
  <SubagentCard
    v-for="subagent in [...stream.subagents.value.values()]"
    :key="subagent.id"
    :stream="stream"
    :subagent="subagent"
  />
</template>
```

读取指定作用域的数据时，组件会在挂载时开启相应命名空间的订阅。完整的组件示例见[**子智能体**](https://reference.langchain.com/javascript/langchain-vue/subagents)。

## `useMessageMetadata` {#usemessagemetadata}

返回 `{ parentCheckpointId }`，加载期间返回 `undefined`。可用于实现分叉或编辑界面：

```vue
<script setup lang="ts">
import { HumanMessage, type BaseMessage } from "@langchain/core/messages";
import { useMessageMetadata, type AnyStream } from "@langchain/vue";

const props = defineProps<{ stream: AnyStream; message: BaseMessage }>();
const metadata = useMessageMetadata(props.stream, () => props.message.id);

function edit() {
  const forkFrom = metadata.value?.parentCheckpointId;
  if (!forkFrom) return;
  void props.stream.submit({ messages: [new HumanMessage("...revised prompt...")] }, { forkFrom });
}
</script>

<template>
  <button :disabled="!metadata?.parentCheckpointId" @click="edit">Edit from here</button>
</template>
```

完整流程见**从检查点分叉和编辑**。

## `useChannel` {#usechannel}

直接访问原始协议事件流。订阅一个或多个通道，并以数组形式读取缓冲的事件：

```ts
const events = useChannel(stream, ["values", "updates"]);
```

传入 `target`（子智能体、子图或 `{ namespace }`）即可限定作用域。如果自定义归约逻辑无法由 `useValues` 或 `useMessages` 表达，可以使用此方式。

## `useExtension` {#useextension}

将一个自定义扩展（协议层的 `custom:<name>` 通道）读取为响应式快照：

```ts
const telemetry = useExtension<Telemetry>(stream, "telemetry");
```

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)中的 [`a2ui`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/a2ui) 应用使用 `useExtension(stream, "a2ui")` 驱动生成式界面。`streaming` 包的 `custom-transformer:*` 脚本展示了对应的服务端实现。

## 通过 `useChannelEffect` 处理逐条事件的副作用 {#per-event-side-effects-via-usechanneleffect}

[`useChannel`](https://reference.langchain.com/javascript/langchain-vue/useChannel) 适合需要在界面上渲染的事件。如果想逐条处理事件，例如记录日志或发送分析数据，请使用 [`useChannelEffect`](https://reference.langchain.com/javascript/langchain-vue/useChannelEffect)。它会为每条事件调用一次 `onEvent`，且没有返回值，因此不会触发组件重新渲染：

```vue
<script setup lang="ts">
import { useChannelEffect } from "@langchain/vue";

useChannelEffect(stream, ["lifecycle", "tools"], {
  replay: false,
  onEvent(event) {
    sendAnalytics(event);
  },
  onError(error) {
    logger.error(error);
  },
});
</script>
```

`channels`、`target` 和 `enabled` 接受 ref 或 getter，响应式状态变化时可以重新绑定订阅。它与订阅条件匹配的 `useChannel` 按引用计数共享底层订阅，因此每组通道只占用一个服务器订阅。`replay` 默认为 `false`，只接收实时事件，不会重发开始监听前缓冲的事件。

## `useProjection`：构建自己的选择器 {#useprojection--building-your-own-selector}

[`useProjection`](https://reference.langchain.com/javascript/langchain-vue/useProjection) 是构建所有内置选择器的底层组合式函数。只有在内置函数无法表达所需投影时才需要使用它。它从流的通道注册表获取按引用计数管理的投影，并绑定到当前 Vue 作用域：

```ts
import { useProjection } from "@langchain/vue";
import { STREAM_CONTROLLER } from "@langchain/vue"; // low-level access key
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

第一次读取时返回 `initialValue`，之后从取得的存储读取更新。调用方的 Vue 作用域销毁时（例如组件卸载或调用 `effectScope.stop()`），引用计数会递减。给定 `key` 的最后一个使用方卸载时，底层服务器订阅自动释放。大多数应用无需直接使用它，优先选用 `useValues`、`useMessages`、`useToolCalls` 或 `useChannel`。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`useValues`](https://reference.langchain.com/javascript/langchain-vue/useValues)：订阅局部状态流。未指定目标时直接读取根投影 stream.values。
- [`useMessages`](https://reference.langchain.com/javascript/langchain-vue/useMessages)：订阅指定作用域的消息流。根作用域直接读取 stream.messages；非根命名空间按引用计数订阅。
- [`useToolCalls`](https://reference.langchain.com/javascript/langchain-vue/useToolCalls)：订阅指定作用域的工具调用流。目标和生命周期与 useMessages 一致；根作用域直接返回 stream.toolCalls。
- [`useMessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/useMessageMetadata)：按消息 ID 读取元数据，例如该消息首次出现时所在的检查点 parentCheckpointId，适用于分叉或编辑。
- [`useSubmissionQueue`](https://reference.langchain.com/javascript/langchain-vue/useSubmissionQueue)
- [`useExtension`](https://reference.langchain.com/javascript/langchain-vue/useExtension)：读取目标命名空间中指定流扩展的最新载荷，并可跨连续运行保持订阅。
- [`useChannel`](https://reference.langchain.com/javascript/langchain-vue/useChannel)
- [`useChannelEffect`](https://reference.langchain.com/javascript/langchain-vue/useChannelEffect)：逐条调用事件回调以处理副作用，不返回响应式缓冲区，适合日志与分析等用途。
- [`useProjection`](https://reference.langchain.com/javascript/langchain-vue/useProjection)：将 ChannelRegistry.acquire 接到 Vue 的响应式系统和作用域生命周期。

### 接口 {#interfaces}

- [`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn)：提交队列的响应式访问接口。已有运行进行时，用 multitaskStrategy: "enqueue" 提交会向队列添加条目。多次调用共享响应式引用。
- [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueEntry)：一项排队等待派发的提交。

### 类型别名 {#types}

- [`SelectorTarget`](https://reference.langchain.com/javascript/langchain-vue/SelectorTarget)：选择器可读取的目标，包括根命名空间、子智能体、子图或显式命名空间。
- [`SubmissionQueueSnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueSnapshot)：队列的只读快照，由队列存储直接提供。调用方不应修改此数组。
