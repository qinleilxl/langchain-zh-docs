---
title: "Join & rejoin streams"
titleZh: "接入与重新接入流"
descriptionZh: "断开正在运行的智能体流并重新连接，而不停止服务端执行或丢失进度。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/join-rejoin
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 接入与重新接入流

> 断开并重新接入正在运行的智能体流

接入和重新接入功能让你从正在运行的智能体流断开，再稍后重新连接，而不必停止智能体。客户端离开时，智能体在服务端继续执行；客户端重连后会从断开的位置接着接收流。

> [!NOTE]
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/javascript/langgraph/local-server.md)。要使用此模式，请用 `langgraph dev` 在本地运行智能体，或[将其部署到 LangSmith](https://docs.langchain.com/langsmith/deployment.md)。

## 为什么要支持接入和重新接入？ {#why-join-&-rejoin}

传统流式 API 紧密耦合客户端和服务器：客户端一旦断开，流就会丢失。接入和重新接入功能解除这种耦合，支持以下场景：

* **网络中断**：移动端用户在基站或 Wi-Fi 网络之间切换时，可以无缝恢复
* **页面导航**：用户离开聊天页后再返回，不会丢失进度
* **移动应用切到后台**：应用被操作系统挂起后，回到前台即可重新接入流
* **长时间运行的任务**：智能体执行可能持续数分钟的研究、代码生成或数据分析任务时，用户不必一直打开页面
* **跨设备接续**：在手机上开始对话，再到电脑上重新接入

## 核心概念 {#core-concepts}

接入与重新接入模式包含三个关键机制：

| 方法或选项 | 用途 |
| - | - |
| `threadId` | 将流绑定到要观察的 LangGraph 线程 |
| `onThreadId` | 持久保存新建线程的 ID，让组件重新挂载时可以重连 |
| `stream.disconnect()` | 在客户端退出流，智能体在服务端继续运行 |
| 用相同的 `threadId` 重新挂载 | 重新接入该线程中正在执行的任务 |

> [!NOTE]
>
> **接入和重新接入使用 `stream.disconnect()`，而非 `stream.stop()`。** 默认情况下，`stream.stop()` **会取消当前运行**：它会断开客户端并取消服务端上的运行。若要离开后再重新接入，请调用 `stream.disconnect()`（`stop({ cancel: false })` 的别名），这样智能体就会在你离开时继续处理。
>
> 如需从应用代码明确取消执行，请使用 `stream.stop()` 或 [`client.runs.cancel`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/cancel)。

## 设置 `useStream` {#setting-up-usestream}

设置的关键是持久保存 `threadId`。组件用相同线程 ID 重新挂载时，流会接入该线程的当前状态，以及任何尚在运行的任务。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
> import { useCallback, useState } from "react";
>
> function Chat() {
>   const [connected, setConnected] = useState(true);
>   const [mountKey, setMountKey] = useState(0);
>   const [threadId, setThreadId] = useState<string | null>(
>     () => sessionStorage.getItem("activeThreadId"),
>   );
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "join_rejoin",
>     threadId,
>     onThreadId(id) {
>       setThreadId(id);
>       if (id) sessionStorage.setItem("activeThreadId", id);
>     },
>   });
>
>   const disconnect = useCallback(() => {
>     void stream.disconnect();
>     setConnected(false);
>   }, [stream]);
>
>   const rejoin = useCallback(() => {
>     setMountKey((key) => key + 1);
>     setConnected(true);
>   }, []);
>
>   return (
>     <div key={mountKey}>
>       <ConnectionStatus connected={connected} />
>       <MessageList messages={stream.messages} />
>       <ChatControls
>         stream={stream}
>         threadId={threadId}
>         connected={connected}
>         onDisconnect={disconnect}
>         onRejoin={rejoin}
>       />
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
> import { ref } from "vue";
>
> const connected = ref(true);
> const mountKey = ref(0);
> const threadId = ref<string | null>(sessionStorage.getItem("activeThreadId"));
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: "http://localhost:2024",
>   assistantId: "join_rejoin",
>   threadId,
>   onThreadId(id) {
>     threadId.value = id;
>     if (id) sessionStorage.setItem("activeThreadId", id);
>   },
> });
>
> function disconnect() {
>   void stream.disconnect();
>   connected.value = false;
> }
>
> function rejoin() {
>   mountKey.value += 1;
>   connected.value = true;
> }
> </script>
>
> <template>
>   <div :key="mountKey">
>     <ConnectionStatus :connected="connected" />
>     <MessageList :messages="stream.messages" />
>     <ChatControls
>       :stream="stream"
>       :threadId="threadId"
>       :connected="connected"
>       @disconnect="disconnect"
>       @rejoin="rejoin"
>     />
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>
>   let connected = $state(true);
>   let mountKey = $state(0);
>   let threadId = $state<string | null>(sessionStorage.getItem("activeThreadId"));
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "join_rejoin",
>     threadId: () => threadId,
>     onThreadId(id) {
>       threadId = id;
>       if (id) sessionStorage.setItem("activeThreadId", id);
>     },
>   });
>
>   function disconnect() {
>     void stream.disconnect();
>     connected = false;
>   }
>
>   function rejoin() {
>     mountKey += 1;
>     connected = true;
>   }
> </script>
>
> <div key={mountKey}>
>   <ConnectionStatus {connected} />
>   <MessageList messages={stream.messages} />
>   <ChatControls
>     {threadId}
>     {connected}
>     onDisconnect={disconnect}
>     onRejoin={rejoin}
>   />
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component, signal } from "@angular/core";
> import { injectStream } from "@langchain/angular";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     <connection-status [connected]="connected()" />
>     <message-list [messages]="stream.messages()" />
>     <chat-controls
>       [stream]="stream"
>       [threadId]="threadId()"
>       [connected]="connected()"
>       (disconnect)="disconnect()"
>       (rejoin)="rejoin()"
>     />
>   `,
> })
> export class ChatComponent {
>   threadId = signal<string | null>(sessionStorage.getItem("activeThreadId"));
>   connected = signal(true);
>   mountKey = signal(0);
>
>   stream = injectStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "join_rejoin",
>     threadId: this.threadId,
>     onThreadId: (id) => {
>       this.threadId.set(id);
>       if (id) sessionStorage.setItem("activeThreadId", id);
>     },
>   });
>
>   disconnect() {
>     void this.stream.disconnect();
>     this.connected.set(false);
>   }
>
>   rejoin() {
>     this.mountKey.update((key) => key + 1);
>     this.connected.set(true);
>   }
> }
> ```

