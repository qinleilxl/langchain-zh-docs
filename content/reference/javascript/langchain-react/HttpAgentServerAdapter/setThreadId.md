---
title: "setThreadId"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/setThreadId"
descriptionZh: "重新绑定适配器的线程 ID，并把同一 ID 转交给实现了 `setThreadId` 的底层传输。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/setThreadId"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L116"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# setThreadId

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-setThreadId-5)。

重新绑定适配器的线程 ID，并把同一 ID 转交给实现了 `setThreadId` 的底层传输。这样可以在首次提交获得线程 ID 后复用已创建的适配器。

## 签名 {#signature}

```javascript
setThreadId(threadId: string)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="threadId"></span>`threadId` | `string` | 是 | 要绑定到适配器及其委托传输的线程 ID。 |

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L116)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
