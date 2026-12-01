---
title: provideStream
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/provideStream
descriptionZh: 创建共享的 useStream 实例，通过 Vue 的 provide 和 inject 将其提供给所有后代组件。
status: translated
qualifiedName: @langchain/vue/provideStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L85
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# provideStream

> `@langchain/vue` 函数

创建共享的 `useStream` 实例，通过 Vue 的 `provide` 和 `inject` 将其提供给所有后代组件。

在父组件的 `<script setup>` 中调用该函数后，子组件即可用 `useStreamContext()` 读取此流。

## 签名 {#signature}

```javascript
provideStream<T = Record<string, unknown>, InterruptType = unknown, ConfigurableType extends object = Record<string, unknown>>(options: UseStreamOptions<Record<string, unknown>>): UseStreamReturn<T>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `options` | `UseStreamOptions<Record<string, unknown>>` | 是 |  |

## 返回值 {#returns}

`UseStreamReturn<T>`

流实例，与直接调用 `useStream` 得到的实例相同。

## 示例 {#examples}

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

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L85)
