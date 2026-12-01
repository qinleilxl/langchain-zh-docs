---
title: "Time travel"
titleZh: "时间旅行"
descriptionZh: "在时间线上查看和检查历史检查点，并从保存的智能体状态恢复执行。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/time-travel
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 时间旅行

> 查看、浏览对话历史中的任意检查点，并从中恢复执行

[检查点](https://docs.langchain.com/oss/javascript/langgraph/persistence.md#checkpoints)是 LangGraph 智能体状态的已保存快照。时间旅行让你查看任一检查点，从该状态继续执行，探索其他执行路径。

> [!NOTE]
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/javascript/langgraph/local-server.md)。要使用此模式，请用 `langgraph dev` 在本地运行智能体，或[将其部署到 LangSmith](https://docs.langchain.com/langsmith/deployment.md)。

## 检查点的工作原理 {#how-checkpoints-work}

LangGraph 在超步的边界处持久化智能体状态。同一超步内并行运行的节点共享一个检查点边界。每份持久保存的状态都是一个 [`ThreadState`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ThreadState) 对象，记录了：

* **checkpoint**：检查点标识符，包括 ID 和命名空间。
* **created\_at**：快照创建时间。
* **parent\_checkpoint**：这条路径中的前一个检查点。
* **values**：此时智能体的完整状态，包括消息和自定义键。
* **tasks**：已安排在下一步执行的图节点。
* **next**：执行计划中接下来要运行的节点名称。

历史可以包含多条执行路径，并非一条线性对话。`getHistory()` 按时间倒序返回检查点，默认最多 10 条。使用 `parent_checkpoint` 追溯父子关系，不要把列表中相邻的记录当作父子节点。以下示例展示返回的这一页历史。

## 设置 `useStream` {#setting-up-usestream}

为智能体创建流后，使用 LangGraph 客户端显式获取当前线程的检查点历史。通过 `forkFrom: checkpointId` 从指定检查点恢复。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
> import { useEffect, useState } from "react";
>
> const AGENT_URL = "http://localhost:2024";
>
> export function TimeTravelChat() {
>   const [threadId, setThreadId] = useState<string | null>(null);
>   const [history, setHistory] = useState<ThreadState[]>([]);
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "time_travel",
>     threadId,
>     onThreadId: setThreadId,
>   });
>
>   useEffect(() => {
>     if (!threadId || stream.isLoading) return;
>     stream.client.threads.getHistory(threadId).then(setHistory);
>   }, [stream.client, threadId, stream.isLoading]);
>
>   function resumeFrom(cp: ThreadState) {
>     if (!cp.checkpoint.checkpoint_id) return;
>     stream.submit(undefined, {
>       forkFrom: cp.checkpoint.checkpoint_id,
>     });
>   }
>
>   return (
>     <div className="flex h-screen">
>       <ChatPanel messages={stream.messages} />
>       <TimelineSidebar history={history} onSelect={resumeFrom} />
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
> import { ref, watch } from "vue";
>
> const AGENT_URL = "http://localhost:2024";
> const threadId = ref<string | null>(null);
> const history = ref<ThreadState[]>([]);
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: AGENT_URL,
>   assistantId: "time_travel",
>   threadId,
>   onThreadId: (id) => (threadId.value = id),
> });
>
> watch(
>   [threadId, stream.isLoading],
>   async ([id, isLoading]) => {
>     if (isLoading) return;
>     history.value = id
>       ? ((await stream.client.threads.getHistory(id)) as ThreadState[])
>       : [];
>   },
>   { immediate: true },
> );
>
> function resumeFrom(cp: ThreadState) {
>   if (!cp.checkpoint.checkpoint_id) return;
>   stream.submit(undefined, {
>     forkFrom: cp.checkpoint.checkpoint_id,
>   });
> }
> </script>
>
> <template>
>   <div class="flex h-screen">
>     <ChatPanel :messages="stream.messages.value" />
>     <TimelineSidebar :history="history" @select="resumeFrom" />
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>
>   const AGENT_URL = "http://localhost:2024";
>   let threadId = $state<string | null>(null);
>   let history = $state<ThreadState[]>([]);
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "time_travel",
>     threadId: () => threadId,
>     onThreadId: (id) => (threadId = id),
>   });
>
>   $effect(() => {
>     if (!threadId) {
>       history = [];
>       return;
>     }
>     if (stream.isLoading) return;
>     stream.client.threads.getHistory(threadId).then((states) => {
>       history = states as ThreadState[];
>     });
>   });
>
>   function resumeFrom(cp: ThreadState) {
>     if (!cp.checkpoint.checkpoint_id) return;
>     stream.submit(undefined, {
>       forkFrom: cp.checkpoint.checkpoint_id,
>     });
>   }
> </script>
>
> <div class="flex h-screen">
>   <ChatPanel messages={stream.messages} />
>   <TimelineSidebar {history} onSelect={resumeFrom} />
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component, effect, signal } from "@angular/core";
> import { injectStream } from "@langchain/angular";
>
> const AGENT_URL = "http://localhost:2024";
>
> @Component({
>   selector: "app-time-travel-chat",
>   template: `
>     <div class="flex h-screen">
>       <app-chat-panel [messages]="stream.messages()" />
>       <app-timeline-sidebar
>         [history]="history()"
>         (select)="resumeFrom($event)"
>       />
>     </div>
>   `,
> })
> export class TimeTravelChatComponent {
>   threadId = signal<string | null>(null);
>   history = signal<ThreadState[]>([]);
>
>   stream = injectStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "time_travel",
>     threadId: this.threadId,
>     onThreadId: (id) => this.threadId.set(id),
>   });
>
>   constructor() {
>     effect(() => {
>       if (this.stream.isLoading()) return;
>       void this.refreshHistory(this.threadId());
>     });
>   }
>
>   async refreshHistory(id: string | null) {
>     this.history.set(id
>       ? ((await this.stream.client.threads.getHistory(id)) as ThreadState[])
>       : []);
>   }
>
>   resumeFrom(cp: ThreadState) {
>     if (!cp.checkpoint.checkpoint_id) return;
>     this.stream.submit(undefined, {
>       forkFrom: cp.checkpoint.checkpoint_id,
>     });
>   }
> }
> ```

## 构建检查点时间线 {#building-a-checkpoint-timeline}

时间线侧栏将每个检查点显示为可点击条目，注明已排定的节点和当时的消息数。`tasks` 描述的是下一步要执行的工作，而非生成该检查点的节点。使用 `next` 标注所有已排定的节点，包括并行节点：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TimelineSidebar({
  history,
  onSelect,
}: {
  history: ThreadState[];
  onSelect: (cp: ThreadState) => void;
}) {
  return (
    <aside className="w-80 overflow-y-auto border-l bg-gray-50 p-4">
      <h2 className="mb-4 text-sm font-semibold uppercase text-gray-500">
        Checkpoint Timeline
      </h2>
      <div className="space-y-2">
        {history.map((cp, i) => {
          const nextNodes = cp.next?.join(", ") || "Complete";
          const msgCount = (cp.values?.messages as unknown[])?.length ?? 0;

          return (
            <button
              key={cp.checkpoint.checkpoint_id}
              onClick={() => onSelect(cp)}
              className="w-full rounded-lg border bg-white p-3 text-left
                         hover:border-blue-400 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">#{i + 1}</span>
                <NodeBadge name={nextNodes} />
              </div>
              <p className="mt-1 text-sm font-medium">Next: {nextNodes}</p>
              <p className="text-xs text-gray-500">
                {msgCount} message{msgCount !== 1 ? "s" : ""}
              </p>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
```

