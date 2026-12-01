---
title: useChannel
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useChannel
descriptionZh: 订阅命名空间内的原始协议事件并读取有界缓冲区。
status: translated
qualifiedName: @langchain/react/useChannel
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L411
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useChannel

> `@langchain/react`

需要直接访问原始事件时，可用此 Hook 订阅同一命名空间的一个或多个通道。它返回带容量上限的原始协议事件缓冲区。

同一个线程内，缓冲区会跨连续运行保留并收集事件。可用它实现事件日志或读取自定义通道的事件流（例如 `["custom:redaction-stats"]`）。如果只需要单个 `custom:<name>` 通道的最新数据，优先用 [`useExtension`](https://reference.langchain.com/javascript/langchain-react/useExtension)。通常读取消息、工具调用或状态值时，分别使用 [`useMessages`](https://reference.langchain.com/javascript/langchain-react/useMessages)、[`useToolCalls`](https://reference.langchain.com/javascript/langchain-react/useToolCalls) 和 [`useValues`](https://reference.langchain.com/javascript/langchain-react/useValues)。

## 签名 {#signature}

```javascript
useChannel(stream: AnyStream, channels: readonly Channel[], target?: SelectorTarget, options?: ChannelProjectionOptions): Event[]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `channels` | `readonly Channel[]` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |
| `options` | `ChannelProjectionOptions` | 否 |  |

## 返回值 {#returns}

`Event[]`
