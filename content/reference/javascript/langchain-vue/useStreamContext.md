---
title: useStreamContext
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useStreamContext
descriptionZh: 从最近一个调用过 provideStream() 的祖先组件获取共享流实例。
status: translated
qualifiedName: @langchain/vue/useStreamContext
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L135
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useStreamContext

> `@langchain/vue` 函数

从最近一个调用过 `provideStream()` 的祖先组件获取共享流实例。

如果没有祖先组件提供流，则抛出异常。

## 签名 {#signature}

```javascript
useStreamContext<T = Record<string, unknown>, InterruptType = unknown, ConfigurableType extends object = Record<string, unknown>>(): UseStreamReturn<T>
```

## 返回值 {#returns}

`UseStreamReturn<T>`

## 示例 {#examples}

### 示例 1 {#example-1}

```vue
<!-- MessageList.vue -->
<script setup lang="ts">
import { useStreamContext } from "@langchain/vue";

const { messages } = useStreamContext();
</script>

<template>
  <div v-for="(msg, i) in messages.value" :key="msg.id ?? i">
    {{ msg.content }}
  </div>
</template>
```

### 示例 2 {#example-2}

```vue
<script setup lang="ts">
import { useStreamContext } from "@langchain/vue";
import type { agent } from "./agent";

const { toolCalls } = useStreamContext<typeof agent>();
</script>
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/context.ts#L135)
