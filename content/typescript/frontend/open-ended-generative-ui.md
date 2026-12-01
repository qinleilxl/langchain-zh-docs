---
title: "Open-ended generative UI"
titleZh: "开放式生成界面"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/open-ended-generative-ui"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 开放式生成界面

> 在应用中渲染由外部创建的界面，例如运行在沙箱中的 MCP Apps。

## 概览（Overview） {#overview}

Open-ended generative UI 位于[生成式界面](/oss/javascript/langchain/frontend/generative-ui-overview)最开放的一端。界面由应用之外的系统创建，例如 MCP Server；前端把它放到沙箱里渲染。组件不是你或智能体编写的，而是由第三方提供、由你的应用承载。

这种方式的表达空间最大，由智能体决定怎么使用整块显示区域。一项外部能力可以自带界面，因此你可以直接呈现并交互，无须另写前端代码。这适合一次性可视化和量身定制的回答：只要结果实用且有新意，有时不必追求每次都可预测。它也是最具实验性的方式，可预测性最低，运行可能更慢、成本更高，不受信任的 UI 也最难做到一致、可访问且安全。因此，必须把外来界面与应用的其他部分隔离。

## 何时使用（When to use） {#when-to-use-this-approach}

如果功能和界面在应用外部开发、独立迭代，例如由一组 MCP Server 发布的工具，可以考虑开放式。如果必须保证品牌、可访问性或布局，请选择由应用自己掌控组件的[声明式](/oss/javascript/langchain/frontend/declarative-generative-ui)或[受控式](/oss/javascript/langchain/frontend/controlled-generative-ui)方案。

## MCP Apps {#mcp-apps}

[Model Context Protocol（MCP，模型上下文协议）](https://modelcontextprotocol.io)允许智能体连接外部服务器，使用它们提供的工具和资源。MCP Apps 将这个思路扩展到界面：MCP Server 提供可交互的 UI，前端通常用 iframe 将它直接渲染在对话中。组件、数据和交互由服务器负责，你的应用负责界面容器及其与智能体的连接。

参阅 CopilotKit 的 [MCP Apps](https://docs.copilotkit.ai/generative-ui/mcp-apps)。

## 沙箱隔离与安全（Sandboxing and safety） {#sandboxing-and-safety}

界面由第三方提供，应当把它视为不受信任的内容。在隔离环境中渲染，例如设置了 Sandbox 的 iframe，并限制它能访问的资源，防止故障应用或恶意应用访问页面的其他部分或用户数据。开放式界面能用于生产，关键就在于用沙箱划定边界，让界面在隔离范围内发挥其表达能力。

## 延伸阅读（See also） {#see-also}

- [生成式界面概览](/oss/javascript/langchain/frontend/generative-ui-overview)
- [受控式生成界面](/oss/javascript/langchain/frontend/controlled-generative-ui)
- [声明式生成界面](/oss/javascript/langchain/frontend/declarative-generative-ui)

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/open-ended-generative-ui.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
