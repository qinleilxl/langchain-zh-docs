---
title: "Branching chat"
titleZh: "分支聊天"
descriptionZh: "从检查点创建分支，编辑历史消息或重新生成智能体响应。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/branching-chat
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 分支聊天

> 从检查点创建分支，编辑消息并重新生成响应

与 AI 智能体的对话很少是线性的。你可能想换一种方式提问、重新生成不满意的回答，或在保留检查点历史的同时尝试不同的对话路径。分支聊天使用 LangGraph 检查点作为分支起点：每次编辑或重新生成，都会从所选消息的父检查点发起一次新的运行。

> [!NOTE]
>
> 此功能需要 [LangGraph Agent Server](https://docs.langchain.com/oss/javascript/langgraph/local-server.md)。要使用此模式，请用 `langgraph dev` 在本地运行智能体，或[将其部署到 LangSmith](https://docs.langchain.com/langsmith/deployment.md)。

## 什么是分支聊天？ {#what-is-branching-chat}

分支聊天把对话当作一条带检查点的时间线，而不是平铺的消息列表。每条消息的元数据都指向这条消息创建前的检查点。编辑消息或重新生成响应时，会从该检查点发起一次新的运行。

主要能力：

* **编辑任意用户消息：** 改写之前的提示词，并从该处重新运行智能体
* **重新生成任意 AI 响应：** 让智能体针对同一输入给出不同的答案
* **查看历史：** 需要构建分支时间线时，用 LangGraph 客户端加载检查点

## 设置流元数据 {#set-up-stream-metadata}

从根流获取消息，再在渲染各条消息的组件中读取对应的检查点元数据。元数据包含用于创建分支的父检查点 ID。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
>
> const AGENT_URL = "http://localhost:2024";
>
> export function Chat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "simple_agent",
>   });
>
>   return (
>     <div>
>       {stream.messages.map((msg) => (
>         <MessageWithForkControls key={msg.id} stream={stream} message={msg} />
>       ))}
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
>
> const AGENT_URL = "http://localhost:2024";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: AGENT_URL,
>   assistantId: "simple_agent",
> });
> </script>
>
> <template>
>   <div>
>     <MessageWithForkControls
>       v-for="msg in stream.messages.value"
>       :key="msg.id"
>       :stream="stream"
>       :message="msg"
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
>   const AGENT_URL = "http://localhost:2024";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "simple_agent",
>   });
> </script>
>
> <div>
>   {#each stream.messages as msg (msg.id)}
>     <Message
>       message={msg}
>       {stream}
>     />
>   {/each}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { injectStream } from "@langchain/angular";
>
> const AGENT_URL = "http://localhost:2024";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     @for (msg of stream.messages(); track msg.id) {
>       <app-message
>         [message]="msg"
>         [stream]="stream"
>       />
>     }
>   `,
> })
> export class ChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "simple_agent",
>   });
> }
> ```

## 了解消息元数据 {#understand-message-metadata}

`useMessageMetadata(stream, messageId)` 辅助函数返回单条消息的 [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata)。在渲染每条消息的组件中调用它，让元数据始终对应那条消息的 ID：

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

`parentCheckpointId` 指向消息生成前的检查点。用它作为编辑和重新生成时的分支起点。

## 编辑消息 {#edit-a-message}

要编辑一条用户消息并创建对话分支：

1. 从消息的元数据中获取 `parentCheckpointId`
2. 提交编辑后的消息，同时传入 `forkFrom: checkpointId`
3. 智能体从该点重新运行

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

编辑之后：

* 智能体使用更新后的消息，从分支起点重新运行
* 仍可以在线程历史中查看原始路径

## 重新生成响应 {#regenerate-a-response}

要在不更改输入的情况下重新生成 AI 响应：

1. 从 AI 消息的元数据中获取 `parentCheckpointId`
2. 提交时将输入设为 `undefined`，并传入 `forkFrom: checkpointId`
3. 智能体从该点生成新的响应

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

SDK 会把 `undefined` 输入转换为 `null`，表示从检查点继续，且不提供新输入。空对象（`{}`）则算作新输入。每次重新生成都会在同一个线程中创建一条新路径。

> [!WARNING]
>
> 重新生成可能会再次执行下游的工具和 API 调用。这不会撤销原运行产生的外部影响，请在重新生成前核查这些影响。

> [!TIP]
>
> 重新生成适合非确定性的智能体。大语言模型的输出会随温度设置而变化，因此用相同的提示词重新生成，通常会得到明显不同的响应。

## 分支的内部机制 {#how-branching-works-under-the-hood}

LangGraph 在超步的边界处把状态持久化为**检查点**。同一个超步中并行运行的节点共享一个检查点边界。提交时传入 `forkFrom`，后端会从指定位置开辟新的执行路径，而不是追加到当前对话路径。最终会形成树状结构：

```
User: "What is React?"
  └─ AI: "React is a JavaScript library..." (branch A)
  └─ AI: "React is a UI framework..." (branch B, regenerated)

User: "Tell me about hooks" (branch A)
  └─ AI: "Hooks are functions..."

User: "Tell me about JSX" (edited from branch A)
  └─ AI: "JSX is a syntax extension..."
```

每条路径都保存在检查点存储中。需要为多个检查点创建独立的时间线视图时，可调用 `stream.client.threads.getHistory(threadId)`。历史记录按时间倒序返回，默认 10 条。使用每个状态的 `parent_checkpoint` 重建父子关系，因为仅凭列表位置无法识别分支。

## 最佳实践 {#best-practices}

* **在消息组件中读取元数据**：在渲染消息操作控件的组件中调用 `useMessageMetadata`。
* **悬停时显示分支操作**：鼠标悬停时再显示编辑和重新生成按钮，让界面更简洁。
* **按需刷新历史**：仅在渲染时间线或分支运行稳定下来后，才调用 `client.threads.getHistory()`。
* **流式传输期间禁用操作控件**：智能体正在流式输出响应时，不允许编辑或重新生成。启用这些操作前先检查 `stream.isLoading`。
* **取消时恢复原文**：用户开始编辑后又取消时，把文本框重置为消息原文。
* **测试深层检查点树**：频繁编辑和重新生成的用户会创建大量路径。确保时间线仍能高效渲染。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/branching-chat.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
