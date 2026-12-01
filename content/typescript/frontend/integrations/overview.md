---
title: "Overview"
titleZh: "前端集成概览"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/overview"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 前端集成概览

> 将 `useStream` 接入任意 React 界面组件库或生成式界面（Generative UI）框架。

[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 不依赖特定的界面。它会返回带有消息、工具调用、加载标记、状态值与线程元数据的响应式状态，可以连接到任意展示层。本节介绍几个与 LangChain 前端集成的库，展示用不同思路构建 AI 对话和生成式界面的方法。

## 集成列表 {#integrations}

<CardGroup cols={2}>
<Card title="CopilotKit" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/copilotkit.md" arrow rich>
完整的 AI 对话运行时，支持结构化的生成式界面。给 LangGraph 部署添加自定义 CopilotKit 端点，即可在 React 中渲染动态组件树。
</Card>
<Card title="AI Elements" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/ai-elements.md" arrow rich>
基于 shadcn/ui 的可组合 AI 对话组件。直接将 `Conversation`、`Message`、`Tool` 和 `Reasoning` 接入 `stream.messages`。
</Card>
<Card title="assistant-ui" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/assistant-ui.md" arrow rich>
提供完整运行时的无界面（Headless）React 框架。借助适配器 `useExternalStoreRuntime` 将 `useStream` 连接到 `AssistantRuntimeProvider`。
</Card>
<Card title="OpenUI" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/openui.md" arrow rich>
生成式界面库。让智能体用声明式的组件领域特定语言（DSL）生成完整、可交互的仪表盘，适合数据丰富的报表界面。
</Card>
</CardGroup>

## 如何选择？ {#choosing-a-library}

各个库的集成方式有所不同。可以根据你要构建的界面来选择：

| | CopilotKit | AI Elements | assistant-ui | OpenUI |
| - | - | - | - | - |
| **适用场景** | 完整的对话运行时与结构化生成式界面 | 支持多种消息类型的对话 | 快速搭建功能完整的对话 | 生成仪表盘和报表 |
| **界面形态** | CopilotKit 对话外壳与自定义消息渲染器 | 可组合的 shadcn/ui 组件 | 无界面插槽与默认主题 | 预置组件库与声明式 DSL |
| **定制方式** | 自定义后端端点、智能体上下文及渲染器 | 直接编辑组件源码 | 覆盖组件插槽 | 用 CSS 自定义属性定义主题 |
| **流式体验** | 由运行时管理对话流，传递结构化的助手响应 | 按组件逐步渲染 | 内置线程管理 | 提前声明（Hoisting）：先展示界面框架，再填充数据 |
| **工具调用** | 通过 CopilotKit 运行时和自定义渲染器呈现 | `Tool` / `ToolHeader` / `ToolOutput` | 通过消息插槽自定义 | 直接显示在生成的界面中 |
| **智能体输出** | 结构化助手响应，可附 Markdown | 任意 `stream.messages` | 任意 `stream.messages` | openui-lang 文本 |

四个库均可与 LangChain 智能体配合使用，后三个还能直接连接 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)。如果需要更完整的运行时，以及一个与 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview.md) 部署配套的专用端点，可以优先考虑 CopilotKit。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/integrations/overview.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
