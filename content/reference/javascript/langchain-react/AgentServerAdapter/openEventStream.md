---
title: "openEventStream"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter/openEventStream"
descriptionZh: "打开一个独立、带过滤器的 SSE 事件流。"
status: "translated"
qualifiedName: "@langchain/react/AgentServerAdapter/openEventStream"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L87"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# openEventStream

所属类型：[`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter#member-openEventStream-5)。

打开一个独立、带过滤器的 SSE 事件流。每次调用都会按所给过滤器新建连接。如果传输不支持每个订阅独享的流（例如 WebSocket），则返回 `undefined`；调用者此时应通过 `events` 回退到基于命令的订阅。

**重放约定：** 实现必须缓冲为该线程或运行发出的事件，并在每个符合过滤条件的新流中重放这些事件。SDK 切换共享流时依赖这一行为：订阅过滤器扩大覆盖范围后，SDK 将打开新的流，并预期从 `seq=0` 起收到完整运行历史（客户端按 `event_id` 去重）。SDK 还会等 `run.start` 在服务端提交线程后再打开连接，以免出现 `404: Thread not found`，因此这段等待期间发出的事件也必须投递给稍后打开的流。v2 协议服务器为每次运行维护有容量上限的重放缓冲区；自定义适配器也应采用这一行为。

## 签名 {#signature}

```javascript
openEventStream(params: SubscribeParams): EventStreamHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="params"></span>`params` | `SubscribeParams` | 是 | 订阅条件，包括协议支持的通道、命名空间、深度或重放起点。 |

## 返回值 {#returns}

`EventStreamHandle`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L87)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
