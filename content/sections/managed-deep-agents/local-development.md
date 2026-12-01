---
title: "Develop locally with LangSmith Studio"
titleZh: "使用 LangSmith Studio 进行本地开发"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development"
descriptionZh: "使用 mda dev 和 LangSmith Studio 在本地运行和测试托管智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 使用 LangSmith Studio 进行本地开发

> 使用 mda dev 和 LangSmith Studio 在本地运行和测试托管智能体。

`mda dev` 会编译 Managed Deep Agents 项目，并在本地 Agent Server 上运行。它还会打开 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md)，让你在部署前与智能体交互并检查它的行为。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 启动本地 Studio {#start-local-studio}

安装项目依赖，并将模型提供商凭据添加到 `.env`。

Python 项目还需要 [`uv`](https://docs.astral.sh/uv/)。

在项目根目录运行：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda dev
```

CLI 会输出本地服务器和 Studio 的 URL，并在浏览器中打开 Studio。在 Studio 中发送消息，即可检查模型回复、工具调用、状态和中断。

修改项目文件后，请停止 `mda dev` 再重新运行，让它编译新的项目内容。

## `mda dev` 的工作内容 {#what-mda-dev-does}

`mda dev` 执行以下操作：

1. 验证项目，并将项目编译到 `.mda/build`。
2. 将项目的 `.env` 复制到本地构建目录，并在需要时加入仅供本地使用的身份配置。
3. 创建一个本地 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md) 模拟服务，提供指令、技能和记忆。
4. 启动对应语言的 LangGraph 开发服务器。
5. 在 Studio 中打开智能体。

本地开发不会创建或更新托管部署。

## 追踪本地运行 {#trace-local-runs}

`mda dev` 将追踪记录发送到智能体的 **Local** 环境。项目名为 `{name}-local`，其中的 `name` 取自你传给 `define_deep_agent` 或 `defineDeepAgent` 的名称。

在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，直到智能体记录存在后，LangSmith 才会接收这些追踪记录。[`mda deploy`](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy) 会创建该记录，仅运行 `mda dev` 则不会。

需要使用本地追踪时，请先在界面或通过 API 用同一个标识[创建智能体](https://docs.langchain.com/langsmith/create-an-agent.md)，或运行一次 `mda deploy`。追踪记录被拒绝期间，Studio 聊天仍可使用。

## 配置本地服务器 {#configure-the-local-server}

| 选项 | 用途 |
| - | - |
| `--port PORT` | 设置本地服务器端口。 |
| `--hostname HOSTNAME` | 设置服务器监听的主机名。 |
| `--no-browser` | 启动服务器但不自动打开 Studio。 |
| `--no-reload` | 禁用 LangGraph 开发服务器的热重载。 |

完整的命令说明见 [`mda dev` CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli#develop-locally)。

## 了解本地运行行为 {#understand-local-behavior}

为方便测试，`mda dev` 使用以下本地默认配置：

* 如果智能体使用身份功能，Studio 会自动提供一个本地测试用户。
* 如果配置的沙盒不可用，智能体会改用临时本地目录。CLI 会输出该目录的路径。
* [定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md)不会执行。`mda dev` 会在启动时列出各项计划，但不配置定时任务，因此不会在本地触发定时运行。

这些默认行为不同于已部署的智能体。投入生产前，请先在开发环境的部署中测试身份和沙盒行为。

> [!NOTE]
>
> **版本差异（译注）**：本页原文称本地不会执行定时计划。[定时计划指南](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md#test-schedules-locally)与 [0.9.3 发布记录](https://github.com/langchain-ai/managed-deepagents/blob/3a960f472d6313cb9ea439d14560cda98defaa9a/CHANGELOG.md#L447)注明，从 0.9.3 开始，`mda dev` 会默认在本地创建并运行计划，传入 `--no-schedules` 才会禁用。请按安装版本判断。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-local-development.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
