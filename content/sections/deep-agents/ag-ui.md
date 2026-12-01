---
title: "Agent User Interaction Protocol (AG-UI)"
titleZh: "智能体用户交互协议（AG-UI）"
source: "https://docs.langchain.com/oss/python/deepagents/ag-ui"
descriptionZh: "通过智能体用户交互协议（AG-UI）提供深度智能体，向任何 AG-UI 客户端或前端实时传输事件。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 智能体用户交互协议（AG-UI）

> 通过智能体用户交互协议（AG-UI）提供深度智能体，向任何 AG-UI 客户端或前端实时传输事件。

[智能体用户交互协议（AG-UI）](https://docs.ag-ui.com)是一种开放、轻量、基于事件的协议，统一了 AI 智能体连接面向用户的应用程序的方式。
通过 AG-UI 提供深度智能体，可将一次运行表示为带类型的事件流，包括消息、工具调用、推理、状态和生命周期事件。任何 AG-UI 客户端都能消费这些事件，前端无需依赖 LangGraph 的内部实现。

> [!NOTE]
>
> AG-UI 用于连接智能体后端和面向用户的前端。它与 Deep Agents 支持的其他协议有不同的用途：
>
> * **AG-UI** 将深度智能体与前端应用程序连接起来（本页介绍）。
> * [智能体客户端协议（ACP）](https://docs.langchain.com/oss/python/deepagents/acp.md)将深度智能体与代码编辑器或 IDE 连接起来。
> * [模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)让深度智能体调用外部服务器提供的工具。
> * [Agent2Agent（A2A）](https://docs.langchain.com/oss/python/deepagents/a2a.md)将深度智能体与其他智能体连接起来。

## 快速开始 {#quickstart}

先将深度智能体作为 LangGraph 图提供服务，再接入 TypeScript 的 `@ag-ui/langgraph` 适配器，让 AG-UI 客户端可以调用它。

### 安装依赖 {#install-dependencies}

安装 Deep Agents 和 LangGraph CLI，以便提供图服务。后续步骤使用 TypeScript 的 AG-UI 适配器（`@ag-ui/langgraph`）。关于 Python CopilotKit 或 AG-UI FastAPI 桥接，请参阅 [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit.md)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install deepagents "langgraph-cli[inmem]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add deepagents "langgraph-cli[inmem]"
```

使用 `createDeepAgent`（Python 中为 `create_deep_agent`）创建的深度智能体就是一个 LangGraph 图。要让 AG-UI 客户端访问该图，先用 LangSmith Agent Server 提供图服务，然后让 AG-UI 适配器连接该服务器。

### 创建深度智能体 {#create-a-deep-agent}

定义智能体并导出图，以便 Agent Server 加载。

```python icon="robot" title="agent.py" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    system_prompt="You are an expert researcher.",
)
```

### 提供智能体服务 {#serve-the-agent}

在项目根目录的 `langgraph.json` 文件中注册图。

```json icon="file-code" title="langgraph.json" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "deep_agent": "./agent.py:agent"
  },
  "env": ".env"
}
```

启动 LangGraph 开发服务器。可以通过 HTTP 地址 `http://localhost:2024` 访问图。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
langgraph dev
```

### 连接 AG-UI 适配器 {#connect-the-ag-ui-adapter}

TypeScript 包 `@ag-ui/langgraph` 将运行中的图封装成任何客户端都能调用的 AG-UI 智能体。配置运行中的 Agent Server 地址，并指定要加载的图名称。不论该图是用 Python 还是 TypeScript 编写，都可以采用同样的方式。

```ts icon="plug" title="ag-ui agent" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { LangGraphAgent } from "@ag-ui/langgraph";

const agent = new LangGraphAgent({
  graphId: "deep_agent",
  deploymentUrl: "http://localhost:2024",
});
```

<Card title="npm 上的 AG-UI LangGraph 适配器" href="https://www.npmjs.com/package/@ag-ui/langgraph" icon="external-link" rich>
`@ag-ui/langgraph` 包为 LangGraph 图实现了 AG-UI 协议，也支持深度智能体。
</Card>

## 流式传输事件 {#stream-events}

AG-UI 的基础是事件流。深度智能体运行时，适配器将 LangGraph 的执行转换为带类型的 AG-UI 事件。客户端可以订阅这些事件，在每条事件到达时更新界面，而无需等待最终答复。

一次深度智能体运行可映射到多种 AG-UI 事件，其中主要的类型如下：

| 深度智能体活动 | AG-UI 事件 |
| - | - |
| 运行生命周期 | `RUN_STARTED`、`RUN_FINISHED`、`RUN_ERROR` |
| 图节点进度 | `STEP_STARTED`、`STEP_FINISHED` |
| 助手文本 | `TEXT_MESSAGE_START`、`TEXT_MESSAGE_CONTENT`、`TEXT_MESSAGE_END` |
| 工具调用 | `TOOL_CALL_START`、`TOOL_CALL_ARGS`、`TOOL_CALL_END`、`TOOL_CALL_RESULT` |
| 推理 | `REASONING_START`、`REASONING_MESSAGE_CONTENT`、`REASONING_END` |
| 共享状态（待办事项、子智能体、自定义键） | `STATE_SNAPSHOT`、`STATE_DELTA` |
| 对话历史 | `MESSAGES_SNAPSHOT` |

状态更新使用 `STATE_SNAPSHOT` 提供完整的初始状态，使用 `STATE_DELTA`（JSON Patch，RFC 6902）提供增量变更。这样客户端就能同步待办事项、计划和子智能体的状态，而不必在每一步重新发送完整状态。

若要直接观察事件流，请在运行智能体时传入订阅者。每种事件都有对应的 `on…Event` 回调：

```ts icon="activity" title="observe.ts" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { LangGraphAgent } from "@ag-ui/langgraph";

