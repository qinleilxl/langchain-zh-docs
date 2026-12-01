---
title: useChannelEffect
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useChannelEffect
descriptionZh: 这是 useChannel 用于处理副作用的对应接口。
status: translated
qualifiedName: @langchain/vue/useChannelEffect
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L341
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useChannelEffect

> `@langchain/vue` 函数

这是 `useChannel` 用于处理副作用的对应接口。它不返回响应式缓冲区，而是在调用作用域存续期间，每收到一条事件就调用一次 `onEvent`。它适合处理分析、日志记录等发出后无需等待结果的副作用。

```ts
useChannelEffect(stream, ["lifecycle", "tools"], {
  replay: false,
  onEvent(event) {
    sendAnalytics(event);
  },
  onError(error) {
    logger.error(error);
  },
});
```

响应式的 `channels`、`target` 或 `enabled` 变化时，会重新绑定订阅。底层订阅通过引用计数，与订阅条件相同的 `useChannel` 调用方共享。`replay` 默认为 `false`，因此只接收实时事件，不会重放副作用开始监听之前缓冲的事件。

请在组件的 `setup()` 或其他副作用作用域中调用，以便在 `onScopeDispose` 时清理订阅。

## 签名 {#signature}

```javascript
useChannelEffect(stream: AnyStream, channels: MaybeRefOrGetter<readonly Channel[]>, options: UseChannelEffectOptions)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `channels` | `MaybeRefOrGetter<readonly Channel[]>` | 是 |  |
| `options` | `UseChannelEffectOptions` | 是 |  |

## 返回值 {#returns}

`void`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L341)
