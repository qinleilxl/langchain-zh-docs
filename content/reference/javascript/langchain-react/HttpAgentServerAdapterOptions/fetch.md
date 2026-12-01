---
title: "fetch"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/fetch"
descriptionZh: "可选的 `fetch` 替代实现，会转发给 SSE 传输。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapterOptions/fetch"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L59"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# fetch

所属类型：[`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions#member-fetch-3)。

可选的 `fetch` 替代实现，会转发给 SSE 传输。可用于身份验证代理、Next.js 路由处理函数或注入模拟实现的测试。同时提供 `webSocketFactory` 时，此项会被忽略。

## 签名 {#signature}

```javascript
fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L59)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
