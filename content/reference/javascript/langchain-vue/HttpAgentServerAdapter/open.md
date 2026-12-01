---
title: open
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/open
descriptionZh: 打开底层连接，例如完成 WebSocket 握手。对于 HTTP/SSE 传输，调用此方法不会执行任何操作。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter.open
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L121
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# open

> `HttpAgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

打开底层连接，例如完成 WebSocket 握手。对于 HTTP/SSE 传输，调用此方法不会执行任何操作。

## 签名 {#signature}

```javascript
open(): Promise<void>
```

## 返回值 {#returns}

连接打开后兑现的 `Promise<void>`。

返回 [HttpAgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter#member-open-2)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L121)。
