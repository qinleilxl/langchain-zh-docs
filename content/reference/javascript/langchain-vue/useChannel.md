---
title: useChannel
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useChannel
descriptionZh: 订阅指定作用域的一组事件通道，并通过只读的响应式 ref 读取事件缓冲区。
status: translated
qualifiedName: @langchain/vue/useChannel
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L276
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useChannel

> `@langchain/vue` 函数

订阅指定作用域的一组事件通道，并通过只读的响应式 ref 读取事件缓冲区。

## 签名 {#signature}

```javascript
useChannel(stream: AnyStream, channels: readonly Channel[], target?: SelectorTarget, options?: ChannelProjectionOptions): Readonly<ShallowRef<Event[]>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `channels` | `readonly Channel[]` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |
| `options` | `ChannelProjectionOptions` | 否 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<Event[]>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L276)
