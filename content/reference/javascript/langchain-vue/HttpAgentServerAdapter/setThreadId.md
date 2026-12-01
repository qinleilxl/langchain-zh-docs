---
title: setThreadId
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/setThreadId
descriptionZh: 将传输重新绑定到另一个线程。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter.setThreadId
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L116
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# setThreadId

> `HttpAgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

将传输重新绑定到另一个线程。 同时更新此实例的 `threadId`，并在底层传输实现了该方法的情况下继续转发。接口的重新绑定规则见 [`setThreadId`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/setThreadId)（从 `TransportAdapter` 继承）。

## 签名 {#signature}

```typescript
setThreadId(threadId: string): void
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `threadId` | `string` | 是 | 要绑定的线程 ID。 |

## 返回值 {#returns}

`void`。

返回 [HttpAgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter#member-setThreadId-5)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L116)。
