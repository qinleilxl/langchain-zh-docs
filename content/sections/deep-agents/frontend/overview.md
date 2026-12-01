---
title: "Overview"
titleZh: "Deep Agents 前端概览"
source: "https://docs.langchain.com/oss/python/deepagents/frontend/overview"
descriptionZh: "构建实时显示子智能体事件流、任务进度和沙盒的 Deep Agents 界面。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Deep Agents 前端概览

> 构建实时显示子智能体事件流、任务进度和沙盒的 Deep Agents 界面。

构建前端界面，实时展示深度智能体的工作流程。
这些模式展示如何呈现子智能体进度、任务规划、流式内容，
以及如何为用 `createDeepAgent` 创建的智能体提供类似 IDE 的沙盒体验。

在把任务委派过程展示给用户的界面中，深度智能体尤为有用。
LangChain SDK 可以展示协调者、发现的子智能体、自定义状态和沙盒中的产物，
而不必只显示一个看不到过程的助手消息气泡。
用户因此可以查看一个长任务是如何拆解并逐步完成的。

> [!NOTE]
>
> 这些模式使用 v1 版前端 SDK 软件包。若使用较早版本，请参阅 [React](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-react/docs/v1-migration.md)、[Vue](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-vue/docs/v1-migration.md)、[Svelte](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-svelte/docs/v1-migration.md) 和 [Angular](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-angular/docs/v1-migration.md) 的迁移指南。

## 架构 {#architecture}

Deep Agents 采用协调者与工作者架构。主智能体负责任务规划并将工作委派给专用子智能体，各子智能体独立运行。在前端，v1 流句柄会在根流上提供协调者的消息，也会公开子智能体发现快照，以支持只展示某个子智能体的视图。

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
  SELECTORS["selector helpers"]
  BACKEND["createDeepAgent()"]
  SUB1["Subagent A"]
  SUB2["Subagent B"]

  BACKEND --"stream"--> FRONTEND
  FRONTEND --"scope by subagent"--> SELECTORS
  SELECTORS --> SUB1
  SELECTORS --> SUB2
  FRONTEND --"submit"--> BACKEND
  BACKEND --"delegate"--> SUB1
  BACKEND --"delegate"--> SUB2
  SUB1 --"result"--> BACKEND
  SUB2 --"result"--> BACKEND

  classDef blueHighlight fill:#E5F4FF,stroke:#006DDD,color:#030710;
  classDef greenHighlight fill:#F6FFDB,stroke:#6E8900,color:#2E3900;
  classDef purpleHighlight fill:#EBD0F0,stroke:#885270,color:#441E33;
  class FRONTEND,SELECTORS blueHighlight;
  class BACKEND greenHighlight;
  class SUB1,SUB2 purpleHighlight;
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
    subagents=[
        {
            "name": "researcher",
            "description": "Research assistant",
            "system_prompt": "You are a research assistant.",
        }
    ],
)
```

前端用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 建立连接，方式与 `createAgent` 相同。传入[类型参数](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)，使流状态具有类型安全。深度智能体的界面模式使用 `stream.subagents`、`useMessages(stream, subagent)` 等选择器辅助函数，以及 `stream.values.todos` 等自定义状态值来渲染各子智能体的界面。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

function App() {
  const stream = useStream<typeof agent>({
    apiUrl: "http://localhost:2024",
    assistantId: "agent",
  });

  // Deep agent state beyond messages
  const todos = stream.values?.todos;
  const subagents = [...stream.subagents.values()];
}
```

## SDK 提供哪些信息 {#what-the-sdk-exposes}

深度智能体的界面通常不只需要最终答案。
前端 SDK 为用户关心的各个运行环节提供结构化投影：

| 投影 | 用途 |
| - | - |
| `stream.messages` | 协调者的对话和最终汇总。 |
| `stream.subagents` | 实时发现专用子智能体，包括其状态和任务元数据。 |
| `stream.values` | 共享状态，如待办、计划、报告章节、沙盒元数据或智能体写入的任意自定义键。 |
| 工具调用状态 | 把文件系统、搜索、浏览器或领域工具显示为带进度和结果的卡片。 |
| 中断 | 在需要用户批准或补充输入时暂停被委派的任务，同时保留运行状态。 |

这样构建的界面更接近 IDE、任务看板或工作流监控器，
而不只是普通的聊天记录。

## 界面模式 {#patterns}

<CardGroup cols={2}>
<Card title="子智能体流式传输" href="https://docs.langchain.com/oss/python/deepagents/frontend/subagent-streaming.md" icon="users" rich>
用可折叠卡片展示专用子智能体，提供流式内容和进度追踪。
</Card>
<Card title="待办列表" href="https://docs.langchain.com/oss/python/deepagents/frontend/todo-list.md" icon="list-check" rich>
智能体启用任务规划后，可用实时待办列表追踪进度。
</Card>
<Card title="沙盒" href="https://docs.langchain.com/oss/python/deepagents/frontend/sandbox.md" icon="box" rich>
以沙盒为后端，构建带文件浏览器、代码查看器和差异面板的类 IDE 界面。
</Card>
</CardGroup>

## 相关模式 {#related-patterns}

[LangChain 前端模式](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)
中的 Markdown 消息、工具调用和人工介入同样适用于深度智能体。
Deep Agents 基于同一个 LangGraph 运行时，
因此 `useStream` 提供相同的核心 API。

要了解如何可视化底层的图，请参阅
[LangGraph 前端模式](https://docs.langchain.com/oss/python/langgraph/frontend/overview.md)。
其中展示了如何把图节点和状态键直接映射到界面组件。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/frontend/overview.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
