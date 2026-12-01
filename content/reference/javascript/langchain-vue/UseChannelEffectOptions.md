---
title: UseChannelEffectOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/UseChannelEffectOptions
descriptionZh: useChannelEffect 的选项。
status: translated
qualifiedName: @langchain/vue/UseChannelEffectOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L300
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# UseChannelEffectOptions

> `@langchain/vue` 接口

`useChannelEffect` 的选项。在投影选项（`bufferSize` 和 `replay`）的基础上增加逐事件回调、可选的错误处理函数、响应式目标 `target` 和响应式启用开关 `enabled`。

## 签名 {#signature}

```javascript
interface UseChannelEffectOptions
```

## 继承 {#extends}

- `ChannelEffectOptions`

## 属性 {#properties}

### `bufferSize` {#member-bufferSize-0}

`bufferSize?: number`

投影快照中最多保留的事件数，默认为 4096。这让依靠历史重放来发现活动的组合式函数在遇到密集的令牌或媒体事件时，仍能保留较早的生命周期事件。

### `enabled` {#member-enabled-1}

`enabled?: MaybeRefOrGetter<boolean>`

控制是否订阅。为 `false` 时不会开启订阅，也不会派发事件。默认为 `true`，接受 ref 或 getter。

### `onError` {#member-onError-2}

`onError?: (error: unknown) => void`

`onEvent` 抛出异常时调用。未设置时会忽略该异常，以免单次派发错误阻塞共享存储的通知循环，或影响其他使用方。

### `onEvent` {#member-onEvent-3}

`onEvent: (event: Event) => void`

订阅开启期间，每观察到一条事件就调用一次。

### `replay` {#member-replay-4}

`replay?: boolean`

是否开启实际订阅并接收历史重放。继承的投影选项文档说明默认值是 `true`；具体到 Vue 的 `useChannelEffect`，默认值是 `false`，只接收实时事件。

### `target` {#member-target-5}

`target?: MaybeRefOrGetter<SelectorTarget>`

将事件限定到子智能体、子图或明确指定的命名空间。默认为根命名空间。可传 ref 或 getter，让响应式状态控制订阅范围。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L300)。
