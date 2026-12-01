---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/constructor
descriptionZh: 用给定选项创建 HTTP Agent Server 适配器。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter.constructor
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L86-L113
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# constructor

> `HttpAgentServerAdapter` 的构造函数，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

用给定选项创建适配器。提供 `webSocketFactory` 时选用 WebSocket；否则选用 SSE。未指定 `threadId` 时，可以稍后再绑定线程。

## 签名 {#signature}

```javascript
constructor(options: HttpAgentServerAdapterOptions): HttpAgentServerAdapter
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `options` | [`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapterOptions) | 是 | 构造选项，包括 API 地址、线程绑定和传输配置。 |

## 返回值 {#returns}

[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter) 实例。

返回 [HttpAgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter#member-constructor-0)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L86-L113)。
