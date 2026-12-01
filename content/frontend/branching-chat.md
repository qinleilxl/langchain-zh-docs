---
title: Branching chat
titleZh: 分支对话
source: https://docs.langchain.com/oss/python/langchain/frontend/branching-chat
status: translated
---

# 分支对话

> 从检查点创建分支，编辑已发送的消息或重新生成回复。

人与 AI 智能体的对话很少沿着唯一一条路径前进。你可能想换一种方式提问，重新生成不满意的回复，或者在保留原有历史的同时探索另一个方向。分支对话（Branching chat）把 LangGraph 检查点（Checkpoint）作为分叉点。每次编辑或重新生成，都会从选中消息的父检查点开始一次新的运行。

> [!NOTE]
>
> 此功能需要 [LangGraph Agent Server（智能体服务器）](https://docs.langchain.com/oss/python/langgraph/local-server.md)。在本地用 `langgraph dev` 运行智能体，或[将其部署到 LangSmith](https://docs.langchain.com/langsmith/deployment.md) 后，即可使用此模式。

## 什么是分支对话？ {#what-is-branching-chat}

分支对话把对话看成一条设有检查点的时间线。每条消息的元数据都指向生成该消息之前的检查点。编辑消息或重新生成回复，会从该检查点发起新的运行。

主要能力：

- **编辑任意用户消息。** 改写之前的提示，让智能体从那里重新运行。
- **重新生成任意 AI 回复。** 保留输入，让智能体给出不同的回答。
- **查看历史。** 需要显示分支时间线时，用 LangGraph 客户端加载检查点。

## 设置流元数据 {#set-up-stream-metadata}

用根流获取消息，再在每条消息的渲染组件中读取该消息的检查点元数据。元数据中的父检查点 ID 可用来创建分支。

> [!NOTE]
>
> 示例使用 `useStream<typeof myAgent>`，这样读取流状态时有类型检查。参见 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的类型推断说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

const AGENT_URL = "http://localhost:2024";

export function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });

  return (
    <div>
      {stream.messages.map((msg) => (
        <MessageWithForkControls key={msg.id} stream={stream} message={msg} />
      ))}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "simple_agent",
});
</script>

<template>
  <div>
    <MessageWithForkControls
      v-for="msg in stream.messages.value"
      :key="msg.id"
      :stream="stream"
      :message="msg"
    />
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });
</script>

<div>
  {#each stream.messages as msg (msg.id)}
    <Message
      message={msg}
      {stream}
    />
  {/each}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-chat",
  template: `
    @for (msg of stream.messages(); track msg.id) {
      <app-message
        [message]="msg"
        [stream]="stream"
      />
    }
  `,
})
export class ChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });
}
```

## 了解消息元数据 {#understand-message-metadata}

辅助函数 `useMessageMetadata(stream, messageId)` 返回一条消息的 [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata)。在负责渲染各条消息的组件中调用它，使元数据的作用范围限定在对应的消息 ID：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { BaseMessage } from "langchain";
import { useState } from "react";
import { useMessageMetadata, useStream } from "@langchain/react";

function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });

  return stream.messages.map((message) => (
    <MessageWithForkControls
      key={message.id}
      stream={stream}
      message={message}
    />
  ));
}

function MessageWithForkControls({
  stream,
  message,
}: {
  stream: ReturnType<typeof useStream>;
  message: BaseMessage;
}) {
  const metadata = useMessageMetadata(stream, message.id);
  const checkpointId = metadata?.parentCheckpointId;
  const [editedText, setEditedText] = useState(message.text);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!checkpointId) return;

        stream.submit(
          { messages: [{ type: "human", content: editedText }] },
          { forkFrom: checkpointId }
        );
      }}
    >
      <textarea
        value={editedText}
        onChange={(event) => setEditedText(event.target.value)}
      />
      <button disabled={!checkpointId || editedText === message.text}>
        Submit edited branch
      </button>
    </form>
  );
}
```

`parentCheckpointId` 指向该消息之前的检查点。编辑或重新生成时，从这个检查点创建分支。

