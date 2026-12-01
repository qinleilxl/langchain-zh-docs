---
title: Overview
titleZh: 前端概览
source: https://docs.langchain.com/oss/python/langchain/frontend/overview
status: translated
---

# 前端概览

> 借助 LangChain 智能体的实时流式输出，构建生成式界面（Generative UI）。

使用 `createAgent` 创建智能体后，可以为它开发功能丰富的交互式前端。本节介绍的模式涵盖基本消息渲染，以及人工介入审批（Human-in-the-loop approval）、提交排队、重新接入不中断的流和时间回溯调试（Time travel debugging）等进阶流程。

LangChain 前端 SDK 面向的是**智能体应用**，也适用于只需逐个输出词元的聊天机器人。渲染消息所用的同一个 Hook（钩子），还会提供可持久化的线程状态、工具调用生命周期、中断、检查点历史和自定义状态值。这样，用户就能在界面中查看和控制长时间运行的智能体任务。

> [!NOTE]
>
> 本文的模式适用于 v1 前端 SDK。若使用早期版本，请查看 [React](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-react/docs/v1-migration.md)、[Vue](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-vue/docs/v1-migration.md)、[Svelte](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-svelte/docs/v1-migration.md) 或 [Angular](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-angular/docs/v1-migration.md) 的迁移指南。

## 架构 {#architecture}

这些模式采用同一种架构：通过 SDK 的流式 API，将 `createAgent` 后端的状态持续传给前端。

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

在后端，`createAgent` 会生成一个编译后的 LangGraph 图，并通过它提供流式 API。在前端，流对象连接该 API，持续提供消息、工具调用、中断、状态值和线程元数据。你可以用任意前端框架，把这些响应式状态渲染到界面中。

## 为什么使用 LangChain 前端 SDK？ {#why-use-the-langchain-frontend-sdks}

大多数 AI 界面库可以把流式文本追加到聊天记录。用于生产环境的智能体还需要处理更多运行时状态，LangChain SDK 为此提供了以下能力：

| 能力 | 在界面中可以实现什么 |
| - | - |
| **可持久化的线程（Durable threads）** | 刷新页面、切换设备或重新接入一次运行时，保留对话状态。 |
| **类型化的智能体状态（Typed agent state）** | 渲染任意状态字段，例如待办、流水线结果、引用、沙盒文件、指标或自定义业务对象。 |
| **工具调用生命周期（Tool-call lifecycle）** | 用专门的界面卡片显示等待中、已完成或失败的工具调用，避免直接展示原始 JSON。 |
| **中断（Interrupts）** | 暂停执行，让用户审批、修改或补充信息，再从智能体停止的位置恢复。 |
| **检查点（Checkpoints）** | 根据保存的状态快照，实现编辑、重试、分支、审计和时间回溯。 |
| **嵌套执行（Nested execution）** | 分别展示 Deep Agents（深度智能体）、子智能体和图节点，避免把它们的事件堆在一条难以读懂的流中。 |
| **框架原生的响应式状态** | React、Vue、Svelte 或 Angular 共用一套协议，各自按惯用的 Hook、Composable（组合式函数）、Store（状态容器）或 Signal（信号）读取状态。 |

有了这些基础能力，用户就能在智能体工作时查看和引导任务，暂停、恢复运行，或者创建分支试用不同做法。

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langgraph.checkpoint.memory import MemorySaver

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[get_weather, search_web],
    checkpointer=MemorySaver(),
)
```

```ts types.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export interface GraphState {
  messages: BaseMessage[];
}
```

```tsx Chat.tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import type { GraphState } from "./types";

