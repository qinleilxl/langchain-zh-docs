---
title: "threadId"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/threadId"
descriptionZh: "适配器指向的线程。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapterOptions/threadId"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L47"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# threadId

所属类型：[`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions#member-threadId-6)。

适配器指向的线程。此项为可选；省略时先构造未绑定的适配器，由框架通过 `HttpAgentServerAdapter.setThreadId` 建立绑定（`client.threads.stream` 会这样做）。例如，延迟创建线程时，只有第一次 `submit()` 后才知道 ID。

## 签名 {#signature}

```javascript
threadId: string
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L47)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
