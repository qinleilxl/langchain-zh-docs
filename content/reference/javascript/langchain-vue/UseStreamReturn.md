---
title: UseStreamReturn
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn
descriptionZh: Vue 的 useStream 返回类型，包括实时投影、线程状态和提交、停止及响应方法。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L99
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# UseStreamReturn

> `@langchain/vue` 接口

Vue 绑定中的 `useStream` 返回类型。

响应式接口遵循 Vue 约定：

- 数据投影是 `Readonly<ShallowRef<T>>` 或 `ComputedRef<T>`，值应当视为不可变快照。在脚本中使用 `.value`；解构为组件顶层的 ref 后，模板可以自动解包。
- `submit`、`stop` 和 `respond` 等命令式操作是普通函数，不需要解包 ref。
- 初始化时捕获的标识信息（`client`、`assistantId`）以普通值公开。如需更换绑定的智能体或客户端，应重新挂载组合式函数。

> **版本说明：** [对应版本的 `useStream` 实现](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L717-L749) 返回的是普通对象，因此保留 `stream` 时，模板中的 `stream.messages` 等嵌套属性仍是 ref。请先把所需字段解构到顶层，或在条件、循环和其他表达式中明确使用 `stream.messages.value` 等。参见 [Vue 模板解包规则](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#caveat-when-unwrapping-in-templates)。

## 签名 {#signature}

```typescript
interface UseStreamReturn
```

## 属性 {#properties}

### `assistantId` {#member-assistantId-0}

`readonly assistantId: string`

线程在整个生命周期中绑定的助手 ID。

### `client` {#member-client-1}

`readonly client: Client`

用于创建线程流的 LangGraph SDK 客户端。

### `error` {#member-error-2}

`readonly error: ComputedRef<unknown>`

当前运行或初始数据加载中观察到的最近错误。未发生错误时为 `undefined`。开始新的提交时会先清空。

### `hydrationPromise` {#member-hydrationPromise-3}

`readonly hydrationPromise: ComputedRef<Promise<void>>`

活动线程的初始数据加载结束时完成。`async setup()` 可等待 `stream.hydrationPromise.value`，实现类似 Suspense 的等待边界。每次 `threadId` 变化时都会创建新的 Promise。

### `interrupt` {#member-interrupt-4}

`readonly interrupt: ComputedRef<Interrupt<InterruptType> | undefined>`

`interrupts[0]` 的便捷别名。只有一个待处理中断时，多数界面可用它指向目标。没有活动中断时为 `undefined`。

[查看 `interrupt` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/interrupt)。

### `interrupts` {#member-interrupts-5}

`readonly interrupts: Readonly<ShallowRef<Interrupt<InterruptType>[]>>`

活动线程根命名空间中观察到的所有未处理中断。通过生命周期事件和输入事件填充，初始加载时也会从 `thread.getState()` 取得数据。新运行开始或由 `respond` 解决中断时，会先清空。

### `isLoading` {#member-isLoading-6}

`readonly isLoading: ComputedRef<boolean>`

当前线程上有运行正在启动或已经开始执行时为真。根命名空间的生命周期事件驱动这一状态：`running` 对应 `true`，终止阶段对应 `false`。可据此禁用提交按钮、显示加载状态。

### `isThreadLoading` {#member-isThreadLoading-7}

`readonly isThreadLoading: ComputedRef<boolean>`

对活动线程的初始 `thread.getState()` 请求尚未完成时为真。它与 `isLoading` 不同：只表示首次提交前用于填充 `values` 和 `messages` 的一次性读取。

### `messages` {#member-messages-8}

`readonly messages: Readonly<ShallowRef<BaseMessage[]>>`

根消息投影，由两个来源实时合并：

1. `messages` 通道增量：运行时发出的 `message-start`、`content-block-delta` 和 `message-finish` 等令牌级事件，用于逐令牌更新。
2. `values.messages` 快照：提供权威顺序，以及没有逐令牌传输的消息，例如用户输入、工具结果或子智能体转发的消息。

如果后端只发出 `values` 事件，没有 `messages` 通道，每次值更新只会显示完整消息，不会逐令牌流式渲染。这由后端或运行时决定，Vue 层呈现服务器实际发送的内容。此投影等价于不传目标时的 `useMessages(stream)`。

### `subagents` {#member-subagents-9}

`readonly subagents: Readonly<ShallowRef<ReadonlyMap<keyof SubagentStates & string extends never ? string : keyof SubagentStates & string, SubagentDiscoverySnapshot>>>`

根运行中发现的子智能体。如果流按 DeepAgent 进行类型标注，映射的键会收窄为品牌类型声明的子智能体名称，即 `keyof InferSubagentStates<T>`。

### `subgraphs` {#member-subgraphs-10}

`readonly subgraphs: Readonly<ShallowRef<ReadonlyMap<string, SubgraphDiscoverySnapshot>>>`

根运行中发现的子图。只有观察到至少一个更深的命名空间以前者为前缀时，才将其识别为子图。此判断根据生命周期流推导：即使服务器为普通函数节点（如嵌套 StateGraph 示例中的 `orchestrator` 和 `writer`）发出带命名空间的生命周期事件，这些节点也不会出现在此列表。分类只会升级，并会追溯：第一条后代事件到达后，条目就随即出现。

### `subgraphsByNode` {#member-subgraphsByNode-11}

`readonly subgraphsByNode: Readonly<ShallowRef<ReadonlyMap<string, readonly SubgraphDiscoverySnapshot[]>>>`

按产生子图的图节点（例如 `addNode("visualizer_0", …)`）索引。并行分支和循环可多次调用同一节点，因此每个值都是保持插入顺序的数组。与 `subgraphs` 同步更新。

### `threadId` {#member-threadId-12}

`readonly threadId: ComputedRef<string | null>`

控制器绑定的线程 ID。在首次提交创建或选择线程之前为 `null`；若显式提供 `threadId`，则加载后绑定。

### `toolCalls` {#member-toolCalls-13}

`readonly toolCalls: Readonly<ShallowRef<InferToolCalls<T>[]>>`

由 `tools` 通道在根命名空间组装的工具调用。每一项都是解析过的 `AssembledToolCall`，包含名称、参数和 ID，可用于审批界面或传给无界面工具处理函数。若用智能体品牌或工具列表标注流的类型，各项会通过 `InferToolCalls` 收窄。这与不传目标时的 `useToolCalls(stream)` 等价。

### `values` {#member-values-14}

`readonly values: Readonly<ShallowRef<StateType>>`

根命名空间上最近的 `values` 通道快照，是服务器在每次超级步之后看到的线程状态。每个根 `values` 事件都会更新它，但逐令牌增量不会更新。直接渲染 `stream.values.value.messages` 时就会一次显示完整消息，而不是逐令牌显示。需要令牌流请使用 `messages` 或 `useMessages`。此字段等价于 `useValues(stream)`。

## 方法 {#methods}

### `disconnect` {#member-disconnect-0}

断开客户端但保留服务器运行。`stop({ cancel: false })` 的别名。

[查看 `disconnect` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/disconnect)。

### `getThread` {#member-getThread-1}

返回绑定的 `ThreadStream`；线程完成初始加载或首次提交完成前，此值为 `undefined`。界面开发优先使用投影和选择器；原始订阅、状态命令等低层协议操作才需要此方法。

[查看 `getThread` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/getThread)。

### `respond` {#member-respond-2}

将响应载荷发送到发生中断的命名空间以恢复运行。省略 `options.interruptId` 时，从新到旧遍历 `getThread()?.interrupts`，选择尚未被此前调用解决的第一项。它可能是根中断，也可能是子图中断，不一定是只反映根中断的 `interrupt`（`interrupts[0]`）。只有一个中断待处理时可安全省略；否则请显式传入 ID。

若省略 `options.namespace`，则按 ID 从 `getThread()?.interrupts` 查找，仅在 ID 未知时回退到根命名空间 `[]`。可以传入 `options.update`、`options.goto`，使状态更新或定向跳转在恢复所在的超级步一同执行，对应 LangGraph 的 `Command(resume, update, goto)`。恢复后的运行会生成一个同时反映二者的检查点，因此人工审核卡片可以在回答中断的同时把消息写入状态，不需要额外写入、生成中间检查点或出现界面闪动。消息可使用普通对象或 `@langchain/core` 的 `BaseMessage` 实例，序列化与 `submit()` 相同。

[查看 `respond` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/respond)。

### `respondAll` {#member-respondAll-3}

用一条命令恢复同一检查点上多个待处理中断。对于多个并行的工具授权提示等情形，需要用此方法；依次调用 `respond` 不能处理同一检查点上的多个中断。`responsesById` 将每个待处理的 `interruptId` 映射到其响应，各项可有不同载荷。与 `submit()` 一样，可通过 `options.config` 和 `options.metadata` 将配置和元数据加入恢复后的运行。

[查看 `respondAll` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/respondAll)。

### `stop` {#member-stop-4}

停止当前线程的活动运行。默认取消服务器端运行并断开客户端。需要支持加入和重新加入时，传入 `{ cancel: false }` 或改用 `disconnect`。立即将 `isLoading` 设为 `false`，同时保留已收到的状态值和消息。

[查看 `stop` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/stop)。

### `submit` {#member-submit-5}

在绑定的线程上启动一次新运行。`input` 按 `Partial<StateType>` 定型，因此 IDE 会自动建议根组合式函数中声明的状态字段。

[查看 `submit` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/submit)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L99)。
