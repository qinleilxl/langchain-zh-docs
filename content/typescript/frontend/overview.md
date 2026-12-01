---
title: "Overview"
titleZh: "前端概览"
descriptionZh: "将 LangChain 智能体的实时流接入前端，构建生成式用户界面。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/overview
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 前端概览

> 利用 LangChain 智能体的实时流构建生成式 UI

为通过 `createAgent` 创建的智能体构建交互丰富的前端。这里的模式涵盖从基础消息渲染到人工审批、提交排队、持久流重连和时间旅行调试等高级工作流。

LangChain 前端 SDK 面向**智能体应用**，能力不止是给聊天机器人逐个流式输出词元。渲染消息的同一个 Hook 还能访问智能体的持久线程状态、工具调用生命周期、中断、检查点历史和自定义状态值。这样，你的界面就能成为长时间运行任务的控制面板。

> [!NOTE]
>
> 这些模式使用 v1 版前端 SDK 包。如果你使用的是更早的版本，请参阅 [React](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-react/docs/v1-migration.md)、[Vue](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-vue/docs/v1-migration.md)、[Svelte](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-svelte/docs/v1-migration.md) 或 [Angular](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-angular/docs/v1-migration.md) 的迁移指南。

## 架构 {#architecture}

所有模式都遵循相同的架构：`createAgent` 后端通过 SDK 的流式 API 向前端传输状态。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{
  init: {
    "fontFamily": "monospace",
    "flowchart": {
      "curve": "curve"
    }
  }
}%%
graph LR
  FRONTEND["useStream()"]
  BACKEND["createAgent()"]

  BACKEND --"stream"--> FRONTEND
  FRONTEND --"submit"--> BACKEND

  classDef blueHighlight fill:#E5F4FF,stroke:#006DDD,color:#030710;
  classDef greenHighlight fill:#F6FFDB,stroke:#6E8900,color:#2E3900;
  class FRONTEND blueHighlight;
  class BACKEND greenHighlight;
```

在后端，`createAgent` 生成一个编译后的 LangGraph 图，并提供流式 API。在前端，流句柄连接到该 API，提供消息、工具调用、中断、状态值和线程元数据等响应式状态，可用任意框架渲染。

## 为什么使用 LangChain 前端 SDK？ {#why-use-the-langchain-frontend-sdks}

大多数 AI UI 库都能把流式文本追加到聊天记录中。LangChain 的 SDK 还提供生产环境智能体所需的运行时能力：

| 能力 | 可在界面中实现的功能 |
| - | - |
| **持久线程** | 重新加载页面、切换设备或重新接入某次运行时，不会丢失对话状态。 |
| **有类型的智能体状态** | 渲染任意状态键。除了消息，还可以展示待办事项、流水线输出、引用、沙箱文件、指标或自定义业务对象。 |
| **工具调用生命周期** | 用专门的界面卡片展示执行中、已完成和失败的工具调用，无需直接显示原始 JSON。 |
| **中断** | 暂停执行，等待人工审批、编辑或补充信息，再从智能体停止的位置继续。 |
| **检查点** | 利用持久化状态快照实现编辑、重试、分支、审计和时间旅行。 |
| **嵌套执行** | 分层展示 Deep Agents、子智能体和图节点，避免把所有内容压到一个难以阅读的流中。 |
| **框架原生响应性** | 在 React、Vue、Svelte 或 Angular 中使用相同的协议，同时保留各框架惯用的 Hook、组合式函数、Store 或信号。 |

这些基础能力让你能够设计这样的界面：在智能体执行任务的同时，用户可以查看进度、引导执行、暂停、恢复或创建分支。

> [tab] agent.ts
>
> ```ts agent.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { MemorySaver } from "@langchain/langgraph";
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [getWeather, searchWeb],
>   checkpointer: new MemorySaver(),
> });
> ```

> [tab] Chat.tsx
>
> ```tsx Chat.tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
> import type { agent } from "./agent";
>
> function Chat() {
>   const stream = useStream<typeof agent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "agent",
>   });
>
>   return (
>     <div>
>       {stream.messages.map((msg) => (
>         <Message key={msg.id} message={msg} />
>       ))}
>     </div>
>   );
> }
> ```

React、Vue 和 Svelte 使用 `useStream`；Angular 使用 `injectStream`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";      // React
import { useStream } from "@langchain/vue";        // Vue
import { useStream } from "@langchain/svelte";     // Svelte
import { injectStream } from "@langchain/angular"; // Angular
```

## 类型推断 {#type-inference}

