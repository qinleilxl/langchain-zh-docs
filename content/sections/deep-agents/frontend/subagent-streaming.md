---
title: "Subagent streaming"
titleZh: "子智能体流式传输"
source: "https://docs.langchain.com/oss/python/deepagents/frontend/subagent-streaming"
descriptionZh: "以可折叠的卡片展示专业子智能体，实时传输内容并跟踪进度。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 子智能体流式传输

> 以可折叠的卡片展示专业子智能体，实时传输内容并跟踪进度。

当协调智能体启动研究员、
分析员、撰稿员等专业子智能体时，需要将协调者的消息与
每个子智能体的流式输出分别渲染。v1 SDK 将协调者的消息保留在
根流中，并以发现快照的形式提供子智能体。将快照传给
`useMessages(stream, subagent)` 等选择器钩子或可组合函数，即可渲染
该专业子智能体自己的流。

LangChain 前端 SDK 也可以展示远不止聊天记录的内容。
子智能体是流中的独立实体，各自拥有状态、消息、
工具调用元数据和结果。界面可以显示委派关系、进度、错误
和最终汇总，不必让用户阅读各个子智能体
交错输出的 token。

## 为什么用选择器读取子智能体的流 {#why-selector-based-subagent-streams}

根流专注于协调者的对话：

* `stream.messages` 仅包含协调者的消息。
* `stream.subagents` 包含发现快照，带有身份、命名空间和状态。
* 通过选择器辅助函数读取每个子智能体的消息、工具调用和状态值。
* 界面更清晰：协调者的推理与
  专业子智能体的工作分别展示。

这种划分让你在一个位置渲染协调者的消息，
仅在用户需要查看专业子智能体的工作时挂载相关卡片。

对大型任务而言，这也便于扩展界面。用户可先浏览
协调者的总体计划，只展开自己关心的子智能体，
同时保留完整的子智能体追踪记录，便于调试、审计或回放。

## 设置 `useStream` {#setting-up-usestream}

不需要额外的流配置。将流连接到你的深度智能体，
从 `stream.messages` 渲染协调者消息，并使用 `stream.subagents`
挂载活动子智能体的卡片。在聊天布局中，可为各子智能体建立索引，
索引键使用启动它的工具调用 ID。
将流连接到深度智能体，从 `stream.messages` 渲染协调者消息，并用 `stream.subagents` 挂载活动子智能体的卡片。聊天布局中，可按启动子智能体的
工具调用 ID 建立索引，让卡片出现在委派这项工作的协调者轮次下方。

> [!NOTE]
>
> 代码示例用 `useStream<typeof myAgent>` 保证流状态的类型安全。请参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的类型推断说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { AIMessage, HumanMessage } from "langchain";

const AGENT_URL = "http://localhost:2024";

