---
title: Join & rejoin streams
titleZh: 连接与重连流
source: https://docs.langchain.com/oss/python/langchain/frontend/join-rejoin
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Join & rejoin streams（连接与重连流）

> 断开与运行中智能体的流式连接，并在稍后重新接入

Join & rejoin（连接与重连）让客户端可以断开一个正在运行的智能体数据流，而不停止智能体，稍后还能重新接入。客户端离线期间，智能体仍在服务器端执行；重新连接后，数据流从上次离开的位置继续。

> **说明**
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/python/langgraph/local-server)。请用 `langgraph dev` 在本地运行智能体，或将其[部署到 LangSmith](https://docs.langchain.com/langsmith/deployment)后使用此模式。

## Why join & rejoin?（为什么要支持连接与重连？） {#why-join-rejoin}

传统流式传输 API 将客户端与服务器紧密绑定：客户端一旦断开，数据流就丢失了。连接与重连将两者解耦，可用于这些场景：

- **网络中断**：手机用户在不同基站或 Wi-Fi 网络之间切换后，可以无缝接续。
- **页面导航**：用户离开聊天页面后再回来，仍可接上此前的进度。
- **移动端挂起**：应用被操作系统挂起后，回到前台时可重新接入数据流。
- **长时间任务**：智能体执行耗时数分钟的研究、代码生成或数据分析任务时，用户无需一直开着页面。
- **跨设备接续**：在手机上发起对话，稍后在电脑上恢复连接。

## Core concepts（核心概念） {#core-concepts}

连接与重连模式涉及三个关键机制：绑定线程、保存线程 ID，以及断开后按同一个 ID 重新连接。

| 方法或选项 | 用途 |
| - | - |
| `threadId` | 将数据流绑定到需要观察的 LangGraph 线程。 |
| `onThreadId` | 持久保存新建的线程 ID，让组件重新挂载时可以重连。 |
| `stream.disconnect()` | 仅在客户端断开数据流，智能体在服务器端继续运行。 |
| 用相同的 `threadId` 重新挂载 | 重新接入该线程正在进行的任务。 |

> **说明**
>
> **重连模式使用 `stream.disconnect()`，不要使用 `stream.stop()`。** 默认情况下，`stream.stop()` **会取消当前运行**：它既断开客户端连接，也在服务器上取消运行。要离开后再重连，请调用 `stream.disconnect()`（等同于 `stop({ cancel: false })`），这样智能体在你离开期间仍会继续处理。
>
> 如果要在应用代码中显式取消执行，请使用 `stream.stop()` 或 [`client.runs.cancel`](https://reference.langchain.com/python/langgraph-sdk/_async/runs/RunsClient/cancel)。

## Setting up `useStream`（配置 `useStream`） {#setting-up-usestream}

配置的关键是持久保存 `threadId`。组件用相同的线程 ID 重新挂载时，数据流会接上该线程的当前状态及任何尚未结束的运行。

> **说明**
>
> 示例使用 `useStream<typeof myAgent>`，使流状态具备类型安全。参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview#type-inference) 后端的类型推断说明。

<details>
<summary>React</summary>

```tsx
import { useStream } from "@langchain/react";
import { useCallback, useState } from "react";

function Chat() {
  const [connected, setConnected] = useState(true);
  const [mountKey, setMountKey] = useState(0);
  const [threadId, setThreadId] = useState<string | null>(
    () => sessionStorage.getItem("activeThreadId"),
  );

  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "join_rejoin",
    threadId,
    onThreadId(id) {
      setThreadId(id);
      if (id) sessionStorage.setItem("activeThreadId", id);
    },
  });

  const disconnect = useCallback(() => {
    void stream.disconnect();
    setConnected(false);
  }, [stream]);

  const rejoin = useCallback(() => {
    setMountKey((key) => key + 1);
    setConnected(true);
  }, []);

  return (
    <div key={mountKey}>
      <ConnectionStatus connected={connected} />
      <MessageList messages={stream.messages} />
      <ChatControls
        stream={stream}
        threadId={threadId}
        connected={connected}
        onDisconnect={disconnect}
        onRejoin={rejoin}
      />
    </div>
  );
}
```

</details>

<details>
<summary>Vue</summary>

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { ref } from "vue";

const connected = ref(true);
const mountKey = ref(0);
const threadId = ref<string | null>(sessionStorage.getItem("activeThreadId"));

const stream = useStream<typeof myAgent>({
  apiUrl: "http://localhost:2024",
  assistantId: "join_rejoin",
  threadId,
  onThreadId(id) {
    threadId.value = id;
    if (id) sessionStorage.setItem("activeThreadId", id);
  },
});

function disconnect() {
  void stream.disconnect();
  connected.value = false;
}

function rejoin() {
  mountKey.value += 1;
  connected.value = true;
}
</script>

<template>
  <div :key="mountKey">
    <ConnectionStatus :connected="connected" />
    <MessageList :messages="stream.messages" />
    <ChatControls
      :stream="stream"
      :threadId="threadId"
      :connected="connected"
      @disconnect="disconnect"
      @rejoin="rejoin"
    />
  </div>
</template>
```

</details>

<details>
<summary>Svelte</summary>

```svelte
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  let connected = $state(true);
  let mountKey = $state(0);
  let threadId = $state<string | null>(sessionStorage.getItem("activeThreadId"));

  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "join_rejoin",
    threadId: () => threadId,
    onThreadId(id) {
      threadId = id;
      if (id) sessionStorage.setItem("activeThreadId", id);
    },
  });

  function disconnect() {
    void stream.disconnect();
    connected = false;
  }

  function rejoin() {
    mountKey += 1;
    connected = true;
  }
