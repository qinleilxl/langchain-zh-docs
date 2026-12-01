---
title: "Add instructions to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加指令"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions"
descriptionZh: "在 instructions.md 中定义托管智能体的系统提示词。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加指令

> 在 instructions.md 中定义托管智能体的系统提示词。

指令定义始终生效的智能体行为，是智能体系统提示词的核心。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

将智能体的指令写进项目根目录中的 `instructions.md`：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  instructions.md
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

## 添加指令 {#add-instructions}

创建或修改 `instructions.md`，规定智能体的角色、行为和限制，并说明如何使用各项工具：

```markdown instructions.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Assistant

You are a helpful assistant.
```

每次运行时，MDA 都会把指令插入智能体的系统提示词。
智能体不能在运行时修改这些指令。

## 部署 {#deployment}

运行 `mda deploy` 时，MDA 会将 `instructions.md` 同步到智能体的 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)。

之后可以在 LangSmith 界面中编辑指令，让修改对智能体生效。

如果要永久保留修改，最好以仓库中的 `instructions.md` 为准，因为后续部署还会同步项目里的这份文件。

要了解哪些内容会同步、哪些不会，以及如何从部署打开代码仓库，请参阅 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)。

## 何时使用指令 {#when-to-use-instructions}

| 概念 | 作用 | 加载时机 |
| - | - | - |
| **指令** | 始终生效的系统提示词 | 每次运行 |
| **[技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md)** | 特定任务的操作流程 | 智能体选用时 |
| **[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)** | 智能体可以更新的知识 | 已启用持久记忆时 |

如需更多信息，请参阅[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-instructions.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
