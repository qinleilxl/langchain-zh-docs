---
title: openEventStream
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/openEventStream
descriptionZh: 打开一条独立的 SSE 事件流，并按指定条件筛选事件。每次调用都会使用给定的筛选条件新建服务器连接。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter.openEventStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L133-L140
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# openEventStream

> `HttpAgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

打开一条独立的 SSE 事件流，并按指定条件筛选事件。每次调用都会使用给定的筛选条件新建服务器连接。

在通用传输接口的约定中，若不支持为订阅建立独立的流，调用方应改用基于命令的订阅，并通过 [`events`](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/events) 接收事件。通用文档把不支持的情形描述为返回 `undefined`；但该具体实现进入 WebSocket 模式时会抛出异常，因此不要在该模式下调用此方法。

**重放约定。** 实现必须缓冲该线程或运行发出的事件，并向每条筛选条件匹配的新流重放这些事件。SDK 切换共享流时依赖此约定：当订阅的筛选条件扩大了所有订阅合并后的匹配范围，SDK 会打开一条新流，并从 `seq=0` 接收该次运行的完整事件历史。客户端根据 `event_id` 去重。

为避免收到 `404: Thread not found`，SDK 要等 `run.start` 在服务器端提交该线程后才打开流。因此，这段等待期间产生的事件也必须发送给稍后打开的流。协议 v2 的服务器为每次运行设置容量有限的重放缓冲区。自定义适配器应遵循同一约定。

## 签名 {#signature}

```javascript
openEventStream(params: SubscribeParams): EventStreamHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `params` | `SubscribeParams` | 是 | 要用于此次订阅的筛选条件。 |

## 返回值 {#returns}

`EventStreamHandle`，表示这条新的 SSE 连接。

返回 [HttpAgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter#member-openEventStream-3)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L133-L140)。
