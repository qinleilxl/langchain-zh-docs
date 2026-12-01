---
title: SubagentDiscoverySnapshot
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/SubagentDiscoverySnapshot
descriptionZh: 线程内正在运行的子智能体的轻量发现记录。
status: translated
qualifiedName: @langchain/vue/SubagentDiscoverySnapshot
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L519
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# SubagentDiscoverySnapshot

> `@langchain/vue` 接口

线程内正在运行的子智能体的轻量发现记录。

根订阅会通过 `tools` 和 `lifecycle` 通道立即填充记录。`messages`、`toolCalls` 和自定义扩展等内容投影则按命名空间，由选择器按需订阅。

## 签名 {#signature}

```javascript
interface SubagentDiscoverySnapshot
```

## 属性 {#properties}

### `completedAt` {#member-completedAt-0}

`readonly completedAt: Date | null`

任务工具结束时的实际时钟时间；仍在运行时为 `null`。

### `depth` {#member-depth-1}

`readonly depth: number`

自根节点起的嵌套深度，根节点为 0。

### `error` {#member-error-2}

`readonly error: string | undefined`

子智能体失败时的错误消息。

### `id` {#member-id-3}

`readonly id: string`

创建该子智能体的工具调用 ID。

### `name` {#member-name-4}

`readonly name: string`

子智能体类型，例如 `"researcher"`。

### `namespace` {#member-namespace-5}

`readonly namespace: readonly string[]`

此子智能体发出的各事件的命名空间前缀。

### `output` {#member-output-6}

`readonly output: unknown`

子智能体完成后的原始输出载荷。

### `parentId` {#member-parentId-7}

`readonly parentId: string | null`

父子智能体 ID；如果直接从根节点创建则为 `null`。

### `startedAt` {#member-startedAt-8}

`readonly startedAt: Date`

任务工具启动时的实际时钟时间。

### `status` {#member-status-9}

`readonly status: "running" | "complete" | "error"`

从任务工具事件推导的生命周期状态。

### `taskInput` {#member-taskInput-10}

`readonly taskInput: string | undefined`

传给子智能体的任务描述。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L519)。
