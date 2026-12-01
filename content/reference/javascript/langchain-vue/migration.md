---
title: "迁移到 v1"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/migration"
descriptionZh: "从 @langchain/vue v0 迁移到 v1，更新 useStream 的选项、返回值、选择器和传输方式。"
status: "translated"
qualifiedName: "@langchain/vue/migration"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 迁移到 v1

> `@langchain/vue`

## 迁移到 `@langchain/vue` v1 {#migrating-to-langchainvue-v1}

本指南面向应用开发者，介绍如何将 `@langchain/vue` v0 的 `useStream` 组合式函数迁移到 v1。v1 中的 `useStream` 基于**新的事件驱动流式传输机制**。

简单来说，**导入名称仍是 `useStream`，但返回值结构、选项对象和协议行为都变了。** 对大多数聊天应用，按下面的清单操作，通常远不到一小时就能完成迁移。如果应用大量使用 `history`、`branch`、`fetchStateHistory` 或自定义 `UseStreamTransport`，还需要做一些额外调整，后文会逐项说明。

---

## 目录 {#table-of-contents}

1. [为什么要做不兼容的变更？](#1-why-the-breaking-change)
2. [迁移速查清单](#2-tldr-migration-checklist)
3. [迁移选项对象](#3-option-bag-migration)
4. [迁移返回值结构](#4-return-shape-migration)
5. [`submit()` 的签名变更](#5-submit-signature-changes)
6. [配套的选择器组合式函数：新的用法](#6-companion-selector-composables--the-new-mental-model)
7. [子智能体与子图](#7-subagents--subgraphs)
8. [无界面工具（`tools` + `onTool`）](#8-headless-tools-tools--ontool)
9. [自定义传输：`UseStreamTransport` → `AgentServerAdapter`](#9-custom-transports-usestreamtransport--agentserveradapter)
10. [`provideStream` / `useStreamContext`](#10-providestream--usestreamcontext)
11. [用 Suspense 处理初始状态加载](#11-suspense-style-hydration)
12. [辅助类型：从 `UseStream<T>` 到 `UseStreamReturn<T>` 等](#12-type-helpers)
13. [已知限制与服务端要求](#13-known-gaps--server-side-prerequisites)
14. [常见问题](#14-faq)

---

## 1. 为什么要做不兼容的变更？ {#1-why-the-breaking-change}

旧版 `useStream` 基于旧的流式传输协议。在不断演进的过程中，它增加了许多可选回调（`onUpdateEvent`、`onCustomEvent`、`onMetadataEvent`、`onLangChainEvent`、`onDebugEvent`、`onCheckpointEvent`、`onTaskEvent`、`onToolEvent`、`onStop` 等），以及每次更新时都要重新计算的派生状态（`history`、`branch`、`experimental_branchTree`、`getMessagesMetadata`、`joinStream`）。

v1 的组合式函数改用了新的事件驱动流式传输机制，具体变化如下：

- **通过选择器按需订阅。** 子智能体消息、子图工具调用、媒体等按命名空间组织的数据，只有在组件使用对应的选择器组合式函数时才会订阅。组件作用域销毁时会释放订阅，不在屏幕上的视图不会产生额外的订阅开销。
- **根投影始终可用。** 根级的 `values`、`messages`、`toolCalls` 和 `interrupts` 始终可用，不会增加协议流本身之外的传输开销。
- **自动重新接入。** 如果线程仍在运行，重新挂载组合式函数时会接入现有的实时订阅，而不是从头重放。切换路由或发生热模块替换（HMR）时，`isLoading` 的行为保持一致。
- **用可辨识联合类型定义选项。** LangGraph Platform（LGP）与自定义适配器对应联合类型中的两个分支。原文在此将两者的冲突概括为同时传入 `assistantId` 和 `agentServerAdapter` 会触发编译错误。自定义适配器实际通过 `transport` 传入，可选的 `assistantId` 也可用于该分支；具体见第 3 节和第 9.3 节。
- **根据智能体的品牌类型推断。** 只需提供 `typeof agent`，即可推断 `values`、`toolCalls[].args` 及子智能体状态映射的类型，无须手写 `<MyState, MyBag>` 等泛型参数。

整体而言，API 更精简、响应更快、行为更可预测，同时涵盖旧版组合式函数支持的使用场景。

---

## 2. 迁移速查清单 {#2-tldr-migration-checklist}

对一般应用，完成这份清单就能迁移；需要进一步调整的地方在后续章节中说明。

- [ ] **升级依赖。** 将 `@langchain/vue` 升级到 `^1.0.0`，并将 `@langchain/langgraph-sdk` 升级至支持新事件流的对应运行时版本。
- [ ] **保留原有导入。** `import { useStream } from "@langchain/vue"` 现在会导入基于新事件流的组合式函数。这个包不导出 `useStreamExperimental`。
- [ ] **移除以下选项（见第 3 节）：** `onError`、`onFinish`、`onUpdateEvent`、`onCustomEvent`、`onMetadataEvent`、`onLangChainEvent`、`onDebugEvent`、`onCheckpointEvent`、`onTaskEvent`、`onToolEvent`、`onStop`、`fetchStateHistory`、`reconnectOnMount`、`throttle`、`thread`、`filterSubagentMessages`、`subagentToolNames`。
- [ ] **将 `transport: new FetchStreamTransport(...)` 改为 `transport: new HttpAgentServerAdapter(...)`。** 包已不再导出旧版的 `FetchStreamTransport` 类（见第 9 节）。
- [ ] **移除对以下返回字段的引用。** 这些字段已迁移或删除（见第 4 节）：`branch`、`setBranch`、`history`、`experimental_branchTree`、`getMessagesMetadata`、`toolProgress`、`joinStream`、`switchThread`、`queue`、`activeSubagents`、`getSubagent`、`getSubagentsByType`、`getSubagentsByMessage`。
- [ ] **替换 `getMessagesMetadata(msg)?.firstSeenState?.parent_checkpoint`。** 原文速查写法是 `useMessageMetadata(stream, msg.id)?.parentCheckpointId`；在 Vue 脚本中，返回值是 ref，应按第 4.3 节和第 6.1 节的写法通过 `.value` 读取。
- [ ] **将 `stream.queue` 替换为 `useSubmissionQueue(stream)`**（见第 6 节）。
- [ ] **将 `stream.switchThread(id)` 改为更新 `threadId`。** 传入新的 `threadId`，组合式函数会在它变化时重新加载线程（见第 4 节）。
- [ ] **在展示子智能体的界面中，改用新的选择器组合式函数。** 例如，用 `useMessages(stream, subagent)` 获取指定子智能体的数据，不再从发现快照读取 `subagent.messages` 或 `subagent.toolCalls`（见第 7 节）。
- [ ] **使用 Suspense 的应用：** 英文参考的速查把结果描述为 v1 的 `useStream` 返回结构去掉 `isLoading`、`isThreadLoading`、`hydrationPromise`，再加入 `isStreaming`，并要求移除 `suspenseCache`、`createSuspenseCache` 或 `fetchStateHistory`。这段与第 11 节冲突。Vue 中请按第 11 节使用普通 `useStream` 的 `hydrationPromise`，配合内置的 `<Suspense>`。
- [ ] **替换 `submit(..., { onDisconnect, streamResumable })`。** 改在流句柄上调用 `stream.stop()`（默认取消运行）或 `stream.disconnect()`（仅断开客户端，以便之后重新接入），见第 5.3 节。
- [ ] **重新运行 `tsc`。** 选项和返回值现在都有更严格的类型约束，可按分支区分。其余迁移问题大多会体现为类型错误，可以对照后面的章节处理。

---

## 3. 迁移选项对象 {#3-option-bag-migration}

### 3.1 仍支持且含义不变的选项 {#31-still-supported--same-meaning}

下列选项无须修改：

| 选项 | 说明 |
| --- | --- |
| `assistantId` | LGP 分支必填；使用自定义适配器时可省略，默认为 `"_"`。 |
| `client` | 仅适用于 LGP 分支。 |
| `apiUrl`、`apiKey`、`callerOptions`、`defaultHeaders` | 仅适用于 LGP 分支，会传给自动创建的 `Client`。 |
| `threadId`、`onThreadId` | 行为不变。传入 `null` 会解除绑定；传入新的字符串会重新加载线程并重新订阅。 |
| `initialValues` | 含义不变。 |
| `messagesKey` | 含义不变，默认为 `"messages"`。 |
| `onCreated` | 触发时接收 `{ runId }`。如需当前线程 ID，请读取 `stream.threadId`。 |
| `tools`、`onTool` | 行为不变，见第 8 节。 |

### 3.2 新增选项 {#32-new-option}

| 选项 | 说明 |
| --- | --- |
| `transport` | 有两种用法。在 LGP 分支传入 `"sse"` 或 `"websocket"`，可选择内置传输方式（默认 `"sse"`）；传入 `AgentServerAdapter` 实例，则会使用自定义适配器分支。 |
| `fetch` | 仅适用于 LGP 分支，传给内置 SSE 传输。 |
| `webSocketFactory` | 仅适用于 LGP 分支，传给内置 WebSocket 传输。 |
| `onCompleted` | 用于在运行结束时执行副作用的便捷回调。当前流式传输结束时触发，收到 `{ runId?, reason }`；若是重新接入的进行中运行，`runId` 可能不存在。 |

### 3.3 已移除的选项及替代方式 {#33-removed--with-replacements}

| 旧选项 | v1 中的替代方式 |
| --- | --- |
| `onError`（组合式函数级别） | 直接读取 `stream.error`，或通过 `submit(input, { onError })` 为单次提交提供 `onError` 回调。v1 不会等待该回调完成，且它只处理对应提交的错误。 |
| `onFinish` | 用 `onCompleted` 执行副作用，或从 `isLoading`、`useValues(stream)` 派生渲染状态。 |
| `onUpdateEvent`、`onCustomEvent`、`onMetadataEvent`、`onLangChainEvent`、`onDebugEvent`、`onCheckpointEvent`、`onTaskEvent`、`onToolEvent` | 移除这些回调。新的事件流会把数据写入状态存储，形成结构化更新。通过 `useChannel`、`useExtension` 等选择器组合式函数读取；如果需要对每个事件执行统计分析等副作用，可用 `useChannelEffect(stream, channels, { onEvent })`。 |
| `onStop` | 移除。用 `stream.stop()` 取消当前运行（默认），或用 `stream.disconnect()` 断开连接，让智能体在服务端继续运行。见第 5.3 节。 |
| `fetchStateHistory` | 移除。分叉或编辑时，改用 `useMessageMetadata` 与 `submit({}, { forkFrom })`（见第 5 节）。 |
| `reconnectOnMount` | 移除。现在会自动重新接入：以相同的 `threadId` 重新挂载组合式函数，就能接入仍在进行的运行。 |
| `throttle` | 移除。组合式函数会批量更新状态；如需降低渲染频率，可在使用选择器的位置对结果做记忆化处理。 |
| `thread` | 移除。外部线程管理器可通过控制 `threadId` 和 `initialValues` 驱动组合式函数。 |
| `filterSubagentMessages` | 移除。`stream.messages` 已不包含子智能体消息；这些消息由指定子智能体的选择器组合式函数提供（见第 7 节）。 |
| `subagentToolNames` | 移除。子智能体分类由新事件流的生命周期事件决定，不再依赖客户端的工具名列表。 |

过去由回调触发、并不直接显示在界面上的副作用，可以改成用 Vue 的 `watch()` 或 `watchEffect()` 观察相关投影：

```ts
// Before
useStream({ onFinish: (state) => analytics.track("turn_finished", state) });

// After
const stream = useStream({ assistantId });
watch(
  () => stream.isLoading.value,
  (loading, prev) => {
    if (prev && !loading) analytics.track("turn_finished", stream.values.value);
  },
);
```

---

## 4. 迁移返回值结构 {#4-return-shape-migration}

### 4.1 保留且含义不变的字段 {#41-still-there--same-meaning}

响应式字段现在均为 `Readonly<ShallowRef<T>>` 或 `ComputedRef<T>`。在 `<script setup>` 中通过 `.value` 读取；在 `<template>` 中可直接读取。

| 字段 | 说明 |
| --- | --- |
| `values` | 类型由解析后的 `StateType` 决定，是一个 `ShallowRef`。根级值不会是空值，回退到 `initialValues ?? {}`。 |
| `messages` | `ShallowRef<BaseMessage[]>`，数组元素是 `@langchain/core/messages` 提供的消息类实例。 |
| `toolCalls` | `AssembledToolCall[]`，类型名称有变更，见第 4.3 节。 |
| `interrupts`、`interrupt` | 含义不变。`interrupt` 对应最近一次根级中断。 |
| `isLoading` | 有运行正在进行，或初始状态尚未加载完成时为 `true`。 |
| `error` | 含义不变。 |
| `threadId` | 含义不变。 |
| `client` | 使用内置传输时提供 LGP `Client`。 |
| `assistantId` | 解析后的值；使用自定义适配器时包含回退值 `"_"`。 |
| `submit`、`stop`、`respond`、`disconnect` | `submit` 接受的参数类型范围更宽（见第 5 节）。`stop(options?)` 默认取消服务端运行；`disconnect()` 只断开客户端，之后可以重新接入（见第 5.3 节）。 |

### 4.2 保留但含义变化的字段 {#42-still-there--different-meaning}

| 字段 | 变更 |
| --- | --- |
| `subagents` | 现在是 `ShallowRef<ReadonlyMap<string, SubagentDiscoverySnapshot>>`。快照携带 ID、名称、命名空间、状态等信息，**不包含** `messages`、`toolCalls` 或 `values`；这些数据通过选择器组合式函数读取（见第 7 节）。 |
| `isThreadLoading` | 仍然提供，但现在反映线程的初次加载过程，与 `fetchStateHistory` 无关。 |

### 4.3 已移除的字段及替代方式 {#43-removed--with-replacements}

| 旧字段 | v1 中的替代方式 |
| --- | --- |
| `branch`、`setBranch`、`experimental_branchTree` | 改为从检查点分叉：用 `useMessageMetadata(stream, () => msg.id)` 读取消息的父检查点，再用 `submit(input, { forkFrom })` 分叉。 |
| `history`、`fetchStateHistory` | 组合式函数不再提供。确实需要历史记录时，可显式调用 `client.threads.getHistory(threadId)`；大多数应用不需要这样做。 |
| `getMessagesMetadata(msg, i)` | `useMessageMetadata(stream, () => msg.id).value?.parentCheckpointId`（见第 6 节）。 |
| `toolProgress` | 已删除。可以通过 `useToolCalls(stream)` 观察工具进度；每条 `AssembledToolCall` 都带有自己的 `status`。 |
| `joinStream(runId, ...)` | 已删除。使用相同的 `threadId` 重新挂载组合式函数时，会自动接入该运行。 |
| `switchThread(newThreadId)` | 将 `threadId` 设为响应式选项；组合式函数会在值改变时重新加载线程。 |
| `queue` | 改用配套的 `useSubmissionQueue(stream)` 组合式函数（见第 6 节）。 |
| `activeSubagents`、`getSubagent`、`getSubagentsByType`、`getSubagentsByMessage` | 遍历 `stream.subagents.value`（一个 `Map`）并按条件筛选。每个发现快照都带有 `name`、`status`、`parentId`、`namespace` 及启动该子智能体的工具调用 ID。 |

### 4.4 新增字段 {#44-new-fields}

| 字段 | 用途 |
| --- | --- |
| `subgraphs` | `ShallowRef<ReadonlyMap<string, SubgraphDiscoverySnapshot>>`，表示在线程中发现的子图。子图与子智能体是不同的概念。 |
| `subgraphsByNode` | `ShallowRef<ReadonlyMap<string, SubgraphDiscoverySnapshot[]>>`，同一批数据按图节点索引。数组保留并行分支展开的顺序。 |
| `hydrationPromise` | `ComputedRef<Promise<void>>`，等待此 Promise 即可等到线程的初始状态加载完成。见第 11 节。 |

### 4.5 示例：只做必要的改动 {#45-worked-example--minimal-diff}

```vue
<!-- Before -->
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const { messages, isLoading, error, submit, branch, setBranch, getMessagesMetadata } = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  onError: (err) => console.error(err),
  fetchStateHistory: true,
});
</script>
```

```vue
<!-- After -->
<script setup lang="ts">
import { watch } from "vue";
import { useStream, useMessageMetadata } from "@langchain/vue";

const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});
const { messages, isLoading, error, submit } = stream;

watch(
  () => error.value,
  (e) => {
    if (e) console.error(e);
  },
);

// Branching → read parent checkpoint off the message you want to fork from
const metadata = useMessageMetadata(stream, () => messages.value.at(-1)?.id);
</script>
```

---

## 5. `submit()` 的签名变更 {#5-submit-signature-changes}

### 5.1 扩展输入类型 {#51-input-widening}

`submit()` 现在既接受传输格式的消息数据，也接受由 `BaseMessage` 类实例组成的数组。下面还演示了如何传入单个实例：

```ts
// All three forms are valid:
await submit({ messages: [{ role: "user", content: "hi" }] });
await submit({ messages: [new HumanMessage("hi")] });
await submit({ messages: new HumanMessage("hi") });
```

这由新的辅助类型 `WidenUpdateMessages<T>` 支持。它也公开导出，便于逐层传递到下级组件时标注类型（见第 12 节）。只有需要显式声明中间变量的类型时，才需要直接使用它。

### 5.2 选项变更 {#52-option-changes}

| 旧版 `SubmitOptions` 字段 | v1 中对应的 `StreamSubmitOptions` 字段或写法 |
| --- | --- |
| `config.configurable` | 仍使用 `config.configurable`。 |
| `context` | 移除此选项，把相关数据放到 `config.configurable` 中。 |
| `checkpoint: { checkpoint_id }` | 改为 `forkFrom: "cp_123"`，直接传入检查点 ID 字符串。之前不生效的对象写法 `forkFrom: { checkpointId }` 已删除。 |
| `command: { resume }` | 改用 `stream.respond()`。 |
| `interruptBefore`、`interruptAfter` | 移除；新的事件驱动流式传输机制不支持这些选项。 |
| `metadata` | 无变化。 |
| `multitaskStrategy` | 字段不变。客户端已支持 `"rollback"`（默认）、`"reject"` 和 `"enqueue"`。在服务端提供支持前，`"interrupt"` 按 `"rollback"` 处理（见第 13 节）。 |
| `onCompletion` | 使用组合式函数的 `onCompleted` 选项来执行运行完成后的副作用。 |
| `onDisconnect`、`feedbackKeys`、`streamMode`、`runId`、`optimisticValues`、`streamSubgraphs`、`streamResumable`、`checkpointDuring` | 从提交选项中移除。现在通过 `stop()` 和 `disconnect()` 决定是取消运行还是仅断开连接（见第 5.3 节）。客户端没有 `optimisticValues` 的等效功能；运行结束后请以 `values` 为准。 |
| **新增提交选项** `onError` | 单次提交的错误回调，调用后不会等待它执行完毕。组合式函数本身没有 `onError` 选项；传输层仍会更新 `stream.error`。 |
| **新增** `threadId` | 为本次提交指定线程。控制器会在发起提交前绑定到指定线程，并保持绑定，直到组合式函数收到的 `threadId` 再次变化。 |

```ts
// Before
await submit(
  { messages: [new HumanMessage("retry")] },
  {
    checkpoint: { checkpoint_id: "cp_123" },
    multitaskStrategy: "rollback",
    optimisticValues: (prev) => ({ ...prev, pending: true }),
  },
);

// After
await submit(
  { messages: [new HumanMessage("retry")] },
  { forkFrom: "cp_123", multitaskStrategy: "rollback" },
);
```

### 5.3 停止与断开连接 {#53-stop--disconnect}

旧版的 `stop()` 只会中止客户端传输。传输断开后智能体是否继续运行，由每次提交时的 `onDisconnect: "continue" | "cancel"` 决定；它通常与 `streamResumable: true` 搭配使用。

v1 在流句柄上用两个不同的操作明确区分这两种行为：

| 旧用法 | v1 中的替代方式 |
| --- | --- |
| 普通聊天中的停止按钮（取消智能体运行） | 使用 `await stream.stop()`。默认的 `{ cancel: true }` 会调用 `client.runs.cancel`，然后断开客户端。 |
| 接入或重新接入，让智能体继续运行 | 使用 `await stream.disconnect()` 或 `await stream.stop({ cancel: false })`。 |
| `submit(..., { onDisconnect: "cancel" })` | 移除提交选项，改为在用户取消时调用 `stream.stop()`。 |
| `submit(..., { onDisconnect: "continue", streamResumable: true })` | 移除提交选项，离开页面时调用 `stream.disconnect()`。之后以相同的 `threadId` 重新挂载，即可重新接入。 |

```ts
// Before — disconnect policy lived on submit
await submit(input, { onDisconnect: "continue", streamResumable: true });
// stream.stop() only aborted the client; the server kept running only
// when onDisconnect was "continue"

// After — explicit stop vs disconnect
await submit(input);
await stream.stop(); // chat cancel (server + client)
await stream.disconnect(); // join/rejoin (client only)
```

只有 `onCreated` 已经提供 `runId` 时，才会调用 `runs.cancel`。即使服务端尚未接受运行，调用 `stop()` 也会立即断开客户端。

---

<span id="6-companion-selector-composables--the-new-mental-model"></span>

## 6. 配套的选择器组合式函数：新的用法 {#6-companion-selector-hooks--the-new-mental-model}

旧版 `useStream` 在一个对象中返回所有数据。v1 只在根级返回值中保留始终可用的数据，其余数据通过**配套的选择器组合式函数**读取。这些组合式函数按引用计数管理对服务端的订阅。在渲染对应数据的组件中调用即可，组件卸载时会自动清理。

以下组合式函数都由 `@langchain/vue` 导出：

| 组合式函数 | 替代 | 说明 |
| --- | --- | --- |
| `useValues(stream)` | `stream.values` | 读取根级值没有额外开销；指定作用域的写法 `useValues(stream, target)` 会订阅对应命名空间。也可显式指定泛型，如 `useValues<State>(stream, sub)`。 |
| `useMessages(stream)` | `stream.messages` | 用法相同。指定作用域后可按需读取该子智能体或子图的消息，无须订阅其他分支。 |
| `useToolCalls(stream)` | `stream.toolCalls` | 会根据 `typeof agent` 或显式传入的工具数组，推断工具调用的联合类型。 |
| `useMessageMetadata(stream, msgId)` | `stream.getMessagesMetadata(msg, i)` | 提供 `{ parentCheckpointId } \| undefined`，用于从检查点分叉。 |
| `useSubmissionQueue(stream)` | `stream.queue` | 返回 `{ entries, size, cancel(id), clear() }`。需要配合 `multitaskStrategy: "enqueue"`。 |
| `useExtension(stream, name)` | 各种事件回调 | 读取指定名称的协议扩展（自定义通道）。 |
| `useChannel(stream, channels)` | 原始事件回调 | 可直接访问底层事件。 |
| `useChannelEffect(stream, channels, { onEvent })` | `onLangChainEvent`、`onCustomEvent` | 为每个事件执行统计分析、日志记录等副作用，不触发重新渲染。 |
| `useAudio`、`useImages`、`useVideo`、`useFiles` | 无 | 新增的多模态流式传输组合式函数。 |
| `useMediaURL`、`useAudioPlayer`、`useVideoPlayer` | 无 | 基于媒体组合式函数构建的辅助函数。 |

```ts
// Before: everything on the root
const { messages, toolCalls, getMessagesMetadata, queue } = useStream({
  assistantId,
});

// After: always-on stays on the root; rest moves to selectors
const stream = useStream({ assistantId });
const messages = useMessages(stream); // or just stream.messages
const toolCalls = useToolCalls(stream); // or just stream.toolCalls
const metadata = useMessageMetadata(stream, () => messages.value.at(-1)?.id);
const { entries, size, cancel, clear } = useSubmissionQueue(stream);
```

### 6.1 从消息分叉（原 `branch` 流程） {#61-fork-from-message-the-old-branch-flow}

```vue
<script setup lang="ts">
import { HumanMessage } from "@langchain/core/messages";
import { useMessageMetadata, type AnyStream } from "@langchain/vue";
import type { BaseMessage } from "@langchain/core/messages";

const props = defineProps<{ stream: AnyStream; message: BaseMessage }>();
const metadata = useMessageMetadata(props.stream, () => props.message.id);

async function edit() {
  const forkFrom = metadata.value?.parentCheckpointId;
  if (!forkFrom) return;
  await props.stream.submit({ messages: [new HumanMessage("...revised prompt...")] }, { forkFrom });
}
</script>

<template>
  <button :disabled="!metadata?.parentCheckpointId" @click="edit">Edit from here</button>
</template>
```

### 6.2 加入队列与取消提交（原 `queue` 流程） {#62-enqueue-and-cancel-the-old-queue-flow}

```vue
<script setup lang="ts">
import { HumanMessage } from "@langchain/core/messages";
import { useSubmissionQueue, type AnyStream } from "@langchain/vue";

const props = defineProps<{ stream: AnyStream }>();
const stream = props.stream;
const { entries, size, cancel, clear } = useSubmissionQueue(stream);
</script>

<template>
  <button
    @click="stream.submit({ messages: [new HumanMessage('go')] }, { multitaskStrategy: 'enqueue' })"
  >
    Queue turn
  </button>
  <ol>
    <li v-for="entry in entries" :key="entry.id">
      pending…
      <button @click="cancel(entry.id)">cancel</button>
    </li>
  </ol>
  <button v-if="size > 0" @click="clear">Clear queue</button>
</template>
```

---

## 7. 子智能体与子图 {#7-subagents--subgraphs}

### 7.1 发现子智能体和子图 {#71-discovery}

子智能体和子图现在会**主动发现，按需订阅各自的事件流**。发现映射（`stream.subagents`、`stream.subgraphs`、`stream.subgraphsByNode`）保持同步，不增加传输开销。每个快照只提供用于识别和描述对应对象的字段：

```ts
interface SubagentDiscoverySnapshot {
  readonly id: string; // tool-call id that spawned it
  readonly name: string; // "researcher", "writer", …
  readonly namespace: readonly string[];
  readonly parentId: string | null;
  readonly depth: number;
  readonly status: "pending" | "running" | "complete" | "error";
  // — no messages / toolCalls / values. Use selector hooks below.
}
```

### 7.2 读取各子智能体的内容 {#72-per-subagent-content}

将所有对 `subagent.messages`、`subagent.toolCalls` 和 `subagent.values` 的读取改为调用对应的选择器，并传入发现快照：

```vue
<!-- Parent -->
<template>
  <SubagentCard
    v-for="sub in [...stream.subagents.value.values()]"
    :key="sub.id"
    :stream="stream"
    :subagent="sub"
  />
</template>
```

```vue
<!-- SubagentCard.vue -->
<script setup lang="ts">
import {
  useMessages,
  useToolCalls,
  useValues,
  type AnyStream,
  type SubagentDiscoverySnapshot,
} from "@langchain/vue";

const props = defineProps<{
  stream: AnyStream;
  subagent: SubagentDiscoverySnapshot;
}>();

const messages = useMessages(props.stream, props.subagent);
const toolCalls = useToolCalls(props.stream, props.subagent);
const values = useValues<ResearcherState>(props.stream, props.subagent);
</script>
```

首次有组件调用 `useMessages(stream, subagent)` 时，会订阅 `messages` 通道中 `subagent.namespace` 下的消息。最后一个使用该订阅的组件卸载时，订阅会自动释放。这是新设计中最能减少传输开销的一点：不展示该子智能体消息的视图，不需要接收这些消息。

### 7.3 已移除的辅助方法 {#73-removed-helpers}

`activeSubagents`、`getSubagent(id)`、`getSubagentsByType(name)` 和 `getSubagentsByMessage(msg)` 已移除。可在使用处根据 `stream.subagents.value` 派生所需数据：

```ts
const active = computed(() =>
  [...stream.subagents.value.values()].filter((s) => s.status === "running"),
);
const researcher = computed(() =>
  [...stream.subagents.value.values()].find((s) => s.name === "researcher"),
);
const byType = new Map<string, SubagentDiscoverySnapshot[]>();
for (const s of stream.subagents.value.values()) {
  const bucket = byType.get(s.name) ?? [];
  bucket.push(s);
  byType.set(s.name, bucket);
}
```

---

## 8. 无界面工具（`tools` + `onTool`） {#8-headless-tools-tools--ontool}

旧版的 `tools` 和 `onTool` 选项原样保留。和 v1 之前一样，根级组合式函数会监听指向已注册工具的中断数据，调用处理函数，再用其返回值自动恢复运行。去重机制在组件挂载时同样生效，避免同一个中断被观察到两次时重复调用处理函数。

```ts
const stream = useStream({
  assistantId: "deep-agent",
  tools: [getCurrentLocation, confirmAction],
  onTool: (event) => {
    if (event.type === "error") logger.error(event.error);
  },
});
```

如果已经在使用这套 API，无须迁移。在需要自行组织中断处理的高级场景中，仍可以从 `@langchain/vue` 导入 `flushPendingHeadlessToolInterrupts`、`findHeadlessTool`、`handleHeadlessToolInterrupt` 等辅助函数。

---

## 9. 自定义传输：`UseStreamTransport` → `AgentServerAdapter` {#9-custom-transports-usestreamtransport--agentserveradapter}

旧版自定义传输接口如下：

```ts
interface UseStreamTransport<S, Bag> {
  stream(payload: UseStreamTransportPayload<S, Bag>): Promise<
    AsyncGenerator<{ id?: string; event: string; data: unknown }>
  >;
}

// The convenience class that implemented it:
class FetchStreamTransport implements UseStreamTransport { ... }
```

v1 改用功能更完整的 `AgentServerAdapter`。它负责**整个传输过程**，包括发送命令和接收事件流，且符合新的事件驱动流式传输协议的请求结构。对于常见用法，SDK 提供了 `HttpAgentServerAdapter` 便捷类，支持 SSE 和 WebSocket，并允许传入 `fetch`、`webSocketFactory` 和 `defaultHeaders`。

### 9.1 大多数应用可直接使用 `HttpAgentServerAdapter` {#91-most-apps-drop-in-httpagentserveradapter}

```ts
// Before
import { FetchStreamTransport, useStream } from "@langchain/vue";

const transport = new FetchStreamTransport({ apiUrl: "/api/chat" });
const stream = useStream({ transport });

// After
import { HttpAgentServerAdapter, useStream } from "@langchain/vue";

const transport = new HttpAgentServerAdapter({
  apiUrl: "/api/chat",
  threadId: "thread-123", // required: the adapter is bound to a thread
  defaultHeaders: { Authorization: `Bearer ${token}` },
  // Optional: fetch override or webSocketFactory for WebSocket transports
  fetch: myAuthedFetch,
});
const stream = useStream({ transport });
```

### 9.2 自定义实现 {#92-custom-implementations}

如果自行实现过 `UseStreamTransport`，请迁移到 `AgentServerAdapter`：

```ts
interface AgentServerAdapter {
  readonly threadId: string;
  open(): Promise<void>;
  send(command: Command): Promise<CommandResponse | ErrorResponse | void>;
  events(): AsyncIterable<Message>;
  openEventStream?(params: SubscribeParams): EventStreamHandle;
  close(): Promise<void>;

  // Optional — implement if your server supports them:
  getState?(): Promise<{
    values: unknown;
    checkpoint?: { checkpoint_id?: string } | null;
  } | null>;
  getHistory?(options?: { limit?: number }): Promise<
    Array<{
      values: unknown;
      checkpoint?: { checkpoint_id?: string } | null;
    }>
  >;
}
```

SDK 会直接使用传入的适配器。有自定义适配器时，不会创建 LGP `Client`，因此只使用自定义适配器的应用可在打包时通过 tree shaking 移除整套内置 `sse` / `websocket` 传输代码。

### 9.3 使用可辨识联合类型的选项 {#93-discriminated-options}

同时传入 `assistantId`、`apiUrl` 和 `transport: AgentServerAdapter` 现在会产生编译错误，因为自定义适配器分支不接受 `apiUrl`：

```ts
useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  transport: myAdapter, // ❌ `apiUrl` is `never` on the custom-adapter branch
});
```

每个 `useStream` 实例只能选择一个分支。

---

## 10. `provideStream` / `useStreamContext` {#10-providestream--usestreamcontext}

旧版使用 `StreamProvider` 和 `useStreamContext` 搭配共享流。现在在祖先组件的 `<script setup>` 中调用 [`provideStream`](https://reference.langchain.com/javascript/langchain-vue/provideStream)，在后代组件中调用 [`useStreamContext`](https://reference.langchain.com/javascript/langchain-vue/useStreamContext)：

```vue
<!-- Parent.vue -->
<script setup lang="ts">
import { provideStream } from "@langchain/vue";

provideStream({ assistantId: "agent", apiUrl: "http://localhost:2024" });
</script>

<template>
  <Chat />
</template>
```

```vue
<!-- Chat.vue -->
<script setup lang="ts">
import { computed } from "vue";
import { useStreamContext } from "@langchain/vue";
import type { agent } from "./agent";

const stream = useStreamContext<typeof agent>();
const messageCount = computed(() => stream.messages.value.length);
</script>

<template>
  <!-- Templates auto-unwrap Vue refs. -->
  <MessageList :messages="stream.messages" />
  <span>{{ messageCount }} messages</span>
</template>
```

底层 `useStream` 已发生变化，上下文中的流句柄也随之改变。如果消费组件解构了这个值，请按第 4 节更新。用 `useStreamContext<typeof agent>()` 指定泛型时，`values`、`toolCalls` 和 `subagents` 会自动使用通过 `typeof agent` 推断出的类型。

若要为应用统一配置 `apiUrl` 或 `apiKey` 等默认值，在 `createApp` 创建的应用上安装一次 [`LangChainPlugin`](https://reference.langchain.com/javascript/langchain-vue/LangChainPlugin)：

```ts
import { createApp } from "vue";
import { LangChainPlugin } from "@langchain/vue";

createApp(App).use(LangChainPlugin, { apiUrl: "/api" });
```

`provideStream` 与 `useStream` 接受相同的可辨识联合类型选项。传入 `transport: adapter`，即可使用自定义的 `AgentServerAdapter`。

---

## 11. 用 Suspense 处理初始状态加载 {#11-suspense-style-hydration}

`@langchain/vue` 不提供单独的 Suspense 组合式函数。在 `async setup()` 中等待 [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream) 返回的 `hydrationPromise`，然后用 Vue 内置的 `<Suspense>` 包裹使用这个流的组件：

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  threadId,
});

await stream.hydrationPromise.value;
</script>

<template>
  <MessageList :messages="stream.messages" />
</template>
```

更改 `threadId` 后会生成新的 `hydrationPromise`，切换线程时请等待新的 Promise。

---

## 12. 辅助类型 {#12-type-helpers}

v1 导出了一组辅助类型，便于在多层组件间通过 props 传递流句柄：

| 辅助类型 | 用途 |
| --- | --- |
| `UseStreamReturn<T>` | `useStream<T>` 推断后的完整返回类型。通过 props 逐层传递时，可用 `{ stream: UseStreamReturn<typeof agent> }`。 |
| `AnyStream` | 擦除具体类型的流句柄（`UseStreamReturn<any, any, any>`），适用于只把流转交给选择器组合式函数的组件。 |
| `InferStateType<T>` | 从已编译的图、智能体品牌类型或智能体工具数组中提取状态结构。 |
| `InferToolCalls<T>` | 从工具数组、智能体品牌类型或显式指定的类型结构中推导工具调用的可辨识联合类型。 |
| `InferSubagentStates<T>` | 根据 DeepAgent 的品牌类型推导 `{ name: State, … }` 映射。 |
| `WidenUpdateMessages<T>` | 放宽部分状态更新中 `messages` 的类型，使传输格式数据和 `BaseMessage` 实例都能通过 `submit()` 的类型检查。 |
| `StreamSubmitOptions<State, Configurable>` | `submit()` 接受的选项类型。 |
| `AgentServerAdapter` | 自定义传输接口（见第 9 节）。 |
| `HttpAgentServerAdapter`、`HttpAgentServerAdapterOptions` | 便捷适配器及其选项（见第 9 节）。 |
| `UseStreamOptions`、`AgentServerOptions`、`CustomAdapterOptions` | 用于表示可辨识联合选项及其分支的类型。调用处很少需要显式使用。 |
| `SelectorTarget`、`SubagentDiscoverySnapshot`、`SubgraphDiscoverySnapshot` | 用于渲染指定子智能体或子图的组件。 |
| `AssembledToolCall`、`ToolCallStatus` | 用于渲染工具调用界面。 |
| `MessageMetadata`、`MessageMetadataMap`、`UseSubmissionQueueReturn`、`SubmissionQueueEntry`、`SubmissionQueueSnapshot` | 配套组合式函数的返回数据类型。 |

### 12.1 已移除的旧版类型别名 {#121-legacy-type-aliases-removed}

**不兼容的变更：** `@langchain/vue` 不再重新导出以下旧版类型和类。某些名称仍用于 v1 类型，例如 `UseStreamOptions`，但其旧版定义已移除：

`UseStream`、`UseSuspenseStream`、`UseStreamCustom`、`UseStreamOptions`、`UseStreamCustomOptions`、`UseStreamTransport`、`UseStreamThread`、`GetToolCallsType`、`QueueEntry`、`QueueInterface`、`SubagentStream`、`SubagentStreamInterface`、`BaseSubagentState`、`SubagentStateMap`、`DefaultSubagentStates`、`InferAgentToolCalls`、`InferDeepAgentSubagents`、`InferSubagentByName`、`InferSubagentNames`、`InferSubagentState`、`SubAgentLike`、`CompiledSubAgentLike`、`DeepAgentTypeConfigLike`、`AgentTypeConfigLike`、`IsAgentLike`、`IsDeepAgentLike`、`ExtractAgentConfig`、`ExtractDeepAgentConfig`、`ExtractSubAgentMiddleware`、`SubagentToolCall`、`SubagentStatus`、`ClassSubagentStreamInterface`、`FetchStreamTransport`。

按下表迁移各调用处：

| 旧名称 | v1 中的替代方式 |
| --- | --- |
| `UseStream<State, Bag>` | `UseStreamReturn<State>`（或 `UseStreamReturn<typeof agent>`）。 |
| `UseStreamOptions<State, Bag>` | `UseStreamOptions<State>`，或直接让组合式函数推断。 |
| `UseStreamTransport` | `AgentServerAdapter`（见第 9 节）。 |
| `FetchStreamTransport` | `HttpAgentServerAdapter`（见第 9 节）。 |
| `GetToolCallsType<State>` | `InferToolCalls<typeof agent>`。 |
| `UseSuspenseStream<…>` | 英文参考此处列出 `UseSuspenseStreamReturn<T>`。这不是 Vue 包的导出；Vue 请按第 11 节使用 `useStream` 和 `<Suspense>`。 |
| `QueueEntry`、`QueueInterface` | `SubmissionQueueEntry`、`UseSubmissionQueueReturn`（见第 6 节）。 |
| `SubagentStream`、`SubagentStreamInterface` | `SubagentDiscoverySnapshot` 配合 `useMessages(stream, subagent)`（见第 7 节）。 |

无法一次迁移所有调用处的应用，可以在过渡期间直接从 `@langchain/langgraph-sdk/ui` 导入旧版类型。但不能把旧版和 v1 类型混用在同一个 `useStream` 返回值上，否则类型检查不会通过。

### 12.2 同名的 `MessageMetadata` 类型 {#122-messagemetadata-collision}

**不兼容的变更：** `@langchain/vue` v1 从 `@langchain/langgraph-sdk/stream` 导出了新版 `MessageMetadata`，其结构为 `{ parentCheckpointId }`。它与旧版 `{ messageId, firstSeenState, branch, branchOptions }` 不同。仍依赖旧版结构的调用处应直接导入旧类型：

```ts
// Before
import type { MessageMetadata } from "@langchain/vue";

// After (only if you still need the legacy shape)
import type { MessageMetadata } from "@langchain/langgraph-sdk/ui";
```

---

## 13. 已知限制与服务端要求 {#13-known-gaps--server-side-prerequisites}

有些功能已得到 v1 类型系统的支持，但尚未实现端到端执行。客户端已预留接入能力，等服务端发布相应的协议功能后即可生效。如果你使用自托管的 LangGraph，或锁定了服务端版本，请留意这一点。

| 功能 | 状态 |
| --- | --- |
| `submit(input, { forkFrom })` | 类型允许，随 `run.start` 转发。 |
| `multitaskStrategy: "enqueue"` | **客户端已完整支持。** 控制器把提交记录到 `queueStore`，通过 `useSubmissionQueue(stream)` 提供队列数据，并在每次运行结束后依次处理排队的提交。原文注明，服务端原生队列将在 A0.3 提供。 |
| `multitaskStrategy: "reject"` | 客户端已完整支持：已有运行在进行时，`submit()` 会抛出错误。 |
| `multitaskStrategy: "rollback"`（默认） | 客户端已完整支持：中止当前运行，立即发出新的提交。 |
| `multitaskStrategy: "interrupt"` | 类型允许。在服务端支持相应中断行为之前（原文注明为 A0.3），按 `"rollback"` 处理。 |
| `useMessageMetadata().parentCheckpointId` | 从 `values` 事件的 `parent_checkpoint` 字段取值。 |

在服务端提供对应功能之前，客户端对相关字段的预留实现不会产生效果，也不会因此崩溃。按 v1 API 编写的代码会在服务端具备对应能力后生效。

---

## 14. 常见问题 {#14-faq}

### 做统计分析仍需要原始事件流。什么能替代 `onLangChainEvent`、`onDebugEvent` 和 `onCustomEvent`？ {#q-we-still-need-a-raw-event-stream-for-analytics-what-replaces-onlangchainevent--ondebugevent--oncustomevent}

可以用 `useChannel(stream, channels)` 获取指定命名空间下带容量上限的原始事件缓冲区，或用 `useExtension(stream, name)` 订阅指定扩展。若要为整个应用采集遥测数据，可让原始事件流经过自定义 `AgentServerAdapter`（见第 9 节），在适配器中把事件另行发送到统计分析系统。

### 后端只发出 `values` 事件，没有 `messages` 通道，还能流式传输吗？ {#q-my-backend-only-emits-values-events-no-messages-channel-will-streaming-still-work}

可以。`stream.messages` 会合并 `messages` 通道的增量和 `values.messages` 快照。如果后端只发出 `values` 事件，每轮消息会一次完整显示，而不是逐个 token 显示。这取决于后端发送的数据，Vue 层会照常渲染收到的内容。

### 应用锁定了 `@langchain/langgraph-sdk` 的版本，还需要升级吗？ {#q-we-pinned-langchainlanggraph-sdk-in-app-code-do-we-need-to-bump-it}

需要。`@langchain/vue` v1 依赖 `@langchain/langgraph-sdk` 中基于新事件流的运行时，因此必须升级 SDK。`InferStateType`、`AgentServerAdapter` 等公开的 v1 辅助类型已由 `@langchain/vue` 重新导出，所以应用很少需要直接从 SDK 导入。

### 如何迁移带有泛型参数的 `useStream<State, Bag>` 调用？ {#q-how-do-i-migrate-a-usestream-call-that-was-deeply-generic-usestreamstate-bag}

v1 接受三个泛型参数：`useStream<T, InterruptType, ConfigurableType>`。`T` 可以是普通状态类型，也可以是智能体的品牌类型（`typeof agent`）。旧版的 `Bag` 选项（`UpdateType`、`CustomEventType`、`MetaType`）已删除。消息类型会自动放宽，更新、自定义事件和元数据的结构也不再通过泛型跟踪。如果之前通过 `Bag` 传递 `InterruptType`，请把它移到第二个泛型参数位置。

```ts
// Before
useStream<MyState, { InterruptType: MyInterrupt }>({ ... });

// After
useStream<MyState, MyInterrupt>({ ... });
```

### 旧版 `useStream` 和 `FetchStreamTransport` 去哪了？ {#q-where-did-the-legacy-usestream--fetchstreamtransport-surface-go}

`@langchain/vue` v1 移除了 v1 之前的 `useStream` 实现，也不再重新导出旧版类型。具体来说：

- `import { FetchStreamTransport } from "@langchain/vue"` 不再有效；请改用同一个包的 `HttpAgentServerAdapter`（见第 9 节）。
- 旧版类型别名（`UseStream`、`UseStreamOptions`、`UseStreamTransport`、`QueueEntry`、`SubagentStream` 等）不再重新导出，请改用第 12 节的 v1 类型。
- `@langchain/vue` 不提供 `useSuspenseStream`。请将 `useStream` 的 `hydrationPromise` 与 Vue 的 `<Suspense>` 搭配使用，控制初始加载期间的显示内容（见第 11 节）。

迁移期间，如果应用仍需旧版类型，可以直接从 `@langchain/langgraph-sdk/ui` 导入。`@langchain/vue` 的构建产物不再包含 v1 之前的运行时代码。

### 现在可以用 `multitaskStrategy: "enqueue"` 吗？ {#q-does-multitaskstrategy-enqueue-work-today}

可以，客户端已完整支持。若已有运行正在进行，指定 `{ multitaskStrategy: "enqueue" }` 的提交会记录到控制器的 `queueStore` 中。可以通过 `useSubmissionQueue(stream)` 查看队列，调用 `cancel(id)` 或 `clear()` 管理队列。当前运行结束后，队列中的提交将按顺序处理。切换线程会清空队列。
