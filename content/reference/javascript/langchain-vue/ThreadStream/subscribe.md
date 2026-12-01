---
title: subscribe
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/subscribe
descriptionZh: 订阅底层协议频道并接收事件。
status: translated
qualifiedName: @langchain/vue/ThreadStream.subscribe
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1761-L1773
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# subscribe

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

订阅底层协议频道并接收事件。如果要读取已组装的投影，请使用按需创建投影的属性：`thread.messages`、`thread.values`、`thread.toolCalls`、`thread.subgraphs`、`thread.subagents` 或 `thread.output`。

使用频道名或频道数组重载订阅具名的 `custom:<name>` 频道时，可直接得到自定义数据，而不是外层的事件对象。传入 `SubscribeParams` 对象时，保留完整的协议事件。这里的 `Channel` 和 `Event` 均指 `@langchain/protocol` 中的类型。

## 签名 {#signature}

```typescript
async subscribe<TChannel extends Channel>(
  channel: TChannel,
  options?: SubscribeOptions
): Promise<
  SubscriptionHandle<EventForChannel<TChannel>, YieldForChannel<TChannel>>
>;
async subscribe<const TChannels extends readonly Channel[]>(
  channels: TChannels,
  options?: SubscribeOptions
): Promise<
  SubscriptionHandle<EventForChannels<TChannels>, YieldForChannels<TChannels>>
>;
async subscribe(params: SubscribeParams): Promise<SubscriptionHandle<Event>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `channel` | `TChannel` | 是 | 要订阅的频道。也可使用其他重载传入频道数组或完整的 `SubscribeParams`。 |
| `options` | `SubscribeOptions` | 否 | 可选的订阅筛选条件（频道由单独的参数指定）。 |

## 返回值 {#returns}

返回 `Promise`，结果为可以异步迭代的 `SubscriptionHandle`。返回值的事件类型取决于所用重载和频道。

补充源码：[`types.ts`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/types.ts#L42)。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-subscribe-6)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1761-L1773)。
