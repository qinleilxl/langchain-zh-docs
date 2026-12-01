---
title: "openEventStream"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/openEventStream"
descriptionZh: "按给定的筛选条件打开独立的 SSE 事件流。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter/openEventStream"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L133"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# openEventStream

所属类型：[`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter#member-openEventStream-3)。

按给定的筛选条件打开独立的 SSE 事件流。每次调用创建一个新的服务端连接。

**重放约定：** 服务端应缓存线程或运行发出的事件，并在每个符合筛选条件的新流中重放。SDK 扩大订阅范围时会新开连接，并从 `seq=0` 接收完整运行历史，客户端通过 `event_id` 去重。为避免 `404: Thread not found`，SDK 还会等 `run.start` 在服务端提交线程后才打开连接，因此缓存也须覆盖等待期间发出的事件。自定义后端应像 v2 协议服务器一样为每次运行维护有上限的重放缓冲区。

**WebSocket 分支：** 上游描述沿用了通用适配器的约定，但此具体类在 WebSocket 委托不支持打开 SSE 流时会抛出错误。该分支请通过 `events()` 和协议命令订阅。

## 签名 {#signature}

```javascript
openEventStream(params: SubscribeParams): EventStreamHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="params"></span>`params` | `SubscribeParams` | 是 | 构建独立 SSE 订阅所用的筛选和重放条件。 |

## 返回值 {#returns}

`EventStreamHandle`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L133)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