## 提交消息 {#submitting-messages}

按正常方式提交消息即可。绑定线程 ID 后，组件将来重新挂载时，便可接回同一段对话：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream.submit({ messages: [{ type: "human", content: text }] });
```

## 从流断开 {#disconnecting-from-a-stream}

调用 `stream.disconnect()` 离开流且不取消运行。智能体会在服务端继续处理。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
await stream.disconnect();
// equivalent to: await stream.stop({ cancel: false })
```

这里**不要**使用 `stream.stop()`，因为默认情况下它会取消服务端上的运行。

调用 `disconnect()` 后：

* `stream.isLoading` 变为 `false`
* 应用自己的 `connected` 标志也应变为 `false`
* 消息列表保留断开前收到的所有消息
* 智能体继续在服务端运行
* 重新接入前不会收到新消息

## 重新接入流 {#rejoining-a-stream}

使用保存的线程 ID 重新挂载流的消费组件以重连。React 演示通过更新 `mountKey` 实现；其他框架可使用等效的重新挂载或条件渲染方式：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
setMountKey((key) => key + 1);
setConnected(true);
```

重新接入后：

* `connected` 变为 `true`
* 断开期间生成的消息会传送过来
* 新生成的消息恢复实时流式传输
* 如果智能体仍在运行，`stream.isLoading` 会变为 `true`；如果运行已经结束，将立即收到最终状态

## 最佳实践 {#best-practices}

* **用 `disconnect()` 支持重连，用 `stop()` 取消**：离开页面或把应用切到后台时，调用 `stream.disconnect()`。界面上的“停止”或“取消”按钮应调用 `stream.stop()` 或 [`client.runs.cancel`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/cancel)。
* **始终保存线程 ID**：缺少线程 ID 就无法重新接入。将它同时保存在组件状态和持久存储中，以提高可靠性。
* **明确显示连接状态**：让用户知道看到的是实时更新，还是某一时刻的快照。
* **可见性变化时自动重连**：使用 Page Visibility API，在用户返回标签页时自动重新接入。
* **设置合理的超时**：重新接入耗时过长时，可以改为获取线程历史。
* **清理失效线程**：用户重新开始或后端报告线程不可用时，移除持久保存的线程 ID。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/join-rejoin.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
