---
title: "Deploy the open-source design agent"
titleZh: "部署开源设计智能体"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent"
descriptionZh: "将开源设计智能体 Content Studio 作为 Managed Deep Agents 项目部署到 Slack。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 部署开源设计智能体

> 将开源设计智能体 Content Studio 作为 Managed Deep Agents 项目部署到 Slack。

[Content Studio](https://github.com/langchain-ai/design-agent) 是基于 Managed Deep Agents 构建的开源设计智能体。团队在 Slack 中提出需求，智能体会在同一个线程中返回完成的文件。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 部署智能体 {#deploy-the-agent}

开始之前，请确认你有：

* [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 账户，以及拥有部署权限的 [API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。
* 模型提供商密钥。如果使用 [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，智能体会改用 LangSmith 密钥。
* 在你的 Slack 工作区安装应用的权限，或可以批准该 Slack 应用的工作区管理员。

如果用 Claude Code、Codex 或 Cursor 等编码智能体部署，请粘贴下方提示词。它会安装智能体、检查配置，并在产生费用或部署之前征求你的同意。

> [accordion] 用编码智能体部署设计智能体
>
> 用 Managed Deep Agents 将开源设计智能体部署到我的 Slack 工作区。
>
> 1. 用 `curl -fsSL https://raw.githubusercontent.com/langchain-ai/design-agent/main/install.sh | bash` 安装，然后在创建出的 `design-agent` 文件夹中工作。
> 2. 阅读 `AGENTS.md`，并遵循 `design-agent-deploy` 技能。
> 3. 告诉我需要哪些密钥。我会在自己的终端用 `uv run design-agent config set <KEY>` 输入，千万不要让我把密钥粘贴到聊天里。
> 4. 运行 `uv run design-agent doctor`，修复它指出的问题。输出中的 `mda-deploy` 一行会列出部署尚缺的条件。
> 5. 执行会产生费用的 `uv run design-agent sandbox publish` 前先询问我。然后让我在自己的终端完成首次部署 `uv run mda deploy`，因为这一步会设置 Slack 应用。
> 6. 上线后，引导我在 Slack 联系智能体并提出第一条需求。

如需自行部署：

<Steps>
<Step title="安装项目">
安装程序会在需要时安装 uv，然后克隆并配置代码仓库。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
curl -fsSL https://raw.githubusercontent.com/langchain-ai/design-agent/main/install.sh | bash
cd design-agent
```

</Step>
<Step title="添加密钥">
```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run design-agent config set LANGSMITH_API_KEY ANTHROPIC_API_KEY
```

命令会逐个提示输入密钥，不会显示密钥内容。如果使用 [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，请跳过提供商密钥，改为运行 `uv run design-agent config set DESIGN_AGENT_MODEL=langsmith:anthropic/claude-opus-5-5`。

`mda deploy` 会将 `.env` 中的各个密钥作为部署密钥转发，但 `LANGSMITH_API_KEY` 除外，它只用于为部署进行身份验证。

</Step>
<Step title="发布沙盒">
```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run design-agent sandbox publish
```

通常 `mda deploy` 会自行把 `sandbox/setup.sh` 构建为快照。其 Docker 基础镜像的文件系统为 1 GiB，而设计智能体的环境包含 Chrome、FFmpeg 和 HyperFrames，约占 1.3 GiB。此命令会改在你的[工作区](https://docs.langchain.com/langsmith/administration-overview.md#workspaces)构建更大的快照，并让 `sandbox/__init__.py` 指向它。

这一步需要 10 到 15 分钟，每个工作区运行一次即可。只有 `sandbox/setup.sh` 改动后，才需重新发布。

</Step>
<Step title="部署">
```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

首次部署会设置智能体的 Slack 应用。如果命令输出 Slack 链接，打开链接，为工作区批准该应用，然后按 Enter 键。可能需要工作区管理员先批准应用。

</Step>
<Step title="发送第一条需求">
首次部署后，智能体会给你发送私信。你可以在那里回复，也可以将它邀请到某个频道，然后提及它并提出需求，例如设计一张产品发布图。在同一线程中可以看到进度更新和完成后的文件。

![Slack 线程示例。用户请 Content Studio 为 Managed Deep Agents 设计发布图。智能体标记步骤完成，附上横版、方版、浅色、深色的四种设计稿，并解释设计思路。](https://mintcdn.com/langchain-5e9cc07a/iUeSEP3j6ExFou6p/langsmith/images/design-agent-slack-thread.png?fit=max\&auto=format\&n=iUeSEP3j6ExFou6p\&q=85\&s=871ad43952fcb1cbadfd9c960ca4c516)

Slack 线程示例：先显示进度，再提供完成的文件。

</Step>
</Steps>

## 自定义设计智能体 {#customize-the-design-agent}

大多数改动都可以直接编辑仓库中的文件。常见改动包括：

* **品牌资料包**：颜色、字体、标识与文案风格位于 `workspace/brand/`。可以请编码智能体依据你的网站和品牌指南创建资料包。
* **技能**：每个工作流都对应 `skills/` 下的一个目录。可以为团队的常见需求添加一项技能，例如设计每周简报的头图。
* **指令**：`instructions.md` 是始终生效的提示词。请保持简短，把具体工作流程写到技能中。
* **MCP 服务器**：将 `config/mcp.example.toml` 复制为 `config/mcp.toml`，然后启用 Notion 或 GitHub 等服务器。每个人通过[工作区连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)以自己的身份登录。
* **模型**：通过 `uv run design-agent config set` 设置 `DESIGN_AGENT_MODEL`。任何支持工具调用和视觉输入的聊天模型都可以使用。

以下 [`mda` 命令](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli)可用来测试并发布更改：

| 命令 | 功能 |
| - | - |
| `uv run mda dev` | 本地运行智能体，并在 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md) 中打开 |
| `uv run mda deploy --name design-agent-test` | 部署一份单独副本来测试更改，不影响团队现用部署 |
| `uv run mda deploy` | 将更改发布到团队使用的部署 |
| `uv run mda logs` | 持续查看已部署智能体的日志 |
| `uv run mda build` | 将待发布内容编译到 `.mda/build/`，但不部署 |

更多信息见代码仓库中的[自定义](https://github.com/langchain-ai/design-agent/blob/main/docs/customization.md)。

## 了解项目结构 {#explore-the-project}

每项托管能力都对应仓库根目录的一个文件或目录：

| 路径 | 在本智能体中的作用 | 了解更多 |
| - | - | - |
| `agent.py` | 通过 `define_deep_agent` 从一组共享的模型、工具、中间件与子智能体配置构建智能体 | [智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md) |
| `instructions.md` | 简短且始终生效的提示词，具体流程放在技能中 | [指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md) |
| `skills/` | 35 项技能和一套设计知识库，同步到 Context Hub，完成任务需要时才加载 | [技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md) |
| `sandbox/` | 定义各线程克隆的 Linux 环境，固定所用版本，包含 Chrome、FFmpeg、HyperFrames、D2 和你的字体 | [沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md) |
| `channels/slack.py` | 处理提及、私信、线程回复、文件和审批卡片的托管 Slack 应用 | [Slack 渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md) |
| `memory.py` | 所有人共享的团队记忆，以及各自的个人记忆 | [记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md) |
| `tools/mcp.py` | 从 `config/mcp.toml` 配置 MCP 服务器，每人以自己的身份登录 | [MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md) |
| `schedules/housekeeping.py` | 每 15 分钟清理因重启中断的工作，无需模型调用 | [定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md) |
| `identity.py` | 使用 LangSmith API 密钥验证 API 调用者身份 | [身份验证](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md) |
| `src/design_agent/` | 由智能体入口导入的应用代码，例如宿主工具和中间件 | [工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md) |

## 架构 {#architecture}

Managed Deep Agents 提供 Slack 应用、身份验证、定时计划，并为每个线程提供沙盒。这个代码仓库另外提供设计工作流、品牌资料包和渲染工具。

![Slack 线程消息传入 Managed Deep Agents 的主智能体。它读取技能和知识库，保留团队及个人记忆，使用托管工具和 MCP 服务器，并在各线程的沙盒中与异步子智能体协作，最后把视频发回同一线程。](https://mintcdn.com/langchain-5e9cc07a/iUeSEP3j6ExFou6p/langsmith/images/design-agent-architecture-light.png?fit=max\&auto=format\&n=iUeSEP3j6ExFou6p\&q=85\&s=bb8dc7cf8ad2027a6f82c379c725550b)

请求从 Slack 发出，经过智能体和沙盒处理，再回到同一个线程。

视频生成等长任务在后台运行。主智能体把部分任务交给使用同一沙盒的[子智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-subagents.md)，自己继续对话。后台任务完成或停滞时，由一次性[定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md)唤醒主智能体。

`workspace/brand/` 中的品牌资料包是颜色、字体、标识和文案风格的依据。智能体发布前会对照该资料包检查每个渲染结果。

## 另请参阅 {#see-also}

* [设计智能体代码仓库](https://github.com/langchain-ai/design-agent)
* [在本地运行无需 API 密钥的演示](https://github.com/langchain-ai/design-agent#try-it-locally)
* [付费媒体智能体模板](https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md)
* [仓库中关于使用 Managed Deep Agents 部署的说明](https://github.com/langchain-ai/design-agent/blob/main/docs/deploy-mda.md)
* [Managed Deep Agents 项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)
* [部署 Managed Deep Agents 项目](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-design-agent.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
