---
title: "getState"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter/getState"
descriptionZh: "通过 `GET /threads/:threadId/state` 或适配器自己的实现，读取当前线程最近的检查点状态。"
status: "translated"
qualifiedName: "@langchain/react/AgentServerAdapter/getState"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L118"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# getState

所属类型：[`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter#member-getState-3)。

通过 `GET /threads/:threadId/state` 或适配器自己的实现，读取当前线程最近的检查点状态。找到时结果包含 `values: StateType`，还可能包含 `next`、`tasks`、`metadata`、`checkpoint` 和 `parent_checkpoint`；找不到时为 `null`。若未实现此可选方法，`StreamController.hydrate` 回退到 `client.threads.getState()`。

## 签名 {#signature}

```javascript
getState<StateType = unknown>(): Promise<__type | null>
```

## 返回值 {#returns}

`Promise<__type | null>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L118)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
