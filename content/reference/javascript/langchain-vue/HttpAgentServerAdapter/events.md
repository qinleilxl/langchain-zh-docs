---
title: events
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/events
descriptionZh: 以流的形式接收远端发来的协议消息。WebSocket 传输使用此方法，因为所有事件都共用一条连接。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter.events
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L129
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# events

> `HttpAgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

以流的形式接收远端发来的协议消息。WebSocket 传输使用此方法，因为所有事件都共用一条连接。

## 签名 {#signature}

```javascript
events(): AsyncIterable<Message>
```

## 返回值 {#returns}

`AsyncIterable<Message>`，可异步迭代收到的协议消息。

返回 [HttpAgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter#member-events-1)。

## 相关类型 {#related-types}

`Message` 来自 `@langchain/protocol`，表示传输层协议消息。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L129)。
