---
title: Time travel
titleZh: 时间回溯
source: https://docs.langchain.com/oss/python/langchain/frontend/time-travel
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Time travel（时间回溯）

> 查看、切换对话历史中的检查点，并从任意检查点恢复执行

[Checkpoint（检查点）](https://docs.langchain.com/oss/python/langgraph/persistence#checkpoints)是 LangGraph 智能体状态的已保存快照。Time travel（时间回溯）让你查看检查点，并从该状态继续执行，探索不同的路径。

> **说明**
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/python/langgraph/local-server)。请用 `langgraph dev` 在本地运行智能体，或将其[部署到 LangSmith](https://docs.langchain.com/langsmith/deployment)后使用此模式。

## How checkpoints work（检查点如何工作） {#how-checkpoints-work}

LangGraph 在 super-step（超步）的边界持久保存智能体状态。同一个超步中并行运行的节点共享检查点边界。每份保存的状态都是一个 [`ThreadState`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ThreadState) 对象，包含：

- **`checkpoint`**：检查点标识，包括 ID 和命名空间。
- **`created_at`**：快照创建时间。
- **`parent_checkpoint`**：这条路径上的上一个检查点。
- **`values`**：该时刻的完整智能体状态，包括消息和自定义键。
- **`tasks`**：接下来计划运行的图节点。
- **`next`**：执行计划中即将运行的节点名称。

历史记录可以包含多条执行路径，并不一定是一条线性的对话。
`getHistory()` 按时间从新到旧返回检查点，默认最多 10 个。
请根据 `parent_checkpoint` 追溯检查点的父子关系，不要将相邻条目直接当作父子。下例展示所返回的一页历史记录。

## Setting up `useStream`（配置 `useStream`） {#setting-up-usestream}

为智能体创建数据流，然后通过 LangGraph 客户端主动获取当前线程的检查点历史。要从某个检查点恢复，可使用 `forkFrom: checkpointId`。

> **说明**
>
> 示例使用 `useStream<typeof myAgent>`，使流状态具备类型安全。参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview#type-inference) 后端的类型推断说明。

<details>
<summary>React</summary>

```tsx
import { useStream } from "@langchain/react";
import { useEffect, useState } from "react";

const AGENT_URL = "http://localhost:2024";

export function TimeTravelChat() {
  const [threadId, setThreadId] = useState<string | null>(null);
  const [history, setHistory] = useState<ThreadState[]>([]);
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "time_travel",
    threadId,
    onThreadId: setThreadId,
  });

  useEffect(() => {
    if (!threadId || stream.isLoading) return;
    stream.client.threads.getHistory(threadId).then(setHistory);
  }, [stream.client, threadId, stream.isLoading]);

  function resumeFrom(cp: ThreadState) {
    if (!cp.checkpoint.checkpoint_id) return;
    stream.submit(undefined, {
      forkFrom: cp.checkpoint.checkpoint_id,
    });
  }

  return (
    <div className="flex h-screen">
      <ChatPanel messages={stream.messages} />
      <TimelineSidebar history={history} onSelect={resumeFrom} />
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
import { ref, watch } from "vue";

const AGENT_URL = "http://localhost:2024";
const threadId = ref<string | null>(null);
const history = ref<ThreadState[]>([]);

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "time_travel",
  threadId,
  onThreadId: (id) => (threadId.value = id),
});

watch(
  [threadId, stream.isLoading],
  async ([id, isLoading]) => {
    if (isLoading) return;
    history.value = id
      ? ((await stream.client.threads.getHistory(id)) as ThreadState[])
      : [];
  },
  { immediate: true },
);

function resumeFrom(cp: ThreadState) {
  if (!cp.checkpoint.checkpoint_id) return;
  stream.submit(undefined, {
    forkFrom: cp.checkpoint.checkpoint_id,
  });
}
</script>

<template>
  <div class="flex h-screen">
    <ChatPanel :messages="stream.messages.value" />
    <TimelineSidebar :history="history" @select="resumeFrom" />
  </div>
</template>
```

</details>

<details>
<summary>Svelte</summary>

```svelte
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";
  let threadId = $state<string | null>(null);
  let history = $state<ThreadState[]>([]);

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "time_travel",
    threadId: () => threadId,
    onThreadId: (id) => (threadId = id),
  });

  $effect(() => {
    if (!threadId) {
      history = [];
      return;
    }
    if (stream.isLoading) return;
    stream.client.threads.getHistory(threadId).then((states) => {
      history = states as ThreadState[];
    });
  });

  function resumeFrom(cp: ThreadState) {
    if (!cp.checkpoint.checkpoint_id) return;
    stream.submit(undefined, {
      forkFrom: cp.checkpoint.checkpoint_id,
    });
  }
</script>

<div class="flex h-screen">
  <ChatPanel messages={stream.messages} />
  <TimelineSidebar {history} onSelect={resumeFrom} />
</div>
```

</details>

<details>
<summary>Angular</summary>

```ts
import { Component, effect, signal } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-time-travel-chat",
  template: `
    <div class="flex h-screen">
      <app-chat-panel [messages]="stream.messages()" />
      <app-timeline-sidebar
        [history]="history()"
        (select)="resumeFrom($event)"
      />
    </div>
  `,
})
export class TimeTravelChatComponent {
  threadId = signal<string | null>(null);
  history = signal<ThreadState[]>([]);

  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "time_travel",
    threadId: this.threadId,
    onThreadId: (id) => this.threadId.set(id),
  });

  constructor() {
    effect(() => {
      if (this.stream.isLoading()) return;
      void this.refreshHistory(this.threadId());
    });
  }

  async refreshHistory(id: string | null) {
    this.history.set(id
      ? ((await this.stream.client.threads.getHistory(id)) as ThreadState[])
      : []);
  }

  resumeFrom(cp: ThreadState) {
    if (!cp.checkpoint.checkpoint_id) return;
    this.stream.submit(undefined, {
      forkFrom: cp.checkpoint.checkpoint_id,
    });
  }
}
```

</details>

## Building a checkpoint timeline（构建检查点时间线） {#building-a-checkpoint-timeline}

时间线侧栏把每个检查点显示为可点击的条目。每项会显示计划运行的节点，以及当时已有的消息条数。
`tasks` 描述下一步的任务，而不是生成该检查点的节点。用 `next` 标记所有即将运行的节点，包括并行任务：

```tsx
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

## Inspecting checkpoint state（查看检查点状态） {#inspecting-checkpoint-state}

点击检查点后，应显示当时的完整状态。JSON 查看器能让开发者清楚看到智能体当时掌握的信息和所作的决定：

```tsx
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

> **提示**
>
> 在生产界面中，可考虑使用支持折叠节点的 JSON 查看器组件，而不是直接展示 `JSON.stringify` 的输出。`react-json-view` 和 `react-json-tree` 等库更便于逐层查看。

## Resuming from a checkpoint（从检查点恢复执行） {#resuming-from-a-checkpoint}

时间回溯的核心能力是**从任意先前的检查点恢复执行**。用户选择检查点后，调用 `submit`，将输入设为 `undefined`，再把检查点 ID 作为 `forkFrom` 传入：

```ts
const checkpointId = selectedCheckpoint.checkpoint.checkpoint_id;
if (checkpointId) {
  stream.submit(undefined, { forkFrom: checkpointId });
}
```

SDK 会将 `undefined` 或 `null` 输入作为 `null` 发送，从选定的检查点继续执行，而不添加新输入。空对象（`{}`）属于新的输入，并非同样的继续信号。如果检查点没有后续节点，则没有待重放的工作。

新的运行会在同一个线程里创建另一条路径。界面会显示这条路径，原有检查点仍可从历史记录中访问。

> **警告**
>
> 重放检查点可能再次执行下游工具和 API 调用，但不会撤销此前产生的外部影响，例如已经发出的消息或写入数据库的内容。重放运行前，请检查这些影响。

## The SplitView layout（SplitView 分栏布局） {#the-splitview-layout}

时间回溯适合采用分栏布局：左侧显示主聊天，右侧显示时间线：

```tsx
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

## Extracting checkpoint metadata（提取检查点元数据） {#extracting-checkpoint-metadata}

将原始检查点数据转换为适合在时间线中展示的条目：

```ts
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

这样就能为时间线条目显示有实际含义的标签，而不是原始 ID。

## Use cases（使用场景） {#use-cases}

时间回溯可用于许多场景：

- **调试智能体行为**：逐步检查智能体的决定，了解它为什么选择某条路径。
- **尝试其他路径**：从早先保存的状态继续，同时保留原有检查点。
- **探索备选方案**：从对话中途的检查点创建分支，观察不同输入如何改变结果。
- **审计**：查看智能体操作的完整历史，可用于合规、质量保证或事后分析。
- **教学**：逐步演示智能体的执行过程，解释多步推理如何运作。

> **说明**
>
> 时间回溯与[人工介入](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop)模式配合时尤其有用。如果审核者在中断点拒绝某项操作，可以从执行该操作前的检查点恢复，并提供纠正性输入。

## Handling interrupts in the timeline（在时间线中处理运行中断） {#handling-interrupts-in-the-timeline}

对包含中断（人工介入暂停）的检查点，界面应该采用特殊样式。这类检查点标记智能体停止执行并等待人工输入的位置：

```tsx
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

## Best practices（最佳实践） {#best-practices}

- **按需加载历史**：线程有数百个检查点时，采用分页或只加载最近 N 个条目，保持界面响应速度。
- **展示有实际含义的标签**：显示即将运行的节点和消息条数，而不是原始检查点 ID。用户需要的是上下文，而不是 UUID。
- **恢复前请求确认**：启动另一条路径前展示确认对话框，下游节点会产生外部影响时尤其要这样做。
- **突出当前检查点**：在视觉上明确标出哪个检查点对应对话的当前状态。
- **支持键盘导航**：熟练用户可能希望用方向键逐项查看检查点。给时间线加入键盘事件处理，可让调试更流畅。
- **比较检查点之间的状态差异**：向进阶用户展示两个连续检查点之间的具体变化，便于了解智能体状态在每一步是怎样演变的。

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/time-travel.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
