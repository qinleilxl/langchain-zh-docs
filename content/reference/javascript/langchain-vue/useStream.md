---
title: useStream
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useStream
descriptionZh: 原生支持 v2 流协议的运行时在 Vue Composition API 中的绑定。
status: translated
qualifiedName: @langchain/vue/useStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L451
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useStream

> `@langchain/vue` 函数

原生支持 v2 流协议的运行时在 Vue Composition API 中的绑定。

返回句柄中的各项投影都是 Vue ref。模板会自动解包，脚本可将它们传给 `computed` 或 `watch`。子智能体、子图及任意命名空间内的投影，可通过配套的选择器组合式函数读取：`useMessages`、`useToolCalls`、`useValues`、`useMessageMetadata`、`useSubmissionQueue`、`useExtension`、`useChannel`，以及媒体相关组合式函数。

## 签名 {#signature}

```javascript
useStream<T = Record<string, unknown>, InterruptType = unknown, ConfigurableType extends object = Record<string, unknown>>(options: UseStreamOptions<InferStateType<T>>): UseStreamReturn<T, InterruptType, ConfigurableType>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `options` | `UseStreamOptions<InferStateType<T>>` | 是 |  |

## 返回值 {#returns}

`UseStreamReturn<T, InterruptType, ConfigurableType>`

## 示例 {#examples}

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});
</script>

<template>
  <div v-for="msg in stream.messages.value" :key="msg.id">
    {{ msg.content }}
  </div>
  <button @click="stream.submit({ messages: [{ type: 'human', content: 'Hi' }] })">
    Send
  </button>
</template>
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L451)