export function DeepAgentChat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_subagent_cards",
  });
  const subagents = [...stream.subagents.values()];
  const subagentsByCallId = new Map(subagents.map((s) => [s.id, s]));

  return (
    <div>
      {stream.messages.map((msg) => {
        const turnSubagents = AIMessage.isInstance(msg)
          ? (msg.tool_calls ?? [])
              .map((tc) => subagentsByCallId.get(tc.id ?? ""))
              .filter((s): s is NonNullable<typeof s> => !!s)
          : [];

        return (
          <div key={msg.id}>
            {HumanMessage.isInstance(msg) && <HumanBubble>{msg.text}</HumanBubble>}
            {AIMessage.isInstance(msg) && msg.text.trim() && (
              <AIBubble>{msg.text}</AIBubble>
            )}
            {turnSubagents.map((subagent) => (
              <SubagentCard key={subagent.id} stream={stream} subagent={subagent} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { computed } from "vue";
import { useStream } from "@langchain/vue";
import { AIMessage, HumanMessage } from "langchain";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "deep_agent_subagent_cards",
});

const subagentsByCallId = computed(
  () => new Map([...stream.subagents.value.values()].map((s) => [s.id, s]))
);

function subagentsForMessage(msg: unknown) {
  if (!AIMessage.isInstance(msg)) return [];
  return (msg.tool_calls ?? [])
    .map((tc) => subagentsByCallId.value.get(tc.id ?? ""))
    .filter(Boolean);
}
</script>

<template>
  <div>
    <div
      v-for="msg in stream.messages.value"
      :key="msg.id"
    >
      <HumanBubble v-if="HumanMessage.isInstance(msg)">
        {{ msg.text }}
      </HumanBubble>
      <AIBubble v-else-if="AIMessage.isInstance(msg) && msg.text.trim()">
        {{ msg.text }}
      </AIBubble>
      <SubagentCard
        v-for="subagent in subagentsForMessage(msg)"
        :key="subagent.id"
        :stream="stream"
        :subagent="subagent"
      />
    </div>
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_subagent_cards",
  });
</script>

<div>
  {#each stream.messages as msg (msg.id)}
    <Message {msg} />
  {/each}
  {#each [...stream.subagents.values()] as subagent (subagent.id)}
    <SubagentCard {stream} {subagent} />
  {/each}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component, computed } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-deep-agent-chat",
  template: `
    @for (msg of stream.messages(); track msg.id) {
      <app-message [message]="msg" />
    }
    @for (subagent of subagents(); track subagent.id) {
      <app-subagent-card [stream]="stream" [subagent]="subagent" />
    }
  `,
})
export class DeepAgentChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_subagent_cards",
  });

  subagents = computed(() => [...this.stream.subagents().values()]);
}
```

## 提交消息 {#submitting-messages}

通过根流提交消息。深度智能体工作流通常包含
多层嵌套子图。如果智能体可以逐级进行多层委派，
请设置合适的递归上限：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream.submit(
  { messages: [{ type: "human", content: text }] },
  { config: { recursion_limit: 100 } }
);
```

> [!NOTE]
>
> Deep Agents 的默认递归上限为 10,000，足以满足
> 大多数多专家场景。必要时可通过 `config.recursion_limit`
> 覆盖默认值。

## SubagentDiscoverySnapshot 发现快照 {#the-subagentdiscoverysnapshot}

每个 [SubagentDiscoverySnapshot](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot) 都是一条轻量的发现记录，
对应在线程内运行的一个子智能体。它告诉界面该子智能体的存在、
它在子智能体树中的位置，以及当前的生命周期状态。

快照**不包含**子智能体的流式消息或工具调用。
应将快照传入选择器钩子，例如
`useMessages(stream, subagent)` 或 `useToolCalls(stream, subagent)`。这些钩子
使用快照中的命名空间，只在对应卡片或面板挂载后
才订阅子智能体的基础流式数据。

## 构建 SubagentCard 组件 {#building-the-subagentcard}

每张子智能体卡片展示专业子智能体的名称、状态、流式内容和
工具调用。使用选择器钩子订阅子智能体的命名空间：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useState } from "react";
import { AIMessage } from "langchain";
import {
  useMessages,
  useToolCalls,
  type AnyStream,
  type SubagentDiscoverySnapshot,
} from "@langchain/react";

