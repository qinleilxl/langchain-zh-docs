---
title: "SubagentDiscoverySnapshot"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot"
descriptionZh: "记录线程内子智能体的身份、命名空间和运行状态。"
status: "translated"
qualifiedName: "@langchain/react/SubagentDiscoverySnapshot"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L442"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# SubagentDiscoverySnapshot

> `@langchain/react`

记录某个线程中正在运行的子智能体的轻量发现信息。

根订阅通过 `tools` 和 `lifecycle` 频道立即填充发现信息。消息、工具调用和自定义扩展等内容投影则通过选择器 Hook 按命名空间延迟打开。

## 相关指南 {#related-docs}

- [OpenUI](https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/openui)

## 签名 {#signature}

```javascript
interface SubagentDiscoverySnapshot
```

## 属性 {#properties}

### `completedAt` {#member-completedAt-0}

类型：`Date | null`。

任务工具结束时的实际时间。如果仍在运行，则为 `null`。

### `depth` {#member-depth-1}

类型：`number`。

距根节点的嵌套深度，根节点为 0。

### `error` {#member-error-2}

类型：`string | undefined`。

子智能体失败时的错误消息。

### `id` {#member-id-3}

类型：`string`。

创建此子智能体的工具调用 ID。

### `name` {#member-name-4}

类型：`string`。

子智能体类型，例如 `"researcher"`。

### `namespace` {#member-namespace-5}

类型：`readonly string[]`。

此子智能体所发出每个事件的命名空间前缀。

### `output` {#member-output-6}

类型：`unknown`。

子智能体完成后的原始输出数据。

### `parentId` {#member-parentId-7}

类型：`string | null`。

父子智能体的 ID；如果直接从根节点启动，则为 `null`。

### `startedAt` {#member-startedAt-8}

类型：`Date`。

任务工具开始运行时的实际时间。

### `status` {#member-status-9}

类型：`"error" | "running" | "complete"`。

从任务工具事件推导出的生命周期状态。

### `taskInput` {#member-taskInput-10}

类型：`string | undefined`。

传给子智能体的任务说明。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
