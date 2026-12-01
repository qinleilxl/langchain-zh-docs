---
title: useMessages
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useMessages
descriptionZh: 读取根线程消息，或订阅指定命名空间的消息流。
status: translated
qualifiedName: @langchain/react/useMessages
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L169
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useMessages

> `@langchain/react`

订阅指定范围的 `messages` 流。传入 `stream`，还可传入子智能体、子图的快照或带命名空间的目标。

行为如下：

- 读取根级消息（不指定目标）时，直接返回 `stream.messages`，不会另行订阅。它实时合并 `messages` 通道的词元增量和 `values.messages` 快照（见 [`UseStreamReturn.messages`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/messages)）。因此，逐词元显示要求后端发送 `messages` 通道事件；仅发送 `values` 更新的后端会一次显示完整的一轮消息。
- 指定其他命名空间时，组件挂载会建立或共享该命名空间内按引用计数管理的 `messages` 订阅。最后一个监听该命名空间的组件卸载时，订阅自动关闭。

返回的消息始终是 `@langchain/core/messages` 中 `BaseMessage` 类的实例。

## 签名 {#signature}

```javascript
useMessages(stream: AnyStream, target?: SelectorTarget): BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |

## 返回值 {#returns}

`BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]`
