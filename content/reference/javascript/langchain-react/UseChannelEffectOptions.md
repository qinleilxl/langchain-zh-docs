---
title: "UseChannelEffectOptions"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions"
descriptionZh: "配置逐事件回调、错误处理、目标范围及订阅开关。"
status: "translated"
qualifiedName: "@langchain/react/UseChannelEffectOptions"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L435"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# UseChannelEffectOptions

> `@langchain/react`

`useChannelEffect` 的选项。在投影选项（`bufferSize`、`replay`）基础上，加入逐事件回调、可选的错误处理函数、`target` 范围及 `enabled` 开关。

## 签名 {#signature}

```javascript
interface UseChannelEffectOptions
```

## 继承自 {#extends}

- `ChannelEffectOptions`

## 属性 {#properties}

### `bufferSize` {#member-bufferSize-0}

类型：`number`。

投影快照最多保留的事件数，默认 4096。这个上限让依赖事件重放的发现 Hook 能够应对突发的词元或媒体事件流，而不丢失最早的生命周期事件。

### `enabled` {#member-enabled-1}

类型：`boolean`。

控制是否启用订阅。设为 `false` 时不会建立订阅，也不会投递事件。默认 `true`。可切换此值来暂停埋点，例如用户正在查看其他线程时无需卸载组件。

### `onError` {#member-onError-2}

类型：`(error: unknown) => void`。

当 `onEvent` 抛出错误时调用。未提供时会吞掉 `onEvent` 抛出的错误，避免一次失败的投递阻塞共享存储的通知循环或其他使用者。

### `onEvent` {#member-onEvent-3}

类型：`(event: Event) => void`。

连接期间，每观察到一个事件就调用一次。

### `replay` {#member-replay-4}

类型：`boolean`。

决定是否开启实际订阅并接收重放的历史事件。此投影选项默认为 `true`。不需要重放时可设为 `false`，仅查看根事件总线的实时事件。另见 `useChannelEffect` 在 Hook 层的默认值。

### `target` {#member-target-5}

类型：`SelectorTarget`。

将事件限定在子智能体、子图或显式命名空间内。默认为根命名空间。
