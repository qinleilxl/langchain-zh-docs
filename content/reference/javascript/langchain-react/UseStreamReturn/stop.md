---
title: "stop"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/stop"
descriptionZh: "停止当前线程正在进行的运行。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/stop"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L231"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# stop

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-stop-4)。

停止当前线程正在进行的运行。默认取消服务端运行并断开客户端连接。若只想离开，稍后再接入，可传 `{ cancel: false }` 或调用 `disconnect()`。调用后立即将 `isLoading` 设为 `false`，保留现有状态值和消息。

## 签名 {#signature}

```javascript
stop(options?: StreamStopOptions): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="options"></span>`options` | `StreamStopOptions` | 否 | 可选择是否同时取消服务端运行；默认取消。 |

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L231)。
