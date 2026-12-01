---
title: onEvent
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/onEvent
descriptionZh: 注册监听器，接收线程上的事件。
status: translated
qualifiedName: @langchain/vue/ThreadStream.onEvent
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1436
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# onEvent

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

注册监听器，接收线程上的每个不同事件。

SDK 会在内容订阅（调用 [`subscribe`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/subscribe) 创建）与生命周期监听器之间按 `event_id` 去重，同一 ID 只触发一次。没有 `event_id` 的事件则仍会触发监听器，因为这类事件无法去重。

`StreamController` 主要借此让发现机制处理事件，并接收范围较窄的内容订阅可能遗漏的深层嵌套中断。

## 签名 {#signature}

```javascript
onEvent(listener: (event: Event) => void): () => void
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `listener` | `(event: Event) => void` | 是 | 接收 `@langchain/protocol` 定义的事件。 |

## 返回值 {#returns}

返回用于取消监听的函数 `() => void`。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-onEvent-2)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1436)。