const agent = new LangGraphAgent({
  graphId: "deep_agent",
  deploymentUrl: "http://localhost:2024",
  initialMessages: [
    { id: "1", role: "user", content: "Research the AG-UI protocol." },
  ],
});

await agent.runAgent(
  {},
  {
    onTextMessageContentEvent({ event }) {
      process.stdout.write(event.delta);
    },
    onToolCallStartEvent({ event }) {
      console.log(`\n[tool] ${event.toolCallName}`);
    },
    onStateSnapshotEvent({ event }) {
      console.log("\n[state]", event.snapshot);
    },
    onRunFinishedEvent() {
      console.log("\n[done]");
    },
  },
);
```

深度智能体暂停并等待人工输入时，这次运行会以中断结束。默认情况下，`@ag-ui/langgraph` 在发出 `RUN_FINISHED` 的同时，也会发出旧版的 `on_interrupt` 自定义事件。如果想通过 `RUN_FINISHED` 接收 AG-UI 的结构化中断结果（`outcome.type === "interrupt"`），创建智能体时请设置 `emitInterruptOutcome: true`：

```ts icon="hand-stop" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const agent = new LangGraphAgent({
  graphId: "deep_agent",
  deploymentUrl: "http://localhost:2024",
  emitInterruptOutcome: true,
});
```

在下次输入中传递标准 AG-UI `resume` 字段，即可恢复运行：

```ts icon="hand-stop" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const input = {
  threadId: "t1",
  runId: "r2",
  messages: [],
  resume: [
    { interruptId: "int-abc", status: "resolved", payload: { approved: true } },
  ],
};
```

关于中断机制本身，请参阅[人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。

> [!NOTE]
>
> 完整事件结构见 [AG-UI 事件参考](https://docs.ag-ui.com/concepts/events)。

## 连接前端 {#connect-a-frontend}

任何 AG-UI 客户端都可以调用通过该协议提供的深度智能体，因此无需自己实现消息渲染、流式传输或状态同步。让客户端连接适配器（或封装该适配器的运行时），然后通过 `graphId` 选择智能体。

<Card title="CopilotKit" href="https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit.md" icon="external-link" rich>
为 LangGraph 和 Deep Agents 提供 AG-UI 支持的 React 聊天运行时，包括 Python FastAPI 桥接。
</Card>

<Card title="AG-UI 客户端" href="https://docs.ag-ui.com/integrations" icon="external-link" rich>
查看 AG-UI 客户端和 SDK 的完整列表，包括终端及移动客户端。
</Card>

<Card title="构建自定义客户端" href="https://docs.ag-ui.com/quickstart/clients" icon="external-link" rich>
使用 AG-UI SDK 直接消费事件流，构建自己的界面。
</Card>

## 编程接口 {#programmatic-api}

`LangGraphAgent` 可连接 Agent Server 上的深度智能体，并将其提供为 AG-UI 智能体。创建实例时指定要加载的图，然后用以下方法控制它。

```ts icon="plug" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { LangGraphAgent } from "@ag-ui/langgraph";

const agent = new LangGraphAgent({
  graphId: "deep_agent",              // matches a key in langgraph.json
  deploymentUrl: "http://localhost:2024",
});
```

* **`runAgent(parameters?, subscriber?)`**：运行智能体，将 AG-UI 事件流式传给订阅者的 `on…Event` 回调（见[流式传输事件](#stream-events)）。运行结束后兑现返回的 Promise。
* **`subscribe(subscriber)`**：注册持续订阅者，可接收每一次运行的事件，无需为每次调用单独订阅。
* **`abortRun()`**：取消进行中的运行。

如需提供初始输入，可以将 `initialMessages` 传给构造函数，也可以在运行前调用 `addMessage` 或 `setMessages`。

## 相关文档 {#see-also}

* [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit.md)：在 Python 和 TypeScript 中通过 AG-UI 使用 Deep Agents 的 CopilotKit 运行时示例。
* [前端概览](https://docs.langchain.com/oss/python/deepagents/frontend/overview.md)：使用 LangChain 前端 SDK 构建可实时显示深度智能体运行进度的界面。
* [人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)：深度智能体的中断与恢复机制。
* [智能体客户端协议（ACP）](https://docs.langchain.com/oss/python/deepagents/acp.md)：将深度智能体连接到代码编辑器和 IDE。
* [AG-UI 文档](https://docs.ag-ui.com)：协议概念、事件和客户端 SDK。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/ag-ui.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
