---
title: AgentServerAdapter
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter
descriptionZh: 可作为 useStream 底层适配器的完整 Agent Server 协议接口。
status: translated
qualifiedName: @langchain/vue/AgentServerAdapter
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L111
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# AgentServerAdapter

> `@langchain/vue` 接口

v1 将 `TransportAdapter` 加上可选的高层功能后，以 `AgentServerAdapter` 名义公开。改名是为了反映接口的职责：它约定完整的 Agent Server 协议，并不只负责网络传输。任何满足该接口的对象都可作为 `useStream` 的底层适配器。发布计划见 `plan-custom-transport.md` 第 4 节。

新增的可选方法让适配器能够返回线程状态和历史记录，框架不必为此另行并行发起 HTTP 请求。`useStream.hydrate()` 会优先调用适配器提供的 `getState?()`；若适配器没有提供该方法，则回退到 `client.threads.getState`。不能提供这些数据的适配器可以省略对应方法。

为保持向后兼容，仍会导出旧名 `TransportAdapter`，其结构类型与新名称相同。新代码应使用 `AgentServerAdapter`。

## 签名 {#signature}

```javascript
interface AgentServerAdapter
```

## 继承 {#extends}

- `TransportAdapter`

## 属性 {#properties}

### `threadId` {#member-threadId-0}

`readonly threadId: string`

适配器当前指向的线程 ID。

## 方法 {#methods}

### `close` {#member-close-0}

关闭传输并释放底层资源。 [查看 `close()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/close)。

### `events` {#member-events-1}

读取远端发来的协议消息流。 [查看 `events()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/events)。

### `getHistory` {#member-getHistory-2}

读取绑定线程的一段检查点历史。 [查看 `getHistory()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/getHistory)。

### `getState` {#member-getState-3}

读取绑定线程最近的检查点状态。 [查看 `getState()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/getState)。

### `open` {#member-open-4}

打开底层连接。 [查看 `open()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/open)。

### `openEventStream` {#member-openEventStream-5}

为筛选条件建立独立的 SSE 事件流。 [查看 `openEventStream()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/openEventStream)。

### `send` {#member-send-6}

发送协议命令，并可选地返回即时响应。 [查看 `send()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/send)。

### `setThreadId` {#member-setThreadId-7}

将传输重新绑定到另一个线程。 [查看 `setThreadId()` 的签名与参数](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/setThreadId)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L111)。