function SubagentCard({
  stream,
  subagent,
}: {
  stream: AnyStream;
  subagent: SubagentDiscoverySnapshot;
}) {
  const [expanded, setExpanded] = useState(true);
  const messages = useMessages(stream, subagent);
  const toolCalls = useToolCalls(stream, subagent);

  const lastAIMessage = messages
    .filter(AIMessage.isInstance)
    .at(-1);

  const displayContent =
    lastAIMessage?.text ?? subagent.output ?? "";

  return (
    <div className="rounded-lg border bg-white shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between p-4"
      >
        <div className="flex items-center gap-3">
          <StatusIcon status={subagent.status} />
          <div>
            <h4 className="font-semibold capitalize">{subagent.name}</h4>
            <p className="text-xs text-gray-500">
              {toolCalls.length} tool call{toolCalls.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={subagent.status} />
        </div>
      </button>

      {expanded && displayContent && (
        <div className="border-t px-4 py-3">
          <div className="prose prose-sm max-w-none line-clamp-6">
            {displayContent}
            {subagent.status === "running" && (
              <span className="inline-block h-4 w-1 animate-pulse bg-blue-500" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
```

## 进度跟踪 {#progress-tracking}

显示进度条和计数，让用户知道已有多少个子智能体完成任务：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function SubagentProgress({
  subagents,
}: {
  subagents: SubagentDiscoverySnapshot[];
}) {
  const completed = subagents.filter((s) => s.status === "complete").length;
  const total = subagents.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Subagent progress</span>
        <span>
          {completed}/{total} complete
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
```

## 渲染带子智能体卡片的消息 {#rendering-messages-with-subagent-cards}

布局的关键是从根流渲染协调者消息，
并将子智能体卡片附加到 AI 消息中启动该子智能体的工具调用：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function DeepAgentLayout({ stream }: { stream: AnyStream }) {
  const subagents = [...stream.subagents.values()];
  const subagentsByCallId = new Map(subagents.map((s) => [s.id, s]));

  return (
    <div className="space-y-3">
      {stream.messages.map((message) => {
        const turnSubagents = AIMessage.isInstance(message)
          ? (message.tool_calls ?? [])
              .map((tc) => subagentsByCallId.get(tc.id ?? ""))
              .filter((s): s is SubagentDiscoverySnapshot => !!s)
          : [];

        return (
          <div key={message.id}>
            <Message message={message} />
            {turnSubagents.length > 0 && (
              <div className="ml-4 space-y-3 border-l-2 border-blue-200 pl-4">
                <SubagentProgress subagents={subagents} />
                {turnSubagents.map((subagent) => (
                  <SubagentCard key={subagent.id} stream={stream} subagent={subagent} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
```

可以同时提供内嵌卡片和子智能体全局视图。为在对话记录中显示卡片，
按启动子智能体的协调者工具调用建立索引，再用
`stream.subagents` 构建常驻侧栏，汇总所有活动的子智能体。
用户既能查看某项委派的上下文，也能看到整次运行的全貌。

## 最佳实践 {#best-practices}

* **仅按需挂载选择器。** 卡片调用选择器后才会开始传输
  该子智能体的消息和工具调用：`useMessages(stream, subagent)` 或 `useToolCalls(stream, subagent)`。
* **显示专业子智能体的名称。** 用 `subagent.name` 让用户知道当前是哪个子智能体在工作。
* **使用可折叠卡片。** 工作流有 5 个或更多子智能体时，自动折叠
  已完成的卡片，让用户专注进行中的工作。
* **仅在需要时覆盖递归上限。** Deep Agents 的默认上限已很高。
  只有自定义工作流的嵌套层级特别深时，才传入 `config.recursion_limit`。
  其他工作流保留默认设置即可。
* **分别处理各子智能体的错误。** 单个子智能体失败不应使
  整个界面崩溃。在该子智能体的卡片内显示错误，
  让其他子智能体继续运行。

## 相关 LangChain 指南 {#related-langchain-guides}

这些 LangChain 前端模式既适用于单智能体流，也适用于子智能体卡片。
Deep Agents 建立在同一个 `useStream`
API 上，可以直接采用这些指南中的方法：

<Card title="工具调用" href="https://docs.langchain.com/oss/python/langchain/frontend/tool-calling.md" icon="external-link" rich>
将各子智能体的工具调用渲染为内容丰富、类型安全的界面卡片，显示等待、完成和失败状态。
</Card>

<Card title="Markdown 消息" href="https://docs.langchain.com/oss/python/langchain/frontend/markdown-messages.md" icon="external-link" rich>
将协调者和子智能体的消息格式化为 Markdown，并正确处理流式传输。
</Card>

<Card title="人在回路" href="https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md" icon="external-link" rich>
使用同一套中断 API 暂停受委派的子智能体，等待用户批准或输入。
</Card>

<Card title="推理 token" href="https://docs.langchain.com/oss/python/langchain/frontend/reasoning-tokens.md" icon="external-link" rich>
在子智能体卡片内通过可折叠的推理区块显示模型的推理内容。
</Card>

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/frontend/subagent-streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
