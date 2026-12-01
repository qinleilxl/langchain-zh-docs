---
title: "asyncCaller"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/asyncCaller"
descriptionZh: "控制 SSE 和命令 HTTP 请求的重试及并发。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapterOptions/asyncCaller"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L65"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# asyncCaller

所属类型：[`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions#member-asyncCaller-1)。

控制 SSE 和命令 HTTP 请求的重试及并发。省略时直接使用原生 `fetch`，不会自动重试，与构造 `ProtocolSseTransportAdapter` 时不传此选项相同。

## 签名 {#signature}

```javascript
asyncCaller: AsyncCaller
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L65)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
