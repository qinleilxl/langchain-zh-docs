---
title: "useChannelEffect"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useChannelEffect"
descriptionZh: "逐个处理流式事件，适合埋点、日志及其他副作用。"
status: "translated"
qualifiedName: "@langchain/react/useChannelEffect"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L478"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useChannelEffect

> `@langchain/react`

这是 `useChannel` 的副作用版本。它不会返回事件缓冲区来驱动组件重新渲染。只要 Hook 仍处于挂载状态，每个事件都会触发一次 `onEvent`，适合埋点、日志及其他无需等待的副作用。

```tsx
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

使用说明：

- `onEvent` 和 `onError` 从 ref 读取。每次渲染都传入新的闭包也可以，不会重新订阅。
- 如果有 `useChannel` 使用者订阅同一组频道，二者共用一个按引用计数管理的底层订阅，因此每组频道只需一个服务端订阅。
- `replay` 默认为 `false`（只处理实时事件）。只有确实需要处理或重新处理历史事件时，才设为 `true`。
- Hook 挂载前已缓冲的事件不会再次投递。

## 签名 {#signature}

```javascript
useChannelEffect(stream: AnyStream, channels: readonly Channel[], options: UseChannelEffectOptions)
```

## 参数 {#parameters}

### `stream` {#stream}

类型：`AnyStream`。必填。

### `channels` {#channels}

类型：`readonly Channel[]`。必填。

### `options` {#options}

类型：`UseChannelEffectOptions`。必填。

## 返回值 {#returns}

`void`
