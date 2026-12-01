---
title: HttpAgentServerAdapter
kind: class
source: https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter
descriptionZh: 实现 Agent Server 协议的 HTTP 适配器，支持 SSE 和 WebSocket。
status: translated
qualifiedName: @langchain/vue/HttpAgentServerAdapter
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L73
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# HttpAgentServerAdapter

> `@langchain/vue` 类

v1 将 `TransportAdapter` 加上可选的高层功能后，以 `AgentServerAdapter` 名义公开。改名是为了反映接口的职责：它约定完整的 Agent Server 协议，并不只负责网络传输。任何满足该接口的对象都可作为 `useStream` 的底层适配器。发布计划见 `plan-custom-transport.md` 第 4 节。

新增的可选方法让适配器能够返回线程状态和历史记录，框架不必为此另行并行发起 HTTP 请求。`useStream.hydrate()` 会优先调用适配器提供的 `getState?()`；若适配器没有提供该方法，则回退到 `client.threads.getState`。不能提供这些数据的适配器可以省略对应方法。

为保持向后兼容，仍会导出旧名 `TransportAdapter`，其结构类型与新名称相同。新代码应使用 `AgentServerAdapter`。

## 签名 {#signature}

```javascript
class HttpAgentServerAdapter
```

## 实现 {#implements}

- [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter)

## 构造函数 {#constructors}

### `constructor` {#member-constructor-0}

`constructor →  HttpAgentServerAdapter`

[查看 `constructor()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/constructor)。

## 属性 {#properties}

### `apiUrl` {#member-apiUrl-0}

`apiUrl: string`

### `getState` {#member-getState-1}

`getState: () => Promise<__type | null>`

仅 SSE 传输支持读取线程状态。WebSocket 委托不提供此方法，因而 `StreamController` 会回退到 `client.threads.getState()`。

### `threadId` {#member-threadId-2}

`threadId: string`

此传输当前所指向的线程 ID。

## 方法 {#methods}

### `close` {#member-close-0}

`close →  Promise<void>`

关闭传输并释放底层资源。

[查看 `close()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/close)。

### `events` {#member-events-1}

`events →  AsyncIterable<Message>`

从远端读取协议消息流。WebSocket 传输的所有事件共用一条连接时使用此方法。

[查看 `events()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/events)。

### `open` {#member-open-2}

`open →  Promise<void>`

打开底层连接，例如完成 WebSocket 握手。对于 HTTP 或 SSE 传输，此方法不会执行操作。

[查看 `open()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/open)。

### `openEventStream` {#member-openEventStream-3}

`openEventStream →  EventStreamHandle`

打开独立的、按条件筛选的 SSE 事件流。每次调用都使用给定筛选条件新建服务器连接。若传输不支持为每次订阅单独建立流（例如 WebSocket），则返回 `undefined`。此时调用方应回退到基于命令的订阅，通过 `events` 接收事件。

> **版本说明：** 上文介绍的是通用适配器约定。这个类的 [固定版本实现](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L133) 在 WebSocket 模式下调用 `openEventStream()` 时会抛出异常。应通过 `send()` 与 `events()` 进行协议订阅，不要依赖它返回 `undefined`。

**重放约定。** 实现必须缓冲为该线程或此次运行发出的事件，并向每个筛选条件匹配的新流重放这些事件。SDK 的共享流切换机制依赖此约定：当新订阅扩宽联合筛选条件时，SDK 会打开一个新流，并预期收到从 `seq=0` 开始的完整运行事件历史。客户端使用 `event_id` 去重。

SDK 还会等 `run.start` 在服务器端完成线程提交后再打开连接，以避免 `404: Thread not found`。在这段等待期间已发出的事件必须同样交付给稍后才打开的流。v2 协议服务器通过每次运行各自的有限重放缓冲区实现这一点，自定义适配器应采用相同的行为。

[查看 `openEventStream()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/openEventStream)。

### `send` {#member-send-4}

`send →  Promise<void | CommandResponse | ErrorResponse>`

发送命令，并可选地返回即时响应。

[查看 `send()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/send)。

### `setThreadId` {#member-setThreadId-5}

参见 `TransportAdapter.setThreadId`。

[查看 `setThreadId()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/HttpAgentServerAdapter/setThreadId)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L73)。
