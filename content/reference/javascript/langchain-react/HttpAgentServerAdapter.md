---
title: "HttpAgentServerAdapter"
kind: "class"
source: "https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter"
descriptionZh: "使用 SSE 或 WebSocket 接入智能体服务器的内置适配器。"
status: "translated"
qualifiedName: "@langchain/react/HttpAgentServerAdapter"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport/agent-server.ts#L40"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# HttpAgentServerAdapter

> `@langchain/react`

这是 `TransportAdapter` 在 v1 中的公开名称，加入了可选的高级能力。改名是因为此接口表示完整的智能体服务器协议约定，而不仅是线路传输。任何满足此接口的对象都可以作为 `useStream` 调用的后端。发布计划见 `plan-custom-transport.md` 第 4 节。

这些额外的可选方法可让适配器提供线程状态和历史记录，而无需框架并行发起 HTTP 请求。如果实现了 `getState?()`，`useStream.hydrate()` 会调用它；否则会回退到 `client.threads.getState`。无法提供这些数据的适配器可以省略相应方法。

为保持向后兼容，仍然导出旧名称 `TransportAdapter`，它解析为同一结构类型。新代码应优先使用 `AgentServerAdapter`。

## 签名 {#signature}

```javascript
class HttpAgentServerAdapter
```

## 实现的接口 {#implements}

- `AgentServerAdapter`

## 构造函数 {#constructors}

### [`constructor()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/constructor) {#member-constructor-0}

返回类型：`HttpAgentServerAdapter`。

## 属性 {#properties}

### `apiUrl` {#member-apiUrl-0}

类型：`string`。

### `getState` {#member-getState-1}

类型：`() => Promise<__type | null>`。

仅 SSE 传输支持读取线程状态。WebSocket 委托对象会省略此属性，因此 `StreamController` 会回退到 `client.threads.getState()`。

### `threadId` {#member-threadId-2}

类型：`string`。

此传输当前指向的线程 ID。

## 方法 {#methods}

### [`close()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/close) {#member-close-0}

返回类型：`Promise<void>`。

关闭传输并释放底层资源。

### [`events()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/events) {#member-events-1}

返回类型：`AsyncIterable<Message>`。

流式传入来自远端的协议消息。WebSocket 传输使用此方法在同一连接上传递全部事件。

### [`open()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/open) {#member-open-2}

返回类型：`Promise<void>`。

打开底层连接，如执行 WebSocket 握手。对于 HTTP/SSE 传输，此方法不执行任何操作。

### [`openEventStream()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/openEventStream) {#member-openEventStream-3}

返回类型：`EventStreamHandle`。

打开一个独立、带过滤器的 SSE 事件流。每次调用都会按所给过滤器新建连接。如果传输不支持每个订阅独享的流（例如 WebSocket），则返回 `undefined`；调用者此时应通过 `events` 回退到基于命令的订阅。**重放约定：** 实现必须缓冲为该线程或运行发出的事件，并在每个符合过滤条件的新流中重放这些事件。SDK 切换共享流时依赖这一行为：订阅过滤器扩大覆盖范围后，SDK 将打开新的流，并预期从 `seq=0` 起收到完整运行历史（客户端按 `event_id` 去重）。SDK 还会等 `run.start` 在服务端提交线程后再打开连接，以免出现 `404: Thread not found`，因此这段等待期间发出的事件也必须投递给稍后打开的流。v2 协议服务器为每次运行维护有容量上限的重放缓冲区；自定义适配器也应采用这一行为。

### [`send()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/send) {#member-send-4}

返回类型：`Promise<void | CommandResponse | ErrorResponse>`。

发送一条命令，并且可以立即返回响应。

### [`setThreadId()`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/setThreadId) {#member-setThreadId-5}

参见 `TransportAdapter.setThreadId`。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
