---
title: "events"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/events"
descriptionZh: "流式传入来自远端的协议消息。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/events"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L129"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# events

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-events-1)。

流式传入来自远端的协议消息。WebSocket 传输使用此方法在同一连接上传递全部事件。

## 签名 {#signature}

```javascript
events(): AsyncIterable<Message>
```

## 返回值 {#returns}

`AsyncIterable<Message>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L129)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