</script>

<div key={mountKey}>
  <ConnectionStatus {connected} />
  <MessageList messages={stream.messages} />
  <ChatControls
    {threadId}
    {connected}
    onDisconnect={disconnect}
    onRejoin={rejoin}
  />
</div>
```

</details>

<details>
<summary>Angular</summary>

```ts
import { Component, signal } from "@angular/core";
import { injectStream } from "@langchain/angular";

@Component({
  selector: "app-chat",
  template: `
    <connection-status [connected]="connected()" />
    <message-list [messages]="stream.messages()" />
    <chat-controls
      [stream]="stream"
      [threadId]="threadId()"
      [connected]="connected()"
      (disconnect)="disconnect()"
      (rejoin)="rejoin()"
    />
  `,
})
export class ChatComponent {
  threadId = signal<string | null>(sessionStorage.getItem("activeThreadId"));
  connected = signal(true);
  mountKey = signal(0);

  stream = injectStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "join_rejoin",
    threadId: this.threadId,
    onThreadId: (id) => {
      this.threadId.set(id);
      if (id) sessionStorage.setItem("activeThreadId", id);
    },
  });

  disconnect() {
    void this.stream.disconnect();
    this.connected.set(false);
  }

  rejoin() {
    this.mountKey.update((key) => key + 1);
    this.connected.set(true);
  }
}
```

</details>

## Submitting messages（提交消息） {#submitting-messages}

照常提交消息即可。将数据流绑定到线程 ID 后，组件稍后重新挂载时才能接上同一段对话：

```ts
stream.submit({ messages: [{ type: "human", content: text }] });
```

## Disconnecting from a stream（断开数据流） {#disconnecting-from-a-stream}

调用 `stream.disconnect()` 即可离开数据流，而不取消运行。智能体在服务器端继续处理。

```ts
await stream.disconnect();
// equivalent to: await stream.stop({ cancel: false })
```

这里**不要**使用 `stream.stop()`，因为它默认会取消服务器上的运行。

调用 `disconnect()` 后：

- `stream.isLoading` 变为 `false`。
- 应用自己的 `connected` 标志也应变为 `false`。
- 消息列表保留断开之前收到的所有消息。
- 智能体在服务器端继续运行。
- 在重新接入前，不会收到新消息。

## Rejoining a stream（重新接入数据流） {#rejoining-a-stream}

要重连，请用保存的线程 ID 重新挂载数据流的消费组件。React 示例通过改变 `mountKey` 实现；在其他框架里，可采用等效的重新挂载或条件渲染方式：

```ts
setMountKey((key) => key + 1);
setConnected(true);
```

重连后：

- `connected` 变为 `true`。
- 断开期间生成的消息会补发。
- 新消息恢复实时推送。
- 若智能体仍在运行，`stream.isLoading` 变为 `true`；若已结束，则立即收到最终状态。

## Best practices（最佳实践） {#best-practices}

- **用 `disconnect()` 断开后重连，用 `stop()` 取消运行**：用户离开页面或应用退到后台时，调用 `stream.disconnect()`。“停止”或“取消”之类的按钮应调用 `stream.stop()` 或 [`client.runs.cancel`](https://reference.langchain.com/python/langgraph-sdk/_async/runs/RunsClient/cancel)。
- **始终保存线程 ID**：没有它就无法重连。可将 ID 同时放在组件状态和持久存储里，以便恢复。
- **清楚展示连接状态**：让用户随时知道看到的是实时更新，还是断开时留下的快照。
- **页面恢复可见时自动重连**：使用 Page Visibility API（页面可见性 API），在用户回到标签页时自动接入。
- **设置合理的超时**：如果重连尝试耗时太长，改为获取线程历史。
- **清理失效线程**：用户重新开始，或后端报告线程不可用时，删除持久保存的线程 ID。

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/join-rejoin.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
