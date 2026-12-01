---
title: "Deploy the open-source paid media agent"
titleZh: "部署开源付费媒体智能体"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent"
descriptionZh: "将开源付费媒体智能体作为 Managed Deep Agents 项目部署到 Slack，用于分析广告活动、定时发送报告和审批变更。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 部署开源付费媒体智能体

> 将开源付费媒体智能体作为 Managed Deep Agents 项目部署到 Slack，用于分析广告活动、定时发送报告和审批变更。

[付费媒体智能体](https://github.com/langchain-ai/paid-media-agent)是基于 Managed Deep Agents 构建的开源跨渠道广告分析智能体。团队在 Slack 中提出问题，智能体根据已连接的 Google Ads、Meta Ads、LinkedIn Ads、Reddit Ads、X Ads 和 OpenAI Ads 账户作答。

它会比较各账户的支出和转化，结合数据解释表现变化，发布每周与每月报告，并拟定预算或广告活动变更。在审核者批准之前，这些变更会保持暂停。付费媒体知识库涵盖归因、平台差异和预算决策，项目中的业务背景则提供目标与转化定义。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 部署智能体 {#deploy-the-agent}

开始前，请确保你有：

* [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 账户。首次部署时使用个人访问令牌（以 `lsv2_pt_` 开头的 [API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)），或在浏览器中登录。服务密钥不能设置 Slack 应用。
* 模型提供商密钥。如果使用 [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，智能体会改用 LangSmith 密钥。
* 一个 [Pipeboard](https://pipeboard.co/integrations) 账户，用于 Google Ads、Meta Ads、LinkedIn Ads、TikTok Ads、Pinterest Ads、Snap Ads、Reddit Ads 和 Google Analytics。套餐限制见 [Pipeboard 定价](https://pipeboard.co/pricing)。X Ads 和 OpenAI Ads 使用各自独立的密钥，且保持只读。
* 在 Slack 工作区安装应用的权限，或能够批准该 Slack 应用的工作区管理员。

如果用 Claude Code、Codex 或 Cursor 等编码智能体部署，请粘贴下方提示词。它会安装智能体、检查配置，并在产生费用或部署之前征求你的同意。

> [accordion] 用编码智能体部署付费媒体智能体
>
> 用 Managed Deep Agents 将开源付费媒体智能体部署到我的 Slack 工作区。
>
> 1. 用 `curl -fsSL https://raw.githubusercontent.com/langchain-ai/paid-media-agent/main/install.sh | bash` 安装，然后在创建出的 `paid-media-agent` 文件夹中工作。
> 2. 阅读 `AGENTS.md`，并遵循 `paid-media-onboarding` 技能。
> 3. 运行 `uv run paid-media-agent demo --with-proposal` 检查安装。
> 4. 告诉我需要哪些密钥。我会用终端里的 `uv run paid-media-agent config set <KEY>`，或在设置控制台（`uv run paid-media-agent setup`）里自行输入。不要让我把密钥粘贴到聊天中。
> 5. 帮我连接广告账户并填写业务背景。
> 6. 运行 `uv run paid-media-agent mda check`，直到没有阻塞问题。然后让我在自己的终端执行首次部署 `uv run paid-media-agent mda deploy --yes`，因为这一步会设置 Slack 应用。
> 7. 上线后，引导我在 Slack 联系该应用，并提出第一个问题。

如需自行部署：

<Steps>
<Step title="安装项目">
安装程序会在需要时安装 uv，然后克隆并配置代码仓库。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
curl -fsSL https://raw.githubusercontent.com/langchain-ai/paid-media-agent/main/install.sh | bash
cd paid-media-agent
uv run paid-media-agent demo --with-proposal
```

演示会分析模拟账户并模拟预算变更，无需使用密钥。

</Step>
<Step title="添加密钥">
在 Pipeboard 连接你的广告平台，然后在 **Settings（设置）> API Tokens（API 令牌）** 下创建令牌，再保存各项密钥：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run paid-media-agent config set LANGSMITH_API_KEY ANTHROPIC_API_KEY PIPEBOARD_API_TOKEN
```

命令会逐个提示输入密钥，不会显示密钥内容。设置控制台 `uv run paid-media-agent setup` 可在浏览器中完成同一流程。如果使用 [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，跳过提供商密钥，改为运行 `uv run paid-media-agent config set PAID_MEDIA_MODEL=langsmith:anthropic/claude-opus-5-5`。如果打算用浏览器登录，而不是用 LangSmith 密钥，请省略 `LANGSMITH_API_KEY`。

</Step>
<Step title="连接广告账户">
```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run paid-media-agent accounts discover --add
```

命令会找到 Pipeboard 令牌能访问的所有广告账户，并分别分配别名。X Ads 和 OpenAI Ads 使用各自的密钥，且保持只读。配置保存在 `.env`，账户映射保存在 `config/accounts.toml`，两个文件都会被 Git 忽略。

</Step>
<Step title="加入业务背景">
智能体从 `workspace/skills/company-context/` 读取目标、转化定义和广告活动简报。可以从[模板](https://github.com/langchain-ai/paid-media-agent/blob/main/docs/customization.md#business-context)入手，也可以让编码智能体遵循 `.agents/skills/paid-media-org-onboarding/SKILL.md`。在第一次正式分析前加好这些背景。

</Step>
<Step title="部署">
```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run paid-media-agent mda deploy --yes
```

此命令先检查项目：缺少密钥时会停止；如果智能体将使用演示数据作答，会发出警告。然后部署一份去除本地工作文件的项目副本。它还会运行 `sandbox/setup.sh` 安装 Python 工具和 PDF 库，并构建快照。这个沙盒较小，无需单独发布。

首次部署请在自己的终端运行，因为它会设置 Slack 应用。请选择 LangSmith 管理的应用。如果命令输出链接，打开链接并为工作区批准应用。部署会等待 Slack 报告批准完成，可能需要工作区管理员操作。

</Step>
<Step title="提出第一个问题">
在 Slack 的 **Apps（应用）** 中找到该应用并给它发送消息，或者邀请它加入频道后提及它。可以问「上个月我们在欧洲和美国各花了多少钱？」智能体会读取已连接的账户，用代码计算指标，并在线程中回答，同时指出会影响结论的限制。

![Slack 线程：用户询问美国和欧洲的 8 月支出，智能体汇报总额和各平台明细，并指出某平台没有国家级数据、一些国家不属于两组，以及按投放地域分组等限制。](https://mintcdn.com/langchain-5e9cc07a/iUeSEP3j6ExFou6p/langsmith/images/paid-media-agent-slack-thread.png?fit=max\&auto=format\&n=iUeSEP3j6ExFou6p\&q=85\&s=7ca6de1fc65a35c7fa9582a29e601d14)

Slack 线程示例：对比支出，并说明影响解读的限制。

</Step>
</Steps>

## 自定义付费媒体智能体 {#customize-the-paid-media-agent}

大多数改动都可以直接编辑仓库中的文件。常见改动包括：

* **业务背景**：目标、转化定义和广告活动简报位于 `workspace/skills/company-context/`。
* **报告**：每周、每月报告在 `schedules/` 中配置，分别在星期一和每月第一天的 UTC 13:00 运行。在计划中设置 `deliver_to`，就能把结果发布到 Slack 频道。
* **报告设计**：配色、字体与布局位于 `workspace/skills/report-design/DESIGN.md`。让编码智能体遵循 `.agents/skills/paid-media-design/SKILL.md`，保持渲染器与设计同步。
* **Slack 应用**：在 `channels/slack.py` 中设置应用名称、说明和触发条件。
* **记忆**：默认关闭。如果每位调用者都可以共享智能体习得的知识，可添加 `memory.py` 来启用[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)。
* **实际变更**：写入广告账户需要基于 `config/write-policy.example.toml` 的写入策略、[发布检查](https://github.com/langchain-ai/paid-media-agent/blob/main/docs/operations/live-write-runbook.md)和获授权的审核者。待处理提案存于部署进程，默认无服务器部署可能在批准前缩容而丢失提案。因此，请先用 `--agent-server-type dedicated` 部署，再启用实际变更。

以下 [`mda` 命令](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli)可用来测试并发布更改：

| 命令 | 功能 |
| - | - |
| `uv run mda dev` | 在本地运行智能体，并在 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md) 中打开 |
| `uv run paid-media-agent mda deploy --yes --name paid-media-agent-test` | 部署一份单独副本来测试更改，不影响团队现用部署 |
| `uv run paid-media-agent mda deploy --yes` | 先检查项目，再将更改发布到团队使用的部署 |
| `uv run mda logs` | 持续查看已部署智能体的日志 |
| `uv run mda build` | 将待发布内容编译到 `.mda/build/`，但不部署 |

更多信息见代码仓库的[部署指南](https://github.com/langchain-ai/paid-media-agent/blob/main/docs/deploy-mda.md)、[自定义](https://github.com/langchain-ai/paid-media-agent/blob/main/docs/customization.md)和[运维](https://github.com/langchain-ai/paid-media-agent/blob/main/OPERATIONS.md)。

## 了解项目结构 {#explore-the-project}

每项托管能力都对应仓库根目录的一个文件或目录：

| 路径 | 在本智能体中的作用 | 了解更多 |
| - | - | - |
| `agent.py` | 通过 `define_deep_agent` 从一组共享的模型、工具、中间件与审批策略构建智能体 | [智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md) |
| `instructions.md` | 始终生效的提示词 | [指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md) |
| `skills/` | 分析、报告、报告设计与变更提案所需的技能，以及付费媒体知识库。在 `workspace/skills/` 中编辑 | [技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md) |
| `sandbox/` | 由 `mda deploy` 构建，包含 Python 3.13、ripgrep、jq 与 PDF 库 | [沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md) |
| `channels/slack.py` | 处理提及、私信、线程和审批按钮的托管 Slack 应用 | [Slack 渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md) |
| `schedules/` | 每周与每月报告，以及每日例行清理 | [定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md) |
| `identity.py` | 使用 LangSmith API 密钥验证调用者身份 | [身份验证](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md) |
| `src/paid_media_agent/` | 由智能体入口导入的应用代码，包括广告平台工具、指标计算和报告渲染 | [工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md) |

## 架构 {#architecture}

Managed Deep Agents 提供 Slack 应用、身份验证、定时计划，并为每个线程提供沙盒。仓库另外提供广告平台工具、分析技能和审批策略。

![Slack 问题或定时报告请求传给 Managed Deep Agents 的主智能体。它读取技能和知识库，调用密钥留在宿主机的广告工具，在每线程沙盒中工作，再回到原 Slack 线程答复，并等待审批变更。平台还提供身份、持久化运行、追踪和 mda deploy。](https://mintcdn.com/langchain-5e9cc07a/iUeSEP3j6ExFou6p/langsmith/images/paid-media-agent-architecture-light.png?fit=max\&auto=format\&n=iUeSEP3j6ExFou6p\&q=85\&s=8dde78cdd8ba52ede4592e8737518ec0)

请求来自 Slack 或定时计划，经智能体处理，答复回到原线程。

模型决定要调查什么。代码计算指标，并用源数据核对报告数字。大型工具结果保存在文件中，模型读取包含来源、日期范围和数据质量提示的摘要。

广告活动变更先生成提案，包含变更前后的值、原因、以及验证和撤销办法。运行会暂停，由审批人名单中的审核者在 Slack 批准或拒绝该条提案。编辑会产生一条新提案，需要重新审批。

![新建 Google 搜索广告活动的 Slack 审批卡片。内容包括活动类型、出价策略、每天 30 美元的预算、市场及网络设置，并说明活动初始为暂停状态。底部提供全部批准、编辑详情和拒绝按钮。](https://mintcdn.com/langchain-5e9cc07a/iUeSEP3j6ExFou6p/langsmith/images/paid-media-agent-approval-card.png?fit=max\&auto=format\&n=iUeSEP3j6ExFou6p\&q=85\&s=32d06c5e2f2e75bdffc0844e6608122b)

Slack 中用于审批广告活动变更提案的卡片。

审批通过后，宿主机先检查所有条件，再修改账户一次，最后读回对象并记录操作凭证。实际变更默认关闭。启用方法见[实际写入操作指南](https://github.com/langchain-ai/paid-media-agent/blob/main/docs/operations/live-write-runbook.md)。

![从左至右五步：提出变更前后值、原因、验证和撤销方法；由名单上的审核者在 Slack 审批原提案；检查停用开关、写入开关、工具是否已发布，以及签名审批，不满足任一项就拒绝且不做更改；用已批准的数据执行一次，不自动重试；读回对象并记录已验证、失败或状态未知。审批时编辑则回到新提案。](https://mintcdn.com/langchain-5e9cc07a/iUeSEP3j6ExFou6p/langsmith/images/paid-media-agent-approval-flow-light.png?fit=max\&auto=format\&n=iUeSEP3j6ExFou6p\&q=85\&s=d645d87066e0670192d3c376488596cf)

运维人员启用写入后，实际变更的审批流程。

## 另请参阅 {#see-also}

* [付费媒体智能体代码仓库](https://github.com/langchain-ai/paid-media-agent)
* [设计智能体模板](https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md)
* [Managed Deep Agents 项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)
* [部署 Managed Deep Agents 项目](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-paid-media-agent.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
