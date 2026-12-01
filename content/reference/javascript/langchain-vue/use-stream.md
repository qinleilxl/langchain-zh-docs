---
title: "useStream"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/use-stream"
descriptionZh: "配置根组合式函数 useStream，读取状态、提交运行与恢复中断。"
status: "translated"
qualifiedName: "@langchain/vue/use-stream"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# useStream

> `@langchain/vue`

[`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream) 是 `@langchain/vue` 的根组合式函数。每个线程只需挂载一次。它管理线程生命周期、传输及一组持续可用的投影（`values`、`messages`、`toolCalls`、`interrupts`、`error`、`isLoading` 和发现映射）。

> **进一步了解：** 如果你刚开始使用 SDK，请先看**快速入门**。关于界面设计模式，请参阅 [LangChain 前端文档](https://docs.langchain.com/oss/javascript/langchain/frontend/overview)。

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)中的 [`ui-vue`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/ui-vue) 是一个用 `useStream` 构建的完整聊天应用，支持重新连接和重放。

## 选项 {#options}

选项按 `transport` 分为可辨识联合类型：

- **Agent Server**（默认）：省略 `transport`，或传入 `"sse"` 或 `"websocket"`。需要 `assistantId`，以及 `apiUrl` 或预先构建的 `client`。
- **自定义适配器**：传入 `AgentServerAdapter` 实例。组合式函数把所有命令和订阅交给适配器。参见[**传输方式**](https://reference.langchain.com/javascript/langchain-vue/transports)。

多数可在运行时变化的配置接受 Vue 响应式输入（`MaybeRefOrGetter<T>`）。可以传普通值、ref 或 getter；受支持的配置变化时，控制器会重新绑定。`assistantId` 和预先构建的 `client` 等字段在初始化时捕获，若要替换它们，需要重新挂载组件。

### 通用选项 {#common-options}

| 选项 | 类型 | 说明 |
| --- | --- | --- |
| `assistantId` | `string` | 助手或图的 ID。在 Agent Server 分支中必填，自定义适配器分支可省略，默认为 `"_"`。在初始化时捕获。 |
| `threadId` | `MaybeRefOrGetter<string \| null \| undefined>` | 绑定现有线程。传入 `null` 会在下次提交时启动新线程。值变化时会加载相应线程的初始数据并重新订阅。 |
| `initialValues` | `StateType` | 收到首个 `values` 事件前使用的初始状态值。 |
| `messagesKey` | `string` | 保存消息数组的状态键，默认为 `"messages"`。 |
| `onThreadId` | `(id: string) => void` | 服务器分配新线程 ID 时调用。 |
| `onCreated` | `(info: { runId: string }) => void` | 服务器接受此组合式函数提交的运行时调用。 |
| `onCompleted` | `(info: { runId?: string; reason: "success" \| "error" \| "interrupt" \| "stopped" }) => void` | 运行的流式传输阶段结束时调用。重新接入的在途运行可能没有 `runId`。 |
| `tools` | `HeadlessToolImplementation[]` | 无界面工具。匹配的中断会自动用处理函数的返回值解决。参见**中断**。 |
| `onTool` | `OnToolCallback` | 监听无界面工具的生命周期事件：`start`、`success`、`error`。 |

### Agent Server 分支（[`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-vue/AgentServerOptions)） {#agent-server-branch-agentserveroptions}

| 选项 | 类型 | 说明 |
| --- | --- | --- |
| `apiUrl` | `MaybeRefOrGetter<string>` | 与 LangGraph 兼容的 Agent Server 的基础 URL。 |
| `client` | `Client` | 预先构建的 SDK 客户端，可代替 `apiUrl`。 |
| `apiKey` | `MaybeRefOrGetter<string>` | 转发给内置客户端的 API 密钥。 |
| `callerOptions`、`defaultHeaders` | `ClientConfig[...]` | 转发给内置客户端。 |
| `transport` | `"sse" \| "websocket"` | 内置网络传输方式，默认为 `"sse"`。 |
| `fetch` | `typeof fetch` | 可选的 SSE 传输 `fetch` 实现。 |
| `webSocketFactory` | `(url: string) => WebSocket` | WebSocket 传输可选的工厂函数。 |

### 自定义适配器分支（[`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-vue/CustomAdapterOptions)） {#custom-adapter-branch-customadapteroptions}

| 选项 | 类型 | 说明 |
| --- | --- | --- |
| `transport` | `AgentServerAdapter` | 适配器实例，完全替代内置传输栈。 |

在自定义适配器分支传入 `apiUrl`、`apiKey`、`fetch` 或 `webSocketFactory` 会导致编译错误。

## 返回值 {#return-values}

响应式字段是 `Readonly<ShallowRef<T>>` 或 `ComputedRef<T>`。在 `<script setup>` 里用 `.value` 读取；Vue 会在 `<template>` 里自动解包，因此可直接读取。

| 属性或方法 | 类型 | 说明 |
| --- | --- | --- |
| `values` | `ShallowRef<StateType>` | 根 `values` 通道的最新快照，必要时回退到 `initialValues ?? {}`。 |
| `messages` | `ShallowRef<BaseMessage[]>` | 根消息投影，合并 `messages` 通道的增量和 `values.messages` 快照。 |
| `toolCalls` | `ShallowRef<AssembledToolCall[]>` | 从根运行组装的工具调用；原指南列出的字段有 `status`、`args`、`result` 和 `aiMessageId`。 |
| `interrupt` / `interrupts` | `ComputedRef<Interrupt \| undefined>` / `ShallowRef<Interrupt[]>` | 最新的根中断和全部根中断。脚本用 `stream.interrupt.value?.value` 读取载荷，模板用 `stream.interrupt.value`。 |
| `isLoading` | `ComputedRef<boolean>` | 有运行正在进行或初始数据尚未加载完毕时为真。 |
| `isThreadLoading` | `ComputedRef<boolean>` | 线程的初始数据仍在加载时为真。 |
| `hydrationPromise` | `ComputedRef<Promise<void>>` | 活动线程的初始数据加载结束时完成，由 `useStream` 使用。 |
| `error` | `ComputedRef<unknown>` | 最新的传输错误或初始数据加载错误。 |
| `threadId` | `ComputedRef<string \| null>` | 当前绑定的线程 ID。 |
| `subagents` | `ShallowRef<ReadonlyMap<string, SubagentDiscoverySnapshot>>` | 线程上子智能体的发现快照，只包含标识信息，不含消息或工具调用。 |
| `subgraphs` | `ShallowRef<ReadonlyMap<string, SubgraphDiscoverySnapshot>>` | 在本次运行中发现的子图。 |
| `subgraphsByNode` | `ShallowRef<ReadonlyMap<string, readonly SubgraphDiscoverySnapshot[]>>` | 相同的子图快照，以产生子图的图节点为键。 |
| `submit(input, options?)` | 函数 | 在绑定的线程上派发一次新运行。 |
| `stop(options?)` | `(options?: { cancel?: boolean }) => Promise<void>` | 默认取消活动运行并断开连接。传入 `{ cancel: false }` 时只断开。 |
| `disconnect()` | `() => Promise<void>` | 断开客户端但不取消运行，相当于 `stop({ cancel: false })`。 |
| `respond(response, options?)` | 函数 | 带响应载荷恢复一个中断，由 `options.interruptId` 或 `namespace` 指定目标。 |
| `respondAll(responsesById, options?)` | 函数 | 用一条命令恢复同一检查点的多个待处理中断，传入从 `interruptId` 到响应的映射。 |
| `getThread()` | `() => ThreadStream \| undefined` | 返回绑定的 `ThreadStream`，供低层协议访问；尚未绑定线程时返回 `undefined`。 |
| `client` | `Client` | 绑定的客户端；自定义适配器分支使用 `HttpAgentServerAdapter` 的客户端。 |
| `assistantId` | `string` | 解析后的助手 ID；包含自定义适配器的回退值 `"_"`。 |

> **版本说明：** 上表保留了指南对工具调用字段的原有描述。使用本页所对应版本时，请以 [`AssembledToolCall` 的类型](https://reference.langchain.com/javascript/langchain-vue/AssembledToolCall) 为准：工具执行输出使用 `output` 字段。

> **Vue 版本说明：** [`useStream` 的对应版本实现](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L717-L749) 返回的是普通对象，不会替你解包其中的 ref。 表中模板写法适用于已解包的字段。如果保留普通 `stream` 对象，读取中断载荷应使用 `stream.interrupt.value?.value`；也可先把 `interrupt` 解构为顶层 ref，再在模板使用 `interrupt?.value`。详见 [Vue 模板中的 ref 解包规则](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#caveat-when-unwrapping-in-templates)。

## `submit()` 选项 {#submit-options}

`submit()` 接收 `Partial<StateType>` 作为输入。`messages` 的类型已扩宽，可接收 `BaseMessage` 实例，也可接收单条消息。要恢复待处理中断，请使用 `stream.respond()`。

| 选项 | 类型 | 说明 |
| --- | --- | --- |
| `config` | `{ configurable?, tags?, recursion_limit?, ... }` | 转发给服务器的运行配置。 |
| `metadata` | `Record<string, unknown>` | 运行元数据。 |
| `multitaskStrategy` | `"rollback" \| "interrupt" \| "reject" \| "enqueue"` | 有活动运行时如何处理新的提交。参见**提交队列**。 |
| `forkFrom` | `string` | 从指定检查点 ID 分叉，启动新运行；用于编辑或重试。参见**从检查点分叉和编辑**。 |
| `interruptBefore`、`interruptAfter` | `string[]` | 用于断点调试。 |
| `runId` | `string` | 预先生成运行 ID，用于乐观界面更新或遥测。 |
| `durability` | `"async" \| "sync" \| "exit"` | 检查点持久化策略。 |
| `context` | `unknown` | 运行时上下文，有别于 `config.configurable`。 |
| `feedbackKeys` | `string[]` | LangSmith 集成相关配置。 |
| `threadId` | `string` | 覆盖本次提交的线程；派发前会将组合式函数绑定到该 `threadId`。 |
| `onError` | `(error: unknown) => void` | 针对单次提交的错误回调。传输层的 `stream.error` 存储仍会更新。 |

## 停止运行与响应中断 {#stopping-a-run-and-responding-to-interrupts}

### `stop()` {#stop}

`stream.stop()` 默认取消活动运行：断开客户端传输，在服务器上调用 `client.runs.cancel`，并将 `isLoading` 设为 `false`。已经收到的消息和状态值会保留。可以无条件调用，没有活动运行时不会执行操作。

```vue
<button :disabled="!stream.isLoading" @click="() => void stream.stop()">
  Stop
</button>
```

若只需断开客户端而不取消服务器端执行，可传入 `{ cancel: false }`，或调用 `stream.disconnect()`。

### `disconnect()` {#disconnect}

`stream.disconnect()` 是 `stop({ cancel: false })` 的别名。对于允许加入或重新加入的界面，如果客户端离开流后智能体仍应继续运行，请使用此方法。

### `respond(response, options?)` {#respondresponse-options}

恢复一个待处理中断。省略 `options.interruptId` 时，`respond()` 会从新到旧检查 `stream.getThread()?.interrupts`，恢复其中第一个还没有被之前的 `respond()` 调用处理的条目。只有一个中断待处理时可安全省略；否则请传入 `options.interruptId`（若中断来自子图，还需传入 `options.namespace`）。参见**中断**。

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

用一条命令恢复同一检查点上的多个待处理中断，例如多个并行的工具授权提示。`responsesById` 将每个待处理的 `interruptId` 映射到响应；命名空间会在内部通过 `getThread()?.interrupts` 解析。

```ts
await stream.respondAll({
  [interruptA.id]: { approved: true },
  [interruptB.id]: { approved: false },
});
```

### `hydrationPromise` {#hydrationpromise}

线程初始数据加载成功或失败时，`stream.hydrationPromise.value` 会兑现或拒绝。组合式函数每次绑定新的 `threadId` 都会创建一个新的 Promise。`useStream` 会直接依赖这个 Promise，普通的 `useStream` 应用很少需要自行读取它。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream)：将原生支持 v2 流协议的运行时绑定到 Vue Composition API。投影使用 Vue ref，模板可自动解包，脚本可交给 computed 或 watch。

### 接口 {#interfaces}

- [`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn)：Vue 绑定中的 useStream 返回类型；响应式投影遵循 Vue 的引用约定。

### 类型别名 {#types}

- [`UseStreamOptions`](https://reference.langchain.com/javascript/langchain-vue/UseStreamOptions)
- [`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-vue/AgentServerOptions)
- [`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-vue/CustomAdapterOptions)
- [`UseStreamResult`](https://reference.langchain.com/javascript/langchain-vue/UseStreamResult)：完整解析后的流句柄类型的便捷别名。
- [`AnyStream`](https://reference.langchain.com/javascript/langchain-vue/AnyStream)：擦除具体状态类型的流句柄，适用于只向选择器转交流而不直接读取 values 的辅助函数与包装组件，对应 React 的 AnyStream。
