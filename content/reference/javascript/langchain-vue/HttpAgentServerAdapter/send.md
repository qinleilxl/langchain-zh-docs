---
title: send
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/send
descriptionZh: 发送协议命令，可直接返回命令响应、错误响应，也可以不返回响应。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter.send
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L125
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# send

> `HttpAgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

发送协议命令，可直接返回命令响应、错误响应，也可以不返回响应。

## 签名 {#signature}

```typescript
send(command: Command): Promise<CommandResponse | ErrorResponse | void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `command` | `Command` | 是 | 要通过传输发送的协议命令。 |

## 返回值 {#returns}

`Promise`，兑现值可能是 `CommandResponse`、`ErrorResponse` 或 `void`。

返回 [HttpAgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter#member-send-4)。

## 相关类型 {#related-types}

[`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L125)。