## 查看检查点状态 {#inspecting-checkpoint-state}

点击检查点时，应显示当时的完整状态。JSON 查看器能让开发者完整了解智能体当时掌握的信息和所作的决定：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function CheckpointInspector({ checkpoint }: { checkpoint: ThreadState }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          Checkpoint {checkpoint.checkpoint.checkpoint_id?.slice(0, 8)}...
        </h3>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-blue-600 hover:underline"
        >
          {expanded ? "Collapse" : "Expand"} state
        </button>
      </div>

      <div className="mt-2 space-y-1 text-sm">
        <p>
          <strong>Next:</strong>{" "}
          {checkpoint.next?.join(", ") || "—"}
        </p>
        <p>
          <strong>Messages:</strong>{" "}
          {(checkpoint.values?.messages as unknown[])?.length ?? 0}
        </p>
      </div>

      {expanded && (
        <div className="mt-3 max-h-96 overflow-auto rounded bg-gray-900 p-3">
          <pre className="text-xs text-gray-200">
            {JSON.stringify(checkpoint.values, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
```

> [!TIP]
>
> 生产界面可考虑使用带可折叠节点的 JSON 查看器组件，不必直接显示 `JSON.stringify` 的输出。使用 `react-json-view` 或 `react-json-tree` 等库，可以更方便地浏览数据。

## 从检查点恢复执行 {#resuming-from-a-checkpoint}

时间旅行的核心是**从任意一个较早的检查点恢复执行**。用户选择检查点后，调用 `submit`，将输入设为 `undefined`，并通过 `forkFrom` 传入检查点 ID：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const checkpointId = selectedCheckpoint.checkpoint.checkpoint_id;
if (checkpointId) {
  stream.submit(undefined, { forkFrom: checkpointId });
}
```

SDK 会把 `undefined` 或 `null` 输入统一以 `null` 发出，表示从所选检查点继续，不提供新输入。空对象（`{}`）属于新输入，不是同一种继续信号。如果检查点之后没有节点，就没有待处理的工作可以重放。

新运行会在同一个线程中创建另一条路径。界面显示这条新路径，原来的检查点仍可以在历史记录中找到。

> [!WARNING]
>
> 重放检查点可能再次执行下游的工具和 API 调用，但不会撤销此前的外部影响，例如已发出的消息或已写入的数据库记录。重放前请先核查这些影响。

## SplitView 布局 {#the-splitview-layout}

时间旅行功能适合采用分栏布局：左侧显示主聊天界面，右侧显示时间线：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TimeTravelLayout() {
  const [threadId, setThreadId] = useState<string | null>(null);
  const [history, setHistory] = useState<ThreadState[]>([]);
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "time_travel",
    threadId,
    onThreadId: setThreadId,
  });

  const [selectedCheckpoint, setSelectedCheckpoint] =
    useState<ThreadState | null>(null);

  useEffect(() => {
    if (!threadId || stream.isLoading) return;
    stream.client.threads.getHistory(threadId).then(setHistory);
  }, [stream.client, threadId, stream.isLoading]);

  return (
    <div className="flex h-screen">
      {/* Main chat area */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-2xl space-y-4">
          {stream.messages.map((msg) => (
            <Message key={msg.id} message={msg} />
          ))}
        </div>
        <ChatInput
          onSubmit={(text) =>
            stream.submit({ messages: [{ type: "human", content: text }] })
          }
          isLoading={stream.isLoading}
        />
      </main>

      {/* Timeline sidebar */}
      <aside className="w-96 overflow-y-auto border-l bg-gray-50">
        <TimelineSidebar
          history={history}
          selected={selectedCheckpoint}
          onSelect={setSelectedCheckpoint}
          onResume={(cp) => {
            if (!cp.checkpoint.checkpoint_id) return;
            stream.submit(undefined, {
              forkFrom: cp.checkpoint.checkpoint_id,
            });
          }}
        />
        {selectedCheckpoint && (
          <CheckpointInspector checkpoint={selectedCheckpoint} />
        )}
      </aside>
    </div>
  );
}
```

## 提取检查点元数据 {#extracting-checkpoint-metadata}

将原始检查点数据转换为便于展示的时间线条目：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function formatCheckpoints(history: ThreadState[]) {
  return history.map((cp, index) => ({
    index,
    id: cp.checkpoint?.checkpoint_id,
    nextLabel: cp.next?.join(", ") || "Complete",
    messageCount: (cp.values?.messages as unknown[])?.length ?? 0,
    hasInterrupts: cp.tasks?.some((t) => t.interrupts?.length) ?? false,
    nextNodes: cp.next ?? [],
  }));
}
```

这样，时间线条目就能使用有意义的标签，而不是只显示原始 ID。

## 使用场景 {#use-cases}

时间旅行适用于多种场景：

* **调试智能体行为**：逐步查看智能体的决定，弄清它为什么选择某条路径
* **尝试其他路径**：从之前保存的状态继续，同时保留原先的检查点
* **探索替代方案**：从对话中途的检查点创建分支，观察不同输入如何影响结果
* **审计**：查看智能体的完整操作历史，用于合规、质量保证或事后复盘
* **教学**：逐步介绍智能体的执行过程，借此解释多步推理是如何完成的

> [!NOTE]
>
> 将时间旅行与[人工介入](https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop.md)模式结合尤其有用。若审核者在中断时拒绝智能体的某项操作，就可以从执行该操作前的检查点恢复，并提供纠正所需的输入。

## 在时间线上处理中断 {#handling-interrupts-in-the-timeline}

包含中断（等待人工介入的暂停）的检查点应采用特殊的视觉样式。它们表示智能体曾在这些位置暂停并等待人工输入：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TimelineEntry({
  checkpoint,
  index,
}: {
  checkpoint: ThreadState;
  index: number;
}) {
  const hasInterrupt = checkpoint.tasks?.some(
    (t) => t.interrupts && t.interrupts.length > 0
  );

  return (
    <div
      className={`rounded-lg border p-3 ${
        hasInterrupt
          ? "border-amber-300 bg-amber-50"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">#{index + 1}</span>
        {hasInterrupt && (
          <span className="rounded bg-amber-200 px-1.5 py-0.5 text-xs font-medium text-amber-800">
            Interrupt
          </span>
        )}
      </div>
      <p className="mt-1 text-sm font-medium">
        Next: {checkpoint.next?.join(", ") || "Complete"}
      </p>
    </div>
  );
}
```

## 最佳实践 {#best-practices}

* **延迟加载历史**：线程有几百个检查点时，分页加载或只加载最近的 N 条，保持界面响应。
* **使用有意义的标签**：显示接下来要运行的节点和消息数，不要只展示原始检查点 ID。用户需要上下文，单独一个 UUID 没有帮助。
* **恢复前请求确认**：新建执行路径前显示确认对话框，特别是下游节点会产生外部影响时。
* **突出当前检查点**：明确显示对话当前状态对应的检查点。
* **支持键盘导航**：高级用户希望用方向键逐个查看检查点。为时间线添加键盘事件处理，让调试操作更流畅。
* **对比检查点之间的状态**：向高级用户展示相邻检查点之间的差异，让他们看清智能体的状态在每一步具体发生了哪些变化。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/time-travel.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
