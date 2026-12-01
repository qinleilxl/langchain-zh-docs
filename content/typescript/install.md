---
title: "Install LangChain"
titleZh: "安装 LangChain"
source: https://docs.langchain.com/oss/javascript/langchain/install
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 安装 LangChain

> 安装 LangChain，并根据所用模型和集成安装相应的独立供应商包。

安装 LangChain 包：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install langchain @langchain/core
# Requires Node.js 22+
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add langchain @langchain/core
# Requires Node.js 22+
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add langchain @langchain/core
# Requires Node.js 22+
```

```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add langchain @langchain/core
# Requires Bun v1.0.0+
```

LangChain 支持数百种大语言模型（LLM）和数千种其他集成。这些集成分布在独立的供应商包中。

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Installing the OpenAI integration
npm install @langchain/openai
# Installing the Anthropic integration
npm install @langchain/anthropic
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Installing the OpenAI integration
pnpm install @langchain/openai
# Installing the Anthropic integration
pnpm install @langchain/anthropic
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Installing the OpenAI integration
yarn add @langchain/openai
# Installing the Anthropic integration
yarn add @langchain/anthropic
```

```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Installing the OpenAI integration
bun add @langchain/openai
# Installing the Anthropic integration
bun add @langchain/anthropic
```

> [!TIP]
>
> 可在[集成目录](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)查看所有可用集成。

安装完成后，可以跟随[快速入门指南](https://docs.langchain.com/oss/javascript/langchain/quickstart.md)开始实践。

> [!TIP]
>
> 配置 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-install) 追踪，调试你的第一个 LangChain 应用。请参阅[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)。也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获取答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/install.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
