---
title: "Message queues"
titleZh: "消息队列"
descriptionZh: "让用户在智能体运行期间继续提交消息，并能查看或取消等待处理的消息。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/message-queues
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 消息队列

> 将多条消息加入队列，在智能体顺序处理时管理待处理消息

消息队列让用户能连续快速发送多条消息，不必等智能体处理完当前消息。系统立即接收每条消息，将它加入当前线程的队列，按顺序处理。你可以随时查看和管理待处理项。

> [!NOTE]
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/javascript/langgraph/local-server.md)。要使用此模式，请用 `langgraph dev` 在本地运行智能体，或[将其部署到 LangSmith](https://docs.langchain.com/langsmith/deployment.md)。

## 为什么使用消息队列？ {#why-message-queues}

在典型的聊天界面中，用户要等智能体回复完毕才能发送下一条消息。这在以下场景会带来不便：

* **批量提问**：用户想一次发送五个相关问题，而非逐个等待答案
* **连续追问**：智能体尚在处理时，用户希望补充说明或上下文
* **自动化测试序列**：以编程方式发送一系列提示词，验证智能体行为
* **数据录入流程**：依次提交结构化输入进行处理

消息队列立即接收所有提交，再按顺序处理，解决了上述问题。

这是智能体界面的一项基础交互能力。SDK 将队列纳入流控制器管理，因此当前运行仍在继续时，界面也可以显示待处理任务、取消过时请求，并保持输入框可用。

## 工作原理 {#how-it-works}

如果一次提交需要等当前请求完成，请传入 `multitaskStrategy: "enqueue"`。智能体正在处理请求时，排队的提交会加入当前线程的队列。当前运行一完成，系统就会自动分发下一条排队消息。

使用相应前端框架配套的队列辅助函数读取队列状态：

| 属性 | 类型 | 说明 |
| - | - | - |
| `queue.entries` | `SubmissionQueueEntry[]` | 所有待处理队列条目的数组 |
| `queue.size` | `number` | 当前队列中的条目数 |
| `queue.cancel(id)` | `(id: string) => Promise<void>` | 按 ID 取消指定的队列条目 |
| `queue.clear()` | `() => Promise<void>` | 取消所有队列条目 |

每个 [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry) 对象都包含以下内容：

| 字段 | 类型 | 说明 |
| - | - | - |
| `id` | `string` | 此队列条目的唯一标识符 |
| `values` | `object` | 已提交的输入值（包括消息） |
| `options` | `object` | 提交时传入的其他选项 |
| `createdAt` | `string` | 条目的创建时间，采用 ISO 时间戳 |

## 设置 `useStream` {#setting-up-usestream}

将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接入智能体，并搭配对应框架的提交队列辅助函数。运行期间，调用 `stream.submit()` 发送消息；需要在当前请求之后处理的提交，应传入 `multitaskStrategy: "enqueue"`。读取 `queue.entries` 和 `queue.size` 渲染待处理项，并在处理开始前用 `queue.cancel()` 或 `queue.clear()` 将其移除。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream, useSubmissionQueue } from "@langchain/react";
>
> function Chat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "simple_agent",
>   });
>   const queue = useSubmissionQueue(stream);
>
>   const handleSubmit = (text: string) => {
>     stream.submit({
>       messages: [{ type: "human", content: text }],
>     });
>   };
>
>   const pendingCount = queue.size;
>   const entries = queue.entries;
>
>   return (
>     <div>
>       <MessageList messages={stream.messages} />
>       {pendingCount > 0 && <QueueList entries={entries} queue={queue} />}
>       <ChatInput onSubmit={handleSubmit} />
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream, useSubmissionQueue } from "@langchain/vue";
> import { computed } from "vue";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: "http://localhost:2024",
>   assistantId: "simple_agent",
> });
> const queue = useSubmissionQueue(stream);
>
> function handleSubmit(text: string) {
>   stream.submit({
>     messages: [{ type: "human", content: text }],
>   });
> }
>
> const pendingCount = computed(() => queue.size.value);
> const entries = computed(() => queue.entries.value);
> </script>
>
> <template>
>   <div>
>     <MessageList :messages="stream.messages" />
>     <QueueList v-if="pendingCount > 0" :entries="entries" :queue="queue" />
>     <ChatInput @submit="handleSubmit" />
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream, useSubmissionQueue } from "@langchain/svelte";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "simple_agent",
>   });
>   const queue = useSubmissionQueue(stream);
>
>   function handleSubmit(text: string) {
>     stream.submit({
>       messages: [{ type: "human", content: text }],
>     });
>   }
> </script>
>
> <div>
>   <MessageList messages={stream.messages} />
>   {#if queue.size > 0}
>     <QueueList entries={queue.entries} {queue} />
>   {/if}
>   <ChatInput on:submit={(e) => handleSubmit(e.detail)} />
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { injectStream, injectSubmissionQueue } from "@langchain/angular";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     <message-list [messages]="stream.messages()" />
>     @if (queue.size() > 0) {
>       <queue-list [entries]="queue.entries()" [queue]="queue" />
>     }
>     <chat-input (onSubmit)="handleSubmit($event)" />
>   `,
> })
> export class ChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "simple_agent",
>   });
>   queue = injectSubmissionQueue(this.stream);
>
>   handleSubmit(text: string) {
>     this.stream.submit({
>       messages: [{ type: "human", content: text }],
>     });
>   }
> }
> ```

## 显示队列 {#displaying-the-queue}

构建一个 `QueueList` 组件，给每条待处理消息配上取消按钮。用户就能看到哪些消息正在等待，也可以移除不再需要的条目。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function QueueList({ entries, queue }) {
  return (
    <div className="queue-panel">
      <div className="queue-header">
        <span>Queued messages ({entries.length})</span>
        <button onClick={() => queue.clear()}>Clear all</button>
      </div>
      <ul className="queue-entries">
        {entries.map((entry) => {
          const text = entry.values?.messages?.at(-1)?.content ?? "Pending...";
          return (
            <li key={entry.id} className="queue-entry">
              <span className="queue-text">{text}</span>
              <span className="queue-time">
                {new Date(entry.createdAt).toLocaleTimeString()}
              </span>
              <button
                className="queue-cancel"
                onClick={() => queue.cancel(entry.id)}
              >
                Cancel
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
```

> [!TIP]
>
> 显示每条排队消息的前几个字符作为预览，让用户不必读完整条消息就能辨认要取消的条目。

## 取消排队的消息 {#cancelling-queued-messages}

有两种取消方式：

### 取消单个条目 {#cancel-a-single-entry}

按 ID 从队列中移除指定消息。智能体会跳过它，继续处理下一条。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
await queue.cancel(entryId);
```

### 清空整个队列 {#clear-the-entire-queue}

一次移除所有待处理消息。适用于用户切换上下文或想重新开始时。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
await queue.clear();
```

> [!NOTE]
>
> 取消队列条目只对**尚未开始处理**的消息生效。若智能体已在处理该消息，从队列取消它不会有任何效果。请用 `stream.stop()` 中断当前运行。

## 用 `onCreated` 串联后续提交 {#chaining-follow-up-submissions-with-oncreated}

新运行创建时会触发 `onCreated` 回调，可在此以编程方式提交后续消息。如果下一条问题要等前一条提交被接收后才能发出，可用它来构建多步工作流。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream.submit(
  { messages: [{ type: "human", content: "What is quantum computing?" }] },
  {
    onCreated(run) {
      console.log("Run created:", run.runId);
      // Chain a follow-up
      stream.submit({
        messages: [{ type: "human", content: "Give me a simple analogy." }],
      });
    },
  }
);
```

这种模式会自然形成队列：第一条消息立即开始处理，后续消息排在它后面。

## 启动新线程 {#starting-a-new-thread}

用户想开启一段新对话时，请更新传给流的响应式 `threadId`。传入 `null` 会清除当前线程绑定，下次提交将创建新线程。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> function NewThreadButton() {
>   const [threadId, setThreadId] = useState<string | null>(null);
>   const stream = useStream<typeof myAgent>({ threadId, onThreadId: setThreadId });
>
>   return (
>     <button onClick={() => setThreadId(null)}>
>       New conversation
>     </button>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> const threadId = ref<string | null>(null);
> const stream = useStream<typeof myAgent>({
>   threadId,
>   onThreadId: (id) => (threadId.value = id),
> });
> </script>
>
> <template>
>   <button @click="threadId = null">New conversation</button>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   let threadId = $state<string | null>(null);
>   const stream = useStream<typeof myAgent>({
>     threadId: () => threadId,
>     onThreadId: (id) => (threadId = id),
>   });
> </script>
>
> <button onclick={() => (threadId = null)}>New conversation</button>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> threadId = signal<string | null>(null);
> stream = injectStream<typeof myAgent>({
>   threadId: this.threadId,
>   onThreadId: (id) => this.threadId.set(id),
> });
>
> // In template:
> // <button (click)="threadId.set(null)">New conversation</button>
> ```

## 最佳实践 {#best-practices}

* **限制队列大小**：虽然客户端不设硬性上限，但队列过长会影响体验。超过合理阈值时可提示用户，例如超过 10 条时。
* **显示队列位置**：为排队条目编号，让用户了解处理顺序。
* **保留输入焦点**：提交后让焦点留在输入框中，方便用户立即输入下一条消息。
* **添加过渡动画**：条目开始处理时，让它们从队列面板平滑移入消息列表。
* **妥善处理错误**：排队消息处理失败时，显示错误，但不要阻塞后续条目。
* **避免连续提交过快**：自动或编程提交时，在消息之间短暂延时，以免服务器负载过高。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/message-queues.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
