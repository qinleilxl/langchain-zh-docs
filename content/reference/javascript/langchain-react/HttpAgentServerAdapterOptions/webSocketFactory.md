---
title: "webSocketFactory"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/webSocketFactory"
descriptionZh: "可选的 WebSocket 工厂函数。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapterOptions/webSocketFactory"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L70"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# webSocketFactory

所属类型：[`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions#member-webSocketFactory-7)。

可选的 WebSocket 工厂函数。提供后适配器将切换到 WebSocket 模式，完全跳过 SSE。

## 签名 {#signature}

```javascript
webSocketFactory: (url: string) => WebSocket
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L70)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