function Chat() {
  const stream = useStream<GraphState>({
    apiUrl: "http://localhost:2024",
    assistantId: "agent",
  });

  return (
    <div>
      {stream.messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
    </div>
  );
}
```

React、Vue 和 Svelte 使用 `useStream`。Angular 使用 `injectStream`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";      // React
import { useStream } from "@langchain/vue";        // Vue
import { useStream } from "@langchain/svelte";     // Svelte
import { injectStream } from "@langchain/angular"; // Angular
```

## 类型推断（Type inference） {#type-inference}

给 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)（Angular 中是 [`injectStream`](https://reference.langchain.com/javascript/langchain-angular/injectStream)）传入类型参数，即可在类型检查下访问 `stream.messages`、`stream.toolCalls`、`stream.interrupt`、`stream.values` 及其他响应式状态。

定义一个符合智能体状态结构的 TypeScript 接口，把它用作类型参数：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { BaseMessage } from "langchain";

interface AgentState {
  messages: BaseMessage[];
}

const stream = useStream<AgentState>({
  apiUrl: "http://localhost:2024",
  assistantId: "agent",
});
```

将 `langgraph.json` 中的图名称设为 `assistantId`。本节各模式中的示例使用了 `typeof myAgent`，请替换成你的接口名称，例如 `AgentState`。

如果智能体公开自定义状态字段，可以扩展该接口：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { BaseMessage, Todo } from "langchain";

interface AgentState {
  messages: BaseMessage[];
  todos: Todo[];
}
```

## 前端模式（Patterns） {#patterns}

### 渲染消息与输出 {#render-messages-and-output}

- [Markdown 消息（Markdown messages）](https://docs.langchain.com/oss/python/langchain/frontend/markdown-messages.md)：解析和显示流式 Markdown，并为代码添加正确的语法高亮。
- [结构化输出（Structured output）](https://docs.langchain.com/oss/python/langchain/frontend/structured-output.md)：将类型明确的智能体响应渲染为自定义组件。
- [推理词元（Reasoning tokens）](https://docs.langchain.com/oss/python/langchain/frontend/reasoning-tokens.md)：把模型的推理过程放在可折叠区域里。
- [生成式界面（Generative UI）](https://docs.langchain.com/oss/python/langchain/frontend/generative-ui-overview.md)：根据智能体的输出生成界面，涵盖受控式、声明式和开放式三种方式。

### 展示智能体操作 {#display-agent-actions}

- [工具调用（Tool calling）](https://docs.langchain.com/oss/python/langchain/frontend/tool-calling.md)：以类型安全的卡片呈现工具调用，包括加载和错误状态。
- [无界面工具（Headless tools）](https://docs.langchain.com/oss/python/langchain/frontend/headless-tools.md)：让客户端调用浏览器和设备 API，工具的类型结构仍定义在智能体一侧。
- [人工介入（Human-in-the-loop）](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md)：暂停智能体，让人审批、拒绝或修改操作。

### 管理对话 {#manage-conversations}

- [分支对话（Branching chat）](https://docs.langchain.com/oss/python/langchain/frontend/branching-chat.md)：编辑消息，重新生成回复，在对话分支之间切换。
- [消息队列（Message queues）](https://docs.langchain.com/oss/python/langchain/frontend/message-queues.md)：将多条消息排队，由智能体逐条处理。

### 进阶流式模式 {#advanced-streaming}

- [接入与重新接入流（Join & rejoin streams）](https://docs.langchain.com/oss/python/langchain/frontend/join-rejoin.md)：断开正在运行的智能体流后重新连接，保留原有进度。
- [时间回溯（Time travel）](https://docs.langchain.com/oss/python/langchain/frontend/time-travel.md)：查看对话历史中的任意检查点，跳转到该处并从中恢复运行。

## 如何选择前端模式？ {#choosing-a-frontend-pattern}

先明确你的应用需要帮助用户完成什么：

| 用户需要…… | 从这里入手 |
| - | - |
| 了解智能体正在做什么 | [工具调用](https://docs.langchain.com/oss/python/langchain/frontend/tool-calling.md)和[推理词元](https://docs.langchain.com/oss/python/langchain/frontend/reasoning-tokens.md) |
| 安全审批敏感操作 | [人工介入](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md) |
| 在任务运行时继续提交内容 | [消息队列](https://docs.langchain.com/oss/python/langchain/frontend/message-queues.md) |
| 离开后回到耗时任务 | [接入与重新接入流](https://docs.langchain.com/oss/python/langchain/frontend/join-rejoin.md) |
| 回到较早的轮次进行编辑或重试 | [分支对话](https://docs.langchain.com/oss/python/langchain/frontend/branching-chat.md)和[时间回溯](https://docs.langchain.com/oss/python/langchain/frontend/time-travel.md) |
| 把状态呈现为独立应用，而非聊天记录 | [结构化输出](https://docs.langchain.com/oss/python/langchain/frontend/structured-output.md)、[生成式界面](https://docs.langchain.com/oss/python/langchain/frontend/generative-ui-overview.md)和[Deep Agents 前端模式](https://docs.langchain.com/oss/python/deepagents/frontend/overview.md) |

## 集成（Integrations） {#integrations}

流式 API 不依赖特定界面，可以搭配任意组件库或生成式界面框架。组件库负责展示；LangChain SDK 负责其下的智能体运行状态、恢复、中断和检查点。

- [AI Elements](https://docs.langchain.com/oss/python/langchain/frontend/integrations/ai-elements.md)：基于 shadcn/ui 的 AI 对话组件库，包含可组合的 `Conversation`、`Message`、`Tool` 和 `Reasoning`。
- [assistant-ui](https://docs.langchain.com/oss/python/langchain/frontend/integrations/assistant-ui.md)：无界面的 React 框架，内置线程管理、分支和附件支持。
- [OpenUI](https://docs.langchain.com/oss/python/langchain/frontend/integrations/openui.md)：使用组件领域特定语言（DSL）openui-lang 的生成式界面库，适合生成数据密集的报表和仪表盘。

***

如需实时查询，可通过 MCP [连接这份文档](https://docs.langchain.com/use-these-docs.md)与所用的智能体。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/overview.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
