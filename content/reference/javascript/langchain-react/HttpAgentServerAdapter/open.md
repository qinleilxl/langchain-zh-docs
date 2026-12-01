---
title: "open"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/open"
descriptionZh: "打开底层连接，如执行 WebSocket 握手。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/open"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L121"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# open

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-open-2)。

打开底层连接，如执行 WebSocket 握手。对于 HTTP/SSE 传输，此方法不执行任何操作。

## 签名 {#signature}

```javascript
open(): Promise<void>
```

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L121)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
