---
title: "setThreadId"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter/setThreadId"
descriptionZh: "将此传输重新绑定到另一个线程。"
status: "translated"
qualifiedName: "@langchain/react/AgentServerAdapter/setThreadId"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L51"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# setThreadId

所属类型：[`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter#member-setThreadId-7)。

将此传输重新绑定到另一个线程。如果适配器实现了此方法，每次框架绑定或重新绑定活动线程时，`client.threads.stream(threadId, { transport })` 都会调用它，包括在 `threadId: null` 的控制器上首次调用 `submit()` 时再生成的 ID。实现此方法后，适配器只需构造一次（构造时可以不传 `threadId`），在得知活动线程后复用，不必在出现线程 ID 时拆除并重建自定义传输。此方法为可选；在构造时固定 `threadId` 的适配器可以省略它，此时会忽略每次调用传入的 `threadId`，保持之前的行为。

## 签名 {#signature}

```javascript
setThreadId(threadId: string)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="threadId"></span>`threadId` | `string` | 是 | 要新绑定的线程 ID。 |

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L51)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
