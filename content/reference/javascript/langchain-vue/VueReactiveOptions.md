---
title: VueReactiveOptions
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/VueReactiveOptions
descriptionZh: 将选定的配置键包装为 MaybeRefOrGetter，以接入 Vue 的响应式系统。
status: translated
qualifiedName: @langchain/vue/VueReactiveOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/types.ts#L33
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# VueReactiveOptions

> `@langchain/vue` 类型别名

将选定的配置键包装为 `MaybeRefOrGetter`，以接入 Vue 的响应式系统。

例如，`assistantId`、`apiUrl` 或 `threadId` 可以传入普通值、Vue ref 或 getter。

## 签名 {#signature}

```javascript
VueReactiveOptions: { [K in keyof T]: K extends ReactiveOptionKeys ? MaybeRefOrGetter<T[K]> : T[K] }
```

## 示例 {#examples}

```typescript
const assistantId = ref("agent");
const apiUrl = computed(() => getApiUrl());

useStream({
  assistantId,        // Ref<string>
  apiUrl,             // ComputedRef<string>
  threadId: null,     // plain value (still works)
});
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/types.ts#L33)。
