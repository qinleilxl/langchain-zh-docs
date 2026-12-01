---
title: "provideStream 与上下文"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/sharing-streams"
descriptionZh: "通过 Vue 的 provideStream 和 useStreamContext 在组件子树中共享同一个流。"
status: "translated"
qualifiedName: "@langchain/vue/sharing-streams"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# provideStream 与上下文

> `@langchain/vue`

[`provideStream`](https://reference.langchain.com/javascript/langchain-vue/provideStream) 让组件子树共享同一个 [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream) 实例，无需逐层传递 props。它接收与 `useStream` 相同结构的选项。任意后代组件均可用 [`useStreamContext`](https://reference.langchain.com/javascript/langchain-vue/useStreamContext) 读取已绑定的流。

## 基本用法 {#basic-usage}

在父组件的 `<script setup>` 中调用 `provideStream`：

```vue
<!-- ChatContainer.vue -->
<script setup lang="ts">
import { provideStream } from "@langchain/vue";

provideStream({ assistantId: "agent", apiUrl: "http://localhost:2024" });
</script>

<template>
  <ChatHeader />
  <MessageList />
  <MessageInput />
</template>
```

子组件通过 `useStreamContext` 读取共享句柄：

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useStreamContext } from "@langchain/vue";

const stream = useStreamContext();

// In scripts, stream fields are refs.
const count = computed(() => stream.messages.value.length);
</script>

<template>
  <header>
    <!-- In templates, Vue auto-unwraps refs. -->
    <span v-if="stream.isLoading">Thinking…</span>
    <span v-if="stream.error != null">Error occurred</span>
    <span>{{ count }} messages</span>
  </header>
</template>
```

如果没有祖先组件调用过 `provideStream()`，`useStreamContext()` 会同步抛出异常。

配套的组合式函数（如 `useMessages`、`useToolCalls`）可以直接使用 `useStreamContext` 返回的句柄：

```vue
<script setup lang="ts">
import { useMessages, useStreamContext } from "@langchain/vue";

const stream = useStreamContext();
const messages = useMessages(stream);
</script>
```

## 使用 `LangChainPlugin` 设置应用级默认值 {#app-wide-defaults-with-langchainplugin}

只需安装一次插件，此后调用 `useStream` 时就不必反复传入 `apiUrl` 或 `client`：

```ts
import { createApp } from "vue";
import { LangChainPlugin } from "@langchain/vue";
import App from "./App.vue";

const app = createApp(App);
app.use(LangChainPlugin, { apiUrl: "http://localhost:2024" });
app.mount("#app");
```

然后便可在任意组件中调用：

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const stream = useStream({ assistantId: "agent" });
</script>
```

后续调用会自动继承 `apiUrl`、`apiKey` 和 `client`，每个流的 `assistantId` 仍由调用它的组件单独指定。

## 类型推断 {#type-inference}

把智能体的品牌类型传给 `useStreamContext`，即可推断状态、工具调用和子智能体的类型：

```vue
<script setup lang="ts">
import type { agent } from "./agent";
import { useStreamContext } from "@langchain/vue";

const stream = useStreamContext<typeof agent>();
</script>
```

其效果与直接调用 `useStream<typeof agent>()` 相同。另见**类型安全**。

## 嵌套布局（多智能体） {#nested-layouts-multi-agent}

在不同的父组件中分别调用 `provideStream`，每个组件子树就会获得各自的流句柄：

```vue
<template>
  <div class="grid">
    <ResearchPanel />
    <WriterPanel />
  </div>
</template>
```

```vue
<!-- ResearchPanel.vue -->
<script setup lang="ts">
import { provideStream } from "@langchain/vue";
provideStream({ assistantId: "researcher", apiUrl: "http://localhost:2024" });
</script>
```

## 自定义适配器 {#custom-adapters}

`provideStream` 支持与 `useStream` 相同的可辨识联合选项类型，其中也包括自定义的 `AgentServerAdapter`：

```vue
<script setup lang="ts">
import { provideStream, HttpAgentServerAdapter } from "@langchain/vue";

const transport = new HttpAgentServerAdapter({
  apiUrl: "/api/chat",
  threadId: "thread-123",
});

provideStream({ transport });
</script>
```

参见[**传输方式**](https://reference.langchain.com/javascript/langchain-vue/transports)。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`provideStream`](https://reference.langchain.com/javascript/langchain-vue/provideStream)：创建共享的 useStream 实例，通过 Vue 的 provide 和 inject 将它提供给后代组件。
- [`useStreamContext`](https://reference.langchain.com/javascript/langchain-vue/useStreamContext)：从最近一个调用过 provideStream() 的祖先组件读取共享流实例。若祖先未提供流，则抛出异常。

### 常量 {#constants}

- [`LangChainPlugin`](https://reference.langchain.com/javascript/langchain-vue/LangChainPlugin)：向所有 Vue 组件提供 LangGraph 配置默认值，使应用中的 useStream 可以沿用这些配置。
