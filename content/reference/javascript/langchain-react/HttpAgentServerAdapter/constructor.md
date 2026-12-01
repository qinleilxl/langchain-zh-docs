---
title: "constructor"
kind: "constructor"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/constructor"
descriptionZh: "用 `HttpAgentServerAdapterOptions` 构造默认的 SSE/HTTP 适配器。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/constructor"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L86"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# constructor

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-constructor-0)。

用 `HttpAgentServerAdapterOptions` 构造默认的 SSE/HTTP 适配器。提供 `webSocketFactory` 时改用 WebSocket；未指定 `threadId` 时先构造未绑定的适配器，再由框架重新绑定。

## 签名 {#signature}

```javascript
constructor(options: HttpAgentServerAdapterOptions): HttpAgentServerAdapter
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="options"></span>`options` | `HttpAgentServerAdapterOptions` | 是 | 后端 URL、线程绑定以及可选的传输配置。 |

## 返回值 {#returns}

`HttpAgentServerAdapter`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L86)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
