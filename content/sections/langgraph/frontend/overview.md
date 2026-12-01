---
title: "Overview"
titleZh: "前端概览"
source: "https://docs.langchain.com/oss/python/langgraph/frontend/overview"
descriptionZh: "在前端呈现 LangGraph 智能体"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 前端概览

> 在前端呈现 LangGraph 智能体

构建能实时显示 LangGraph 流程的前端。这里的示例展示了如何呈现
多步的图执行过程，并展示每个节点的状态和自定义
`StateGraph` 工作流流式输出的内容。

LangGraph 在前端的一个优势是，界面可以沿用图的结构。
节点、状态键、检查点、中断、子图和流式消息
都能在运行时获取。因此你可以让界面
直接告诉用户系统正在做什么，
而不是用一条助手消息盖过整个执行过程。

> [!NOTE]
>
> 这些模式使用第 1 版前端 SDK。若仍使用旧版，请参阅 [React](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-react/docs/v1-migration.md)、[Vue](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-vue/docs/v1-migration.md)、[Svelte](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-svelte/docs/v1-migration.md)和 [Angular](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-angular/docs/v1-migration.md) 迁移指南。

## 架构 {#architecture}

LangGraph 图由带名称的节点组成，节点之间通过边相连。每个节点执行一步操作，例如分类、调研、分析或汇总，并将输出写入指定的状态键。在前端，SDK 的流句柄能以响应式方式访问节点输出、流式词元和发现的子图，便于将每个节点映射到一张界面卡片。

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
  GRAPH["StateGraph"]
  N1["Node A"]
  N2["Node B"]
  N3["Node C"]

  GRAPH --"stream"--> FRONTEND
  FRONTEND --"submit"--> GRAPH
  GRAPH --> N1
  N1 --> N2
  N2 --> N3

  classDef blueHighlight fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
  classDef greenHighlight fill:#DCFCE7,stroke:#16A34A,color:#14532D;
  classDef orangeHighlight fill:#FEF3C7,stroke:#D97706,color:#92400E;
  class FRONTEND blueHighlight;
  class GRAPH greenHighlight;
  class N1,N2,N3 orangeHighlight;
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, MessagesState, START, END

class State(MessagesState):
    classification: str
    research: str
    analysis: str
    synthesis: str

graph = StateGraph(State)
graph.add_node("classify", classify_node)
graph.add_node("do_research", research_node)
graph.add_node("analyze", analyze_node)
graph.add_node("synthesize", synthesize_node)
graph.add_edge(START, "classify")
graph.add_edge("classify", "do_research")
graph.add_edge("do_research", "analyze")
graph.add_edge("analyze", "synthesize")
graph.add_edge("synthesize", END)

app = graph.compile()
```

在前端，[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 提供 `stream.subgraphs`，用于发现图的节点和子图，
还提供 `useMessages(stream, node)` 等选择器，便于访问特定节点的流式内容。
如果需要最终的 `synthesis` 等字段，
`stream.values` 仍包含完整的图状态。Angular 通过
[`injectStream`](https://reference.langchain.com/javascript/langchain-angular/injectStream) 提供结构一致的流 API。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

function Pipeline() {
  const stream = useStream<typeof graph>({
    apiUrl: "http://localhost:2024",
    assistantId: "pipeline",
  });

  const classification = stream.values?.classification;
  const research = stream.values?.research;
  const analysis = stream.values?.analysis;
  const graphNodes = [...stream.subgraphs.values()];
}
```

## 与聊天流有什么不同 {#what-makes-this-different-from-a-chat-stream}

自定义图经常用于支撑产品中的工作流，例如调研、审批、
数据流水线、数据补充、代码审查、规划和多步分析。前端 SDK
让你可以用图本身提供的信号来呈现这些工作流：

| 运行时概念 | 前端呈现方式 |
| - | - |
| **带名称的节点** | 为每个节点显示一张卡片、一个时间线步骤或一个状态徽标。 |
| **状态键** | 划出专门区域，显示分类、来源、分析和最终汇总等带类型的输出。 |
| **流式元数据** | 将尚未完整输出的消息分配到生成它的节点。 |
| **检查点** | 查看以前的图状态，或从以前的状态恢复执行，方便调试与审计。 |
| **中断** | 暂停节点以等待人工输入、审批或更正，然后继续。 |
| **子图** | 仅在用户需要更多细节时展示嵌套的执行过程。 |

SDK 直接提供这些概念，因此无需更改后端协议，
就可以把简单的聊天面板扩展成完整的工作流调试器。

## 实现模式 {#patterns}

<Card title="图的执行过程" href="https://docs.langchain.com/oss/python/langgraph/frontend/graph-execution">

将多步图流程可视化，显示每个节点的状态和流式内容。
</Card>

<Card title="自定义流式通道" href="https://docs.langchain.com/oss/python/langgraph/frontend/custom-stream-channels">

将服务端的自定义数据流式传给前端，再使用 `useExtension` 和 `useChannel` 读取。
</Card>

## 相关模式 {#related-patterns}

[LangChain 前端模式](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)，例如 Markdown 消息、工具调用、人工介入、可恢复流和时间旅行，适用于任意 LangGraph 图。不论使用 `createAgent`、`createDeepAgent` 还是自定义 `StateGraph`，流 API 都提供相同的核心数据模型。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/frontend/overview.md)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
