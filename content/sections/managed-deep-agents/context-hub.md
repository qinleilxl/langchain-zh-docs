---
title: "Manage Context Hub for Managed Deep Agents"
titleZh: "为 Managed Deep Agents 管理 Context Hub"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub"
descriptionZh: "了解 Managed Deep Agents 如何将指令、技能与持久记忆保存在 LangSmith Context Hub 中。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 管理 Context Hub

> 了解 Managed Deep Agents 如何将指令、技能与持久记忆保存在 LangSmith Context Hub 中。

Managed Deep Agents 会将归部署管理的指令与技能，以及可选的持久记忆，存放在 [LangSmith Context Hub](https://docs.langchain.com/langsmith/use-the-context-hub.md) 中。这样无需重新构建应用代码就能调整智能体行为，而指令和技能的长期改动仍以项目中的内容为准。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## Context Hub 存放哪些内容 {#what-lives-in-context-hub}

| 内容 | 项目来源 | 执行 `mda deploy` 时是否同步 | 智能体能否写入 |
| - | - | - | - |
| 系统提示词 | [`instructions.md`](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions) | 是 | 否 |
| 技能 | [`skills/`](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills) | 是 | 否 |
| 持久记忆 | 可选的 [`memory`](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory) 声明 | 启用记忆树，不覆盖现有记忆 | 可以，写在 `/memories/agent/` 下 |

工具、中间件、MCP 连接器、消息渠道、定时计划、沙盒和智能体定义会随编译后的部署一起提供，不同步到 Context Hub。

关于各个托管运行时字段由谁管理，见[智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md)。

## 应以哪一份为准 {#source-of-truth}

项目和 Context Hub 中都保存了 `instructions.md` 和 `skills/` 的副本。以哪一份为准，取决于你在哪里保留长期改动，以及部署时如何处理冲突。

* **项目文件**：长期改动以项目中的 `instructions.md` 和 `skills/` 为准。每次运行 `mda deploy`，都会把这两项同步到智能体的 Context Hub 仓库。
* **Context Hub 编辑**：如果想快速修改文件且不重新部署代码，请在 Context Hub 中编辑。修改会一直生效，直到被后续部署覆盖；遇到冲突时也可选择保留 Context Hub 中的版本。
* **持久记忆**：`/memories/agent/` 下的记忆由智能体管理。部署会启用此目录树，但不会覆盖已存储的内容。

## 部署如何同步上下文 {#how-deploy-syncs-context}

`mda deploy` 会在部署过程中同步归部署管理的上下文：

* **指令和技能**：每次部署都会从项目文件更新智能体的 Context Hub 仓库。后续部署仍会同步项目版本。对于技能，如果某个已部署的技能文件在本地不存在，部署也会移除它。
* **持久记忆**：启用记忆后，部署会在 `/memories/agent/` 挂载一棵 Context Hub 目录树。部署不会覆盖其中已经保存的内容。
* **冲突**：自上次运行 `mda deploy` 后，如果 Context Hub 中的 `instructions.md` 或 `skills/` 有改动，CLI 会在同步前暂停并询问，是否要用项目副本覆盖 Context Hub 副本。默认保留 Context Hub 版本，并跳过该部分的同步。在非交互 Shell 中不会弹出询问，部署会报错退出。此时必须加 `--context-strategy overwrite` 或 `--context-strategy keep-hub` 重新执行。仅再次运行 `mda deploy` 仍会报告同一冲突。
* **并发编辑**：如果在同步期间仓库发生变化，部署会因提交冲突失败。请重新运行 `mda deploy`。

交互式冲突提示：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
◇  Checked Context Hub context
│
▲  Context Hub instructions.md changed since the last MDA sync.
│
◆  Overwrite Hub-edited instructions.md with the local version?
│  ○ Yes / ● No
└
```

非交互式冲突提示（CI 或重定向输出时）：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
└  Context Hub instructions.md and skills/ changed since the last MDA sync. Re-run with --context-strategy overwrite or --context-strategy keep-hub.
```

| 策略 | 效果 |
| - | - |
| `overwrite` | 用项目副本替换已在 Hub 中编辑的 `instructions.md` 或 `skills/`，然后继续部署。 |
| `keep-hub` | 保留 Context Hub 版本，跳过同步该部分，然后继续部署。 |

完整部署步骤及选项见 [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md#deploy-projects)。关于密钥传递和部署选项，见[部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。

## 在 LangSmith 中编辑上下文 {#edit-context-in-langsmith}

部署成功后：

1. 在 LangSmith 中打开部署。
2. 点击 Details（详情）侧栏中的链接，进入保存该部署指令、技能和记忆的 Context Hub 仓库。不再生效的上下文对应的仓库会标记为已归档。
3. 如果只需快速改动，且不想重新部署代码，请在 Context Hub 中编辑文件。

要永久保留改动，请修改项目中的文件并重新部署。部署时如何处理 Hub 中的改动，见[应以哪一份为准](#source-of-truth)。

如需浏览提交、将内容提升到其他环境，或了解 Managed Deep Agents 之外的 Context Hub 概念，见[使用 Context Hub](https://docs.langchain.com/langsmith/use-the-context-hub.md)和[上下文工程概念](https://docs.langchain.com/langsmith/context-engineering-concepts.md)。

## 本地开发 {#local-development}

`mda dev` 会建立本地的 Context Hub 模拟服务，提供指令、技能与记忆。本地 Studio 会话不会为部署创建或更新托管的 Context Hub 仓库。

更多信息见[使用 LangSmith Studio 进行本地开发](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development.md)。

## 确定上下文的存放位置 {#choose-where-context-belongs}

| 目标 | 方式 |
| - | - |
| 始终生效的系统提示词 | [指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md) |
| 特定任务的操作流程 | [技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md) |
| 智能体学到并跨线程保留的知识 | [记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md) |
| 应用逻辑和外部调用 | [工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)、[MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)或[中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md) |

## 另请参阅 {#see-also}

* [项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)
* [部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)
* [使用 Context Hub](https://docs.langchain.com/langsmith/use-the-context-hub.md)
* [使用 SDK 管理上下文](https://docs.langchain.com/langsmith/manage-contexts-sdk.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-context-hub.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
