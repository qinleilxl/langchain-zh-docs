---
title: "getState"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/getState"
descriptionZh: "仅 SSE 传输支持读取线程状态。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/getState"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L84"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# getState

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-getState-1)。

仅 SSE 传输支持读取线程状态。WebSocket 委托对象会省略此属性，因此 `StreamController` 会回退到 `client.threads.getState()`。

## 签名 {#signature}

```javascript
getState: () => Promise<__type | null>
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L84)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
