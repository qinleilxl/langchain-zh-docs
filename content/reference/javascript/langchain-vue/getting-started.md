---
title: "快速入门"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/getting-started"
descriptionZh: "安装 Vue SDK 并用 useStream 建立第一个流式聊天界面。"
status: "translated"
qualifiedName: "@langchain/vue/getting-started"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 快速入门

> `@langchain/vue`

`@langchain/vue` 提供 [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream) 组合式函数，以及一组配套的选择器。根组合式函数始终提供线程状态、消息、工具调用和中断。每个视图不一定都会用到子智能体消息、媒体流、提交队列、消息元数据或原始通道，这些数据由选择器按需建立带引用计数的订阅。

> **进一步了解：** 如需端到端教程和界面设计模式，请参阅 [LangChain 前端文档](https://docs.langchain.com/oss/javascript/langchain/frontend/overview)。

## 安装 {#installation}

```bash
npm install @langchain/vue @langchain/core
```

**对等依赖：** `vue`（^3.5）和 `@langchain/core`。

## 创建第一个聊天界面 {#your-first-chat}

每个线程只挂载一次 `useStream`。指定正在运行的智能体服务器，然后渲染 `messages`：

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const { messages, submit, isLoading } = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});
</script>

<template>
  <div v-for="(msg, i) in messages" :key="msg.id ?? i">
    {{ msg.content }}
  </div>
  <button
    :disabled="isLoading"
    @click="submit({ messages: [{ type: 'human', content: 'Hello!' }] })"
  >
    Send
  </button>
</template>
```

将 `langgraph.json` 中的图名称用作 `assistantId`。

## 工作原理 {#mental-model}

`@langchain/vue` 的接口分为两层：

1. **根组合式函数（`useStream`）。** 管理线程生命周期和传输，并提供始终可用的投影，包括 `values`、`messages`、`toolCalls`、`interrupts`、`error`、`isLoading` 以及用于发现子智能体和子图的映射。每个线程只挂载一次。
2. **配套组合式函数。** 首个使用该订阅的组件挂载时建立订阅，随后按引用计数维护；最后一个使用方卸载时释放。适用于特定命名空间、子智能体、子图、消息、扩展通道或媒体流。

```tsx
import { useStream, useMessages, useSubmissionQueue } from "@langchain/vue";

function Chat() {
  const stream = useStream({ assistantId: "agent", apiUrl: "/api" });

  // Root: free read, no new subscription.
  const messages = useMessages(stream); // same as stream.messages

  // Scoped: opens a subscription on mount.
  const queue = useSubmissionQueue(stream);
}
```

关键在于：**不渲染某个子智能体消息的视图，也不会产生该子智能体的网络流量。** 订阅随组件树建立和释放。

## 可运行的示例 {#runnable-examples}

[流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)收录了基于这些组合式函数构建的端到端应用。克隆仓库后，可从 `typescript/` 工作区运行任一示例：

| 示例 | 展示内容 |
| --- | --- |
| [`ui-vue`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/ui-vue) | 支持浏览器重新连接和重放的聊天应用。流式传输中途刷新页面后可重新接入。 |
| [`multimodal`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/multimodal) | 从指定作用域的图节点流式传输文本、图像、音频和视频。 |
| [`a2ui`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/a2ui) | 使用 `custom:a2ui` 扩展通道渲染生成式界面。 |
| [`react-custom-transport`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/react-custom-transport) | 将 `useStream` 接入自行实现的后端传输。 |
| [`streaming`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/streaming) | 处理消息、子图、子智能体以及人在回路（HITL）等场景的终端脚本。 |

## 后续阅读 {#where-to-go-next}

- [`useStream`](https://reference.langchain.com/javascript/langchain-vue/use-stream)：根组合式函数的所有选项、回调与返回值。
- [选择器](https://reference.langchain.com/javascript/langchain-vue/selectors)：指定作用域的状态、提交队列、消息元数据和原始事件。
- [中断](https://reference.langchain.com/javascript/langchain-vue/interrupts)：暂停运行，等待人工审批、编辑或无界面工具执行结果。
- [分叉与编辑](https://reference.langchain.com/javascript/langchain-vue/fork-from-checkpoint)：从先前的检查点编辑或重试一轮对话。
- [子智能体](https://reference.langchain.com/javascript/langchain-vue/subagents)：使用惰性订阅显示子智能体和嵌套子图。
- [多模态](https://reference.langchain.com/javascript/langchain-vue/multimodal)：从指定作用域的图节点流式传输音频、图像、视频和文件。
- [传输方式](https://reference.langchain.com/javascript/langchain-vue/transports)：通过 SSE 或 WebSocket 连接 Agent Server，或接入自己的后端适配器。
- [类型安全](https://reference.langchain.com/javascript/langchain-vue/type-safety)：通过 `typeof agent` 和共享流类型实现完整的类型推断。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream)：将原生支持 v2 流协议的运行时绑定到 Vue Composition API。投影使用 Vue ref，模板可自动解包，脚本可交给 computed 或 watch。
