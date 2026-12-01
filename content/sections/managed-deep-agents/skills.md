---
title: "Add skills to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加技能"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-skills"
descriptionZh: "给托管智能体添加可复用的专项任务指南。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加技能

> 给托管智能体添加可复用的专项任务指南。

技能把特定任务的操作流程及支持文件封装到可复用的目录中，MDA 会自动发现它们。只有当任务符合某项技能在前置元数据中的描述时，智能体才加载全部技能内容。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

将各项技能放在项目根目录的 `skills/` 中：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  skills/
    research/
      SKILL.md
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

## 添加技能 {#add-a-skill}

如果某个流程只适用于符合元数据中描述的任务，就用技能记录这个流程：

**1. 创建技能目录**

每个技能目录必须有一份 `SKILL.md`，其前置元数据中包含 `name` 和 `description`：

```markdown skills/research/SKILL.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
---
name: research
description: Gather and synthesize context before answering complex questions.
---

# Research

Use this skill when a task needs more than a direct answer.

1. Identify what information is missing.
2. Use `query_db` to look up relevant records.
3. Summarize findings before responding to the user.
```

技能编写模式和完整格式见[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)。

如需了解如何按需逐步加载技能，请参阅[智能体如何使用技能](#how-the-agent-uses-skills)。

**2. 添加支持文件（可选）**

技能目录也可以包含配套脚本、参考文件和模板。在 `SKILL.md` 里引用这些文件，让智能体知道何时使用：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
skills/
  research/
    SKILL.md
    templates/
      report.md
    scripts/
      fetch_sources.py
```

## 智能体如何使用技能 {#how-the-agent-uses-skills}

启动时，智能体会看到每项技能的 `name` 和 `description`。当任务符合某项技能的描述时，智能体读取完整的 `SKILL.md` 并遵循其中的指令。支持文件只在需要时加载。

智能体不能在运行时修改技能。

## 部署 {#deployment}

运行 `mda deploy` 时，MDA 会把 `skills/` 下所有 UTF-8 文件同步到智能体的 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)。

之后可以在 LangSmith 界面中编辑技能，并让修改对智能体生效。

如果要永久保留修改，最好以仓库中的技能文件为准。后续部署会重新同步项目中的文件，并删除部署中存在但本地不存在的技能文件。

要了解哪些内容会同步、哪些不会，以及如何从部署打开代码仓库，请参阅 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)。

## 何时使用技能 {#when-to-use-skills}

| 概念 | 作用 | 加载时机 |
| - | - | - |
| **[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)** | 始终生效的系统提示词 | 每次运行 |
| **技能** | 特定任务的操作流程 | 智能体选用时 |
| **[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)** | 智能体可以更新的知识 | 已启用持久记忆时 |

更多信息见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。如需查看带有多项技能的完整项目，请参阅[设计智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md)及[付费媒体智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md)模板。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-skills.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