## 编辑消息 {#edit-a-message}

按以下步骤编辑用户消息并创建对话分支：

1. 从消息元数据读取 `parentCheckpointId`。
2. 提交编辑后的消息，并设置 `forkFrom: checkpointId`。
3. 智能体从该检查点重新运行。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function handleEdit(
  stream: ReturnType<typeof useStream>,
  originalMsg: HumanMessage,
  metadata: MessageMetadata | undefined,
  newText: string
) {
  if (!metadata?.parentCheckpointId) return;

  stream.submit(
    {
      messages: [{ type: "human", content: newText }],
    },
    { forkFrom: metadata.parentCheckpointId }
  );
}
```

编辑后，智能体会用更新后的消息从分叉点重新运行。原有路径仍保存在该线程的历史中。

## 重新生成回复 {#regenerate-a-response}

保持输入不变，重新生成 AI 回复：

1. 从 AI 消息的元数据读取 `parentCheckpointId`。
2. 提交时将输入设为 `undefined`，并设置 `forkFrom: checkpointId`。
3. 智能体从该检查点生成新的回复。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function handleRegenerate(
  stream: ReturnType<typeof useStream>,
  metadata: MessageMetadata | undefined
) {
  if (!metadata?.parentCheckpointId) return;

  stream.submit(undefined, {
    forkFrom: metadata.parentCheckpointId,
  });
}
```

SDK 将 `undefined` 转成 `null`，表示从检查点继续，但不提供新输入。传入空对象（`{}`）则表示提供新输入。每次重新生成都会在同一线程中创建一条新路径。

> [!WARNING]
>
> 重新生成可能再次执行后续工具和 API 调用，但不会撤销原运行已经造成的外部变更。操作前请先检查这些影响。

> [!TIP]
>
> 重新生成适用于非确定性的智能体。大语言模型的输出会随温度（Temperature）变化，即使提示不变，重新运行也常会得到有实质差异的回复。

## 分支的底层机制 {#how-branching-works-under-the-hood}

LangGraph 在每个超步（Super-step）的边界将状态保存为**检查点**。在同一个超步中并行运行的节点，共用同一道检查点边界。提交时如果指定 `forkFrom`，后端就会从该检查点开始新的执行路径，而不是在当前对话末尾继续追加。由此形成一棵树：

```
User: "What is React?"
  └─ AI: "React is a JavaScript library..." (branch A)
  └─ AI: "React is a UI framework..." (branch B, regenerated)

User: "Tell me about hooks" (branch A)
  └─ AI: "Hooks are functions..."

User: "Tell me about JSX" (edited from branch A)
  └─ AI: "JSX is a syntax extension..."
```

每条路径都保存在检查点存储中。如果要跨检查点构建独立的时间线视图，可以使用 `stream.client.threads.getHistory(threadId)`。历史记录按时间倒序排列，默认返回 10 条。使用每个状态的 `parent_checkpoint` 还原父子关系，不能仅凭列表中的位置判断它属于哪个分支。

## 最佳实践 {#best-practices}

- **在消息组件中读取元数据。** 在渲染该条消息操作控件的组件中调用 `useMessageMetadata`。
- **鼠标悬停时显示分支操作。** 为保持界面简洁，可以在悬停时显示编辑和重新生成按钮。键盘聚焦时也应能操作。
- **按需刷新历史。** 仅在渲染时间线或分支运行稳定后，调用 `client.threads.getHistory()`。
- **流式输出期间禁用控件。** 智能体正在生成回复时，禁止编辑或重新生成。启用这些操作前，先检查 `stream.isLoading`。
- **取消编辑时还原原文。** 用户开始编辑后取消，应将文本区域恢复为原消息内容。
- **用较深的检查点树进行测试。** 频繁编辑和重新生成的用户可能创建许多路径。确保时间线仍能流畅渲染。

***

如需实时查询，可通过 MCP [连接这份文档](https://docs.langchain.com/use-these-docs.md)与所用的智能体。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/branching-chat.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
