---
title: "send"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/send"
descriptionZh: "发送一条命令，并且可以立即返回响应。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/send"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L125"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# send

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-send-4)。

发送一条命令，并且可以立即返回响应。

## 签名 {#signature}

```javascript
send(command: Command): Promise<void | CommandResponse | ErrorResponse>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="command"></span>`command` | `Command` | 是 | 需要通过传输层发送的协议命令。 |

## 返回值 {#returns}

`Promise<void | CommandResponse | ErrorResponse>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L125)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