为 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)（Angular 中则为 [`injectStream`](https://reference.langchain.com/javascript/langchain-angular/injectStream)）传入类型参数，就能以类型安全的方式访问 `stream.messages`、`stream.toolCalls`、`stream.interrupt`、`stream.values` 等响应式状态。

导入智能体，然后把 `typeof myAgent` 作为类型参数。TypeScript 会从编译后的图推断状态模式：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { myAgent } from "./agent";

const stream = useStream<typeof myAgent>({
  apiUrl: "http://localhost:2024",
  assistantId: "agent",
});
```

自定义状态键也会自动推断，不必手动定义接口。

## 前端模式 {#patterns}

### 渲染消息和输出 {#render-messages-and-output}

<CardGroup cols={3}>
  <Card title="Markdown 消息" icon="markdown" href="https://docs.langchain.com/oss/javascript/langchain/frontend/markdown-messages.md" rich>
    解析并渲染流式 Markdown，保留格式和代码高亮。
  </Card>
  <Card title="结构化输出" icon="layout-grid" href="https://docs.langchain.com/oss/javascript/langchain/frontend/structured-output.md" rich>
    用自定义 UI 组件渲染有类型的智能体响应，而不是仅显示纯文本。
  </Card>
  <Card title="推理词元" icon="brain" href="https://docs.langchain.com/oss/javascript/langchain/frontend/reasoning-tokens.md" rich>
    在可折叠的区块中展示模型的推理过程。
  </Card>
  <Card title="生成式 UI" icon="wand" href="https://docs.langchain.com/oss/javascript/langchain/frontend/generative-ui-overview.md" rich>
    渲染智能体生成的界面，涵盖受控、声明式和开放式等不同方式。
  </Card>
</CardGroup>

### 展示智能体操作 {#display-agent-actions}

<CardGroup cols={3}>
  <Card title="工具调用" icon="tool" href="https://docs.langchain.com/oss/javascript/langchain/frontend/tool-calling.md" rich>
    用内容丰富、类型安全的界面卡片展示工具调用及其加载和错误状态。
  </Card>
  <Card title="无头工具" icon="device-desktop" href="https://docs.langchain.com/oss/javascript/langchain/frontend/headless-tools.md" rich>
    在客户端运行浏览器和设备 API，同时在智能体端保留有类型的工具模式。
  </Card>
  <Card title="人工介入" icon="user-check" href="https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop.md" rich>
    暂停智能体，等待人工审批、拒绝或编辑操作。
  </Card>
</CardGroup>

### 管理对话 {#manage-conversations}

<CardGroup cols={3}>
  <Card title="分支聊天" icon="git-branch" href="https://docs.langchain.com/oss/javascript/langchain/frontend/branching-chat.md" rich>
    编辑消息、重新生成响应，并浏览对话分支。
  </Card>
  <Card title="消息队列" icon="list-check" href="https://docs.langchain.com/oss/javascript/langchain/frontend/message-queues.md" rich>
    将多条消息加入队列，由智能体按顺序处理。
  </Card>
</CardGroup>

### 高级流式传输 {#advanced-streaming}

<CardGroup cols={3}>
  <Card title="接入与重新接入流" icon="plug-connected" href="https://docs.langchain.com/oss/javascript/langchain/frontend/join-rejoin.md" rich>
    断开连接后可重新接入仍在运行的智能体流，且不会丢失进度。
  </Card>
  <Card title="时间旅行" icon="clock" href="https://docs.langchain.com/oss/javascript/langchain/frontend/time-travel.md" rich>
    查看、浏览对话历史中的任意检查点，并从中恢复执行。
  </Card>
</CardGroup>

## 选择前端模式 {#choosing-a-frontend-pattern}

从应用需要解决的用户体验问题出发：

| 如果用户需要…… | 可以从这里入手 |
| - | - |
| 了解智能体正在做什么 | [工具调用](https://docs.langchain.com/oss/javascript/langchain/frontend/tool-calling.md)和[推理词元](https://docs.langchain.com/oss/javascript/langchain/frontend/reasoning-tokens.md) |
| 安全地审批敏感操作 | [人工介入](https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop.md) |
| 在运行过程中提交新任务 | [消息队列](https://docs.langchain.com/oss/javascript/langchain/frontend/message-queues.md) |
| 暂时离开，之后再继续查看长时间运行的任务 | [接入与重新接入流](https://docs.langchain.com/oss/javascript/langchain/frontend/join-rejoin.md) |
| 从较早的对话轮次编辑或重试 | [分支聊天](https://docs.langchain.com/oss/javascript/langchain/frontend/branching-chat.md)和[时间旅行](https://docs.langchain.com/oss/javascript/langchain/frontend/time-travel.md) |
| 将状态渲染为应用界面，而非聊天记录 | [结构化输出](https://docs.langchain.com/oss/javascript/langchain/frontend/structured-output.md)、[生成式 UI](https://docs.langchain.com/oss/javascript/langchain/frontend/generative-ui-overview.md)和 [Deep Agents 前端模式](https://docs.langchain.com/oss/javascript/deepagents/frontend/overview.md) |

## 集成 {#integrations}

流式 API 不依赖任何 UI 实现，可搭配任意组件库或生成式 UI 框架。组件库可负责展示层，LangChain SDK 则负责底层的智能体运行时状态、恢复执行、中断和检查点机制。

<CardGroup cols={3}>
  <Card title="AI Elements" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/ai-elements.md" rich>
    用于 AI 聊天的可组合 shadcn/ui 组件：`Conversation`、`Message`、`Tool` 和 `Reasoning`。
  </Card>
  <Card title="assistant-ui" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/assistant-ui.md" rich>
    无头 React 框架，内置线程管理、分支和附件支持。
  </Card>
  <Card title="OpenUI" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/openui.md" rich>
    生成式 UI 库，通过 openui-lang 组件领域专用语言构建数据丰富的报告和仪表盘。
  </Card>
</CardGroup>

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/overview.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
