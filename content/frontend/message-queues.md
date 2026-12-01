---
title: Message queues
titleZh: 消息队列
descriptionZh: 把连续提交的消息加入线程队列，依次处理，并允许用户取消待处理消息。
status: translated
source: https://docs.langchain.com/oss/python/langchain/frontend/message-queues
---

# 消息队列

> 将多条消息加入队列。智能体会依次处理，用户可随时管理待处理消息。

借助消息队列，用户无需等待智能体处理完当前消息，就能快速连续地发送多条消息。应用会立即接收每条消息，加入当前线程的队列并依次处理。用户可以看到和管理所有待处理消息。

> [!NOTE]
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/python/langgraph/local-server.md)。要使用这一模式，可用 `langgraph dev` 在本地运行智能体，或[将其部署到 LangSmith](https://docs.langchain.com/langsmith/deployment.md)。

## 为什么需要消息队列？ {#why-message-queues}

在普通聊天界面中，用户必须等智能体回复后才能发送下一条消息。这在以下场景中容易造成不便：

* **批量提问**：用户想一次提出五个相关问题，而不是等每个问题分别得到回答。
* **连续补充**：趁智能体还在处理，继续提交澄清说明或补充上下文。
* **自动化测试序列**：通过程序发送一组提示词，验证智能体的行为。
* **数据录入流程**：将结构化输入逐条交给智能体处理。

消息队列通过立即接收所有提交并按顺序处理来解决这个问题。

队列是智能体交互的基础功能。SDK 在流控制器中跟踪队列，因此在当前运行继续时，界面仍可显示待处理工作、取消已不需要的请求，并保持输入框可用。

## 工作原理 {#how-it-works}

当一条提交需要等待当前请求完成时，传入 `multitaskStrategy: "enqueue"`。智能体处理当前请求期间，新的排队提交会加入活动线程的队列。当前运行完成后，下一条排队消息会自动派发。

使用所选框架配套的队列辅助函数读取队列状态：

| 属性 | 类型 | 说明 |
| - | - | - |
| `queue.entries` | `SubmissionQueueEntry[]` | 由所有待处理队列项组成的数组 |
| `queue.size` | `number` | 当前队列项数量 |
| `queue.cancel(id)` | `(id: string) => Promise<void>` | 根据 ID 取消某个待处理队列项 |
| `queue.clear()` | `() => Promise<void>` | 取消所有待处理队列项 |

每个 [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry) 对象包含：

| 字段 | 类型 | 说明 |
| - | - | - |
| `id` | `string` | 队列项的唯一标识符 |
| `values` | `object` | 提交的输入值，包括消息 |
| `options` | `object` | 随提交传入的额外选项 |
| `createdAt` | `string` | 创建队列项时的 ISO 时间戳 |

## 设置 useStream {#setting-up-usestream}

将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 连接到智能体，再结合所选框架的提交队列辅助函数使用。在运行期间调用 `stream.submit()` 发送消息；若要让新提交等待当前请求完成，传入 `multitaskStrategy: "enqueue"`。读取 `queue.entries` 和 `queue.size` 来呈现待处理工作，并用 `queue.cancel()` 或 `queue.clear()` 在处理开始前移除队列项。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流状态的类型安全。参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的类型推断说明。

```tsx React
import { useStream, useSubmissionQueue } from "@langchain/react";

function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "simple_agent",
  });
  const queue = useSubmissionQueue(stream);

  const handleSubmit = (text: string) => {
    stream.submit({
      messages: [{ type: "human", content: text }],
    });
  };

  const pendingCount = queue.size;
  const entries = queue.entries;

  return (
    <div>
      <MessageList messages={stream.messages} />
      {pendingCount > 0 && <QueueList entries={entries} queue={queue} />}
      <ChatInput onSubmit={handleSubmit} />
    </div>
  );
}
```

```vue Vue
<script setup lang="ts">
import { useStream, useSubmissionQueue } from "@langchain/vue";
import { computed } from "vue";

const stream = useStream<typeof myAgent>({
  apiUrl: "http://localhost:2024",
  assistantId: "simple_agent",
});
const queue = useSubmissionQueue(stream);

function handleSubmit(text: string) {
  stream.submit({
    messages: [{ type: "human", content: text }],
  });
}

const pendingCount = computed(() => queue.size.value);
const entries = computed(() => queue.entries.value);
</script>

<template>
  <div>
    <MessageList :messages="stream.messages" />
    <QueueList v-if="pendingCount > 0" :entries="entries" :queue="queue" />
    <ChatInput @submit="handleSubmit" />
  </div>
</template>
```

```svelte Svelte
<script lang="ts">
  import { useStream, useSubmissionQueue } from "@langchain/svelte";

  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "simple_agent",
  });
  const queue = useSubmissionQueue(stream);

  function handleSubmit(text: string) {
    stream.submit({
      messages: [{ type: "human", content: text }],
    });
  }
</script>

<div>
  <MessageList messages={stream.messages} />
  {#if queue.size > 0}
    <QueueList entries={queue.entries} {queue} />
  {/if}
  <ChatInput on:submit={(e) => handleSubmit(e.detail)} />
</div>
```

```ts Angular
import { Component } from "@angular/core";
import { injectStream, injectSubmissionQueue } from "@langchain/angular";

@Component({
  selector: "app-chat",
  template: `
    <message-list [messages]="stream.messages()" />
    @if (queue.size() > 0) {
      <queue-list [entries]="queue.entries()" [queue]="queue" />
    }
    <chat-input (onSubmit)="handleSubmit($event)" />
  `,
})
export class ChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "simple_agent",
  });
  queue = injectSubmissionQueue(this.stream);

  handleSubmit(text: string) {
    this.stream.submit({
      messages: [{ type: "human", content: text }],
    });
  }
}
```

## 显示队列 {#displaying-the-queue}

构建一个 `QueueList` 组件，显示每条待处理消息及其取消按钮。这样用户既能看到等待中的内容，也能移除不再需要的消息。

```tsx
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
> 可以把每条排队消息的前几个字符作为预览，让用户无需读完整消息就能判断要取消哪一项。

## 取消待处理消息 {#cancelling-queued-messages}

可以按以下两种方式取消：

### 取消单个队列项 {#cancel-a-single-entry}

按 ID 从队列移除指定消息。智能体会跳过该消息，继续处理下一项。

```ts
await queue.cancel(entryId);
```

### 清空整个队列 {#clear-the-entire-queue}

一次移除所有待处理消息。适合用户切换上下文或想重新开始时使用。

```ts
await queue.clear();
```

> [!NOTE]
>
> 取消队列项只对**尚未开始处理**的消息生效。如果智能体已经开始处理，从队列取消该消息不会产生影响。要中断当前运行，请调用 `stream.stop()`。

## 用 onCreated 连续提交后续消息 {#chaining-follow-up-submissions-with-oncreated}

创建新运行时触发 `onCreated` 回调，可以通过此钩子以编程方式提交后续消息。这适用于多步骤工作流：下一条问题要等上一条提交已被接收后才能发送。

```ts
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

这种方式会自动形成队列：第一条消息立即开始处理，后续消息进入队列等待。

## 开始新线程 {#starting-a-new-thread}

用户想开始一段新对话时，请更新传给流的响应式 `threadId`。传入 `null` 会解除当前线程绑定，下一次提交时将创建新线程。

```tsx React
function NewThreadButton() {
  const [threadId, setThreadId] = useState<string | null>(null);
  const stream = useStream<typeof myAgent>({ threadId, onThreadId: setThreadId });

  return (
    <button onClick={() => setThreadId(null)}>
      New conversation
    </button>
  );
}
```

```vue Vue
<script setup lang="ts">
const threadId = ref<string | null>(null);
const stream = useStream<typeof myAgent>({
  threadId,
  onThreadId: (id) => (threadId.value = id),
});
</script>

<template>
  <button @click="threadId = null">New conversation</button>
</template>
```

```svelte Svelte
<script lang="ts">
  let threadId = $state<string | null>(null);
  const stream = useStream<typeof myAgent>({
    threadId: () => threadId,
    onThreadId: (id) => (threadId = id),
  });
</script>

<button onclick={() => (threadId = null)}>New conversation</button>
```

```ts Angular
threadId = signal<string | null>(null);
stream = injectStream<typeof myAgent>({
  threadId: this.threadId,
  onThreadId: (id) => this.threadId.set(id),
});

// In template:
// <button (click)="threadId.set(null)">New conversation</button>
```

## 最佳实践 {#best-practices}

* **控制队列大小**：客户端虽不强制限制，但过长的队列会降低用户体验。队列超过合理阈值（例如 10 项）时，可以显示提示。
* **显示队列位置**：为待处理项编号，让用户知道处理顺序。
* **保持输入焦点**：提交后继续聚焦输入框，让用户可以立即输入下一条消息。
* **为过渡添加动画**：队列项开始处理时，可平滑地从队列面板移入消息列表。
* **妥善处理错误**：某条排队消息处理失败时，显示错误，但不要阻塞后续队列项。
* **限制连续快速提交**：通过自动化或程序提交消息时，在消息之间加入短暂延迟，避免服务器过载。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/message-queues.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
