---
title: "Controlled generative UI"
titleZh: "受控式生成界面"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/controlled-generative-ui"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 受控式生成界面

> 用你编写的组件呈现智能体输出：将组件作为工具，渲染工具调用、状态或推理。

## 概览（Overview） {#overview}

在[生成式界面的三种方式](/oss/javascript/langchain/frontend/generative-ui-overview)中，Controlled generative UI 最强调由开发者控制。你编写组件，智能体选择要渲染的组件并提供数据。智能体不生成标记代码，只能从你已构建并测试的固定界面中选择。

这种方式最可预测。所有组件都随你的代码发布，因此你可以严格控制品牌、布局、可访问性与行为，并且只让智能体展示已通过审核的内容。代价是新增能力都需要预先编写对应组件。组件库就是智能体的边界。

## 何时使用（When to use） {#when-to-use-this-approach}

对于访问量大、品牌要求高，而且预先知道有哪些输出的场景，优先使用受控式：例如表单、确认流程，以及严格要求品牌一致性或可访问性的界面。在这些场景中，正确比新奇重要。对于众多低频交互，如果希望智能体组合出未预先设计过的布局，可使用[声明式生成界面](/oss/javascript/langchain/frontend/declarative-generative-ui)。

受控式涵盖下面四种技术，从让智能体选择整个界面，到让前端响应智能体内部状态的变化。

## 将组件作为工具（Components as tools） {#components-as-tools}

像公布工具一样向智能体提供 UI 组件。每个组件有名称、说明和带类型的属性。智能体在响应中选出组件并提供数据，前端再映射到实际实现。智能体只需选出当前适用的预审界面，外观和交互始终由你的代码决定。

参阅 CopilotKit 的 [Components as tools](https://docs.copilotkit.ai/generative-ui/tool-based)。

## 渲染工具调用（Tool-call rendering） {#tool-call-rendering}

智能体调用工具时，会从等待进入完成或失败。可以为各状态提供合适的界面：例如查询时展示加载卡片，返回后展示结果卡片，失败时展示错误状态。相比直接给用户看原始 JSON，这能让用户明白智能体正在做什么。

参阅[工具调用](/oss/javascript/langchain/frontend/tool-calling)。

## 渲染状态（State rendering） {#state-rendering}

除了消息列表，智能体还可以公开持久化的带类型状态，例如待办、流程输出、引用、沙箱中的文件、指标和业务对象。把组件绑定到这些状态后，界面就会实时反映智能体的工作进度，而不只是聊天记录。状态一更新，界面随之更新。

参阅前端概览中的[带类型的智能体状态](/oss/javascript/langchain/frontend/overview)。如果要把单条带类型的响应映射为自定义界面，参阅[结构化输出](/oss/javascript/langchain/frontend/structured-output)。

## 展示推理（Reasoning） {#reasoning}

启用扩展思考的模型会单独返回推理内容，而不是把它混在最终答案里。展示这部分内容有助于用户理解智能体如何得出结论，也便于调试和审计。你可以控制何时、如何展示，例如把它放进与正式答案分开的折叠区。

参阅[推理 Token](/oss/javascript/langchain/frontend/reasoning-tokens)。

## 延伸阅读（See also） {#see-also}

- [生成式界面概览](/oss/javascript/langchain/frontend/generative-ui-overview)
- [声明式生成界面](/oss/javascript/langchain/frontend/declarative-generative-ui)
- [开放式生成界面](/oss/javascript/langchain/frontend/open-ended-generative-ui)

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/controlled-generative-ui.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
