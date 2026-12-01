---
title: "Suspense"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/suspense"
descriptionZh: "使用 Vue 的 Suspense，在初始线程快照加载时显示备用内容。"
status: "translated"
qualifiedName: "@langchain/vue/suspense"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# Suspense

> `@langchain/vue`

[`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream) 通过响应式 ref 提供 `hydrationPromise`。可以在 `async setup()` 中等待它，也可以等初始数据加载后再渲染模板。借助 Vue 内置的 `<Suspense>`，初始线程快照加载时可以先显示备用内容。

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)中的 [ui-vue](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/ui-vue) 应用演示了如何用 `useStream` 重新连接和重放事件。

## 基本用法 {#basic-usage}

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  threadId: "t-42",
});

await stream.hydrationPromise.value;
</script>

<template>
  <ChatTranscript :messages="stream.messages" />
</template>
```

把读取线程数据的组件放在 Vue 的 `<Suspense>` 中，初始数据加载期间就能渲染备用内容：

```vue
<template>
  <Suspense>
    <template #default>
      <Chat />
    </template>
    <template #fallback>
      <Spinner />
    </template>
  </Suspense>
</template>
```

改变 `threadId` 会创建新的 `hydrationPromise`。切换线程时，需要等待新的 Promise。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`useStream`](https://reference.langchain.com/javascript/langchain-vue/useStream)：将原生支持 v2 流协议的运行时绑定到 Vue Composition API。投影使用 Vue ref，模板可自动解包，脚本可交给 computed 或 watch。
