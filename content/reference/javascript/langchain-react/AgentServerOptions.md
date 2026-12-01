---
title: AgentServerOptions
kind: alias
source: https://reference.langchain.com/javascript/langchain-react/AgentServerOptions
descriptionZh: 定义通过内置 SSE 或 WebSocket 连接 Agent Server 的 React 流选项。
status: translated
qualifiedName: @langchain/react/AgentServerOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L45
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# AgentServerOptions

> `@langchain/react`

通过内置传输连接 Agent Server 的选项类型，转用 SDK 的 `StreamAgentServerOptions<StateType>`。省略 `transport` 时默认使用 SSE，也可明确指定 `"sse"` 或 `"websocket"`。连接选项详见 [`useStream` 的 Agent Server 分支](https://reference.langchain.com/javascript/langchain-react/use-stream#agent-server-branch-agentserveroptions)。

## 签名 {#signature}

```javascript
AgentServerOptions: StreamAgentServerOptions<StateType>
```
