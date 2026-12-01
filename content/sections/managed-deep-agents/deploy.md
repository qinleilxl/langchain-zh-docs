---
title: "Deploy a Managed Deep Agent"
titleZh: "部署托管版 Deep Agents 智能体"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy"
descriptionZh: "使用 mda CLI 测试并部署托管智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 部署托管版 Deep Agents 智能体

> 使用 mda CLI 测试并部署托管智能体。

部署托管智能体会将用代码编写的项目编译成托管 LangGraph 应用，把归部署管理的上下文同步到 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)，上传已编译源码，并触发 LangSmith 托管部署的构建。构建结果是一个 [Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 部署，提供 Agent Server API 和 [MCP 端点](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md)。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

本页介绍密钥传递与部署选项。部署前测试智能体，见[使用 LangSmith Studio 本地开发](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development.md)。命令选项、完整部署步骤和故障排查，见 [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md)。如需部署现成的开源项目，请参阅[设计智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md)和[付费媒体智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md)模板。

## 前置条件 {#prerequisites}

如果通过 CLI 部署，请先确认具备以下条件：

部署前，请确保你具备：

* 一个 LangSmith Cloud 工作区，或 [BYOC 数据平面](https://docs.langchain.com/langsmith/byoc-onboarding-aws.md)中的一个工作区。

* 该工作区的 [LangSmith API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)，并已在 `.env` 或 Shell 环境中设置。在交互式终端，`mda deploy` 也可以提示你提供密钥或通过浏览器登录。

* 通过 `managed-deepagents` 安装的 `mda` CLI。

* 如果是生成的 Python 项目，已使用 `uv sync` 安装项目依赖。

* 模型提供商凭据，例如 `OPENAI_API_KEY`，并已在 `.env`、Shell 环境或 LangSmith 工作区密钥中设置。

## 选择 SaaS 区域 {#select-a-saas-region}

`LANGSMITH_ENDPOINT` 决定 CLI 部署到哪个 LangSmith 区域。CLI 默认选择 GCP 美国区。

在首次部署前，在项目的 `.env` 或 Shell 环境中设置 `LANGSMITH_ENDPOINT`：

| 区域 | 端点 | 部署支持 |
| - | - | - |
| GCP 美国（`smith.langchain.com`） | `https://api.smith.langchain.com` | 支持 |
| GCP 欧洲（`eu.smith.langchain.com`） | `https://eu.api.smith.langchain.com` | 支持 |
| GCP 亚太（`apac.smith.langchain.com`） | `https://apac.api.smith.langchain.com` | 支持 |
| AWS 美国（`aws.smith.langchain.com`） | `https://aws.api.smith.langchain.com` | 支持 |
| Azure 美国（`azure.smith.langchain.com`） | `https://azure.api.smith.langchain.com` | 支持 |

例如，要部署到 GCP 欧洲区：

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_ENDPOINT=https://eu.api.smith.langchain.com
```

凭据必须属于目标区域。首次部署前设置 `LANGSMITH_ENDPOINT`，因为它还决定浏览器登录时使用哪个区域进行身份验证。非交互运行无法回退到浏览器登录，所以请在 CI 中为目标区域设置 `LANGSMITH_API_KEY`。

区域详情见[区域常见问题](https://docs.langchain.com/langsmith/regions-faq.md)。

> [!NOTE]
>
> LangSmith 托管工具仅在 GCP 美国区可用。

## 选择 BYOC 数据平面 {#select-a-byoc-data-plane}

BYOC 需要 Managed Deep Agents CLI 和 SDK v0.10 或更高版本。请将 `LANGSMITH_ENDPOINT` 设为数据平面的 API URL，而不是 SaaS 区域端点。可在 **Settings > Data Planes**（设置 > 数据平面）找到该端点。参见 [BYOC 用法](https://docs.langchain.com/langsmith/byoc-usage.md)。

将 `LANGSMITH_API_KEY` 设为该数据平面内某个工作区的密钥。将 `LANGSMITH_WORKSPACE_ID` 设为目标工作区 ID，或者在 `mda deploy` 中传入 `--workspace-id`。部署前请在项目的 `.env` 或 Shell 环境中配置这些值。

CLI 根据数据平面端点得出部署 API URL。不要在 `LANGSMITH_ENDPOINT` 末尾添加 `/api-host`。

BYOC 数据平面不支持无服务器版 Agent Server。执行 `mda deploy --push-to <image-repository>` 来构建并推送智能体镜像。CLI 默认创建专用 Agent Server，因此无需传入 `--agent-server-type dedicated`。

## 部署到 LangSmith {#deploy-to-langsmith}

部署本地项目：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

> [!TIP]
>
> `mda deploy` 会把本地项目的各类输入发送到对应的托管服务：
>
> ```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> instructions.md + skills/**  -> Context Hub deploy-owned context
> .env                         -> deploy auth + non-reserved hosted secrets, not archived
> project source files         -> .mda/build source archive -> hosted deployment
> schedules/**                 -> LangSmith cron jobs after the deployment is live
> ```

如果不想用目录名作为部署名，请显式指定部署名称：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy --name research-assistant
```

`mda deploy` 默认创建无服务器版 Agent Server。若要创建专用 Agent Server，使用 `--agent-server-type dedicated`。旧的 `--deployment-type` 写法仍然有效。如果 CLI 不接受 Agent Server 选项，请用旧写法，或升级 CLI。

LangSmith Cloud 所有区域都支持无服务器版。自行托管和混合部署环境会拒绝无服务器部署。如需始终在线的容量，请使用 `dedicated`。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy --agent-server-type dedicated
```

使用 `--no-wait` 触发构建，不轮询等待构建完成：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy --no-wait
```

设定 `--no-wait` 后，此次部署命令不会同步定时计划，因为 CLI 在部署进入 `DEPLOYED` 状态前就会退出。

部署成功时，CLI 会输出 LangSmith 部署控制台 URL。完整部署步骤见 [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md#deploy-projects)。

## 设置 Python 版本 {#set-the-python-version}

> [!NOTE]
>
> 配置 Python 版本需要 `managed-deepagents>=0.8.0`。

MDA 可用 Python 3.11、3.12、3.13 或 3.14 构建部署镜像，默认选择 `requires-python` 允许的最新版。要固定版本，请在 `pyproject.toml` 中加上可选的 `[tool.mda]` 表：

```toml pyproject.toml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[project]
requires-python = ">=3.11"

[tool.mda]
python-version = "3.14"
```

设置时，`python-version` 接受引号括起的 `major.minor` 字符串，不含补丁版本号。MDA 将解析出的版本写到生成的 `langgraph.json` 文件中的 `python_version`，并选择对应的 [Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 镜像。`requires-python` 仍是项目本身的兼容性要求。

固定版本后，即使 MDA 新增对更高 Python 版本的支持，也会保持原有次版本。如果只想为一次构建覆盖版本，请设置 `MDA_PYTHON_VERSION`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
MDA_PYTHON_VERSION=3.12 uv run mda deploy
```

如果 `requires-python` 不允许目标版本，构建会失败。如果要求与镜像的补丁版本完全一致，则只会发出警告，因为镜像标签不锁定补丁版本。

`python-version` 仅控制部署镜像。本地构建、`mda dev`、Harbor 任务镜像及[执行沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)各自选择解释器。

## 密钥与环境文件 {#secrets-and-environment-files}

从 `mda` 0.10.0 起，只要同一配置项同时存在于 Shell 环境和项目 `.env`，CLI 就优先使用 Shell 中的值，包括 `LANGSMITH_ENDPOINT` 和 `LANGSMITH_WORKSPACE_ID`。两处的值不一致时，CLI 会采用 Shell 中的值并发出警告。 用于验证部署的 LangSmith API 密钥和托管部署需要的运行时密钥，都可以放在 `.env` 中：

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=<LANGSMITH_API_KEY>
OPENAI_API_KEY=<OPENAI_API_KEY>
GITHUB_MCP_TOKEN=<GITHUB_MCP_TOKEN>
DATABASE_URL=<DATABASE_URL>
MDA_INGRESS_SECRET=<MDA_INGRESS_SECRET>
```

只有项目声明了[后端身份验证](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md#configure-identity-with-your-own-backend)，才需要 `MDA_INGRESS_SECRET`。如果有此声明却缺少该值，部署预检会失败。

`LANGSMITH_API_KEY` 用于验证部署权限。`LANGGRAPH_HOST_API_KEY` 和 `LANGCHAIN_API_KEY` 是保留的平台变量，但不能替代部署用的 `LANGSMITH_API_KEY`。这些变量和 `LANGSMITH_WORKSPACE_ID` 都不会作为用户管理的部署密钥上传。

`mda deploy` 创建或更新部署时，会将非保留的 `.env` 条目作为托管部署密钥转发，例如模型提供商密钥、MCP 令牌及自定义工具凭据。如果当前模型需要提供商密钥，但 `.env`、Shell 环境和 LangSmith 工作区密钥都没有提供，部署会在上传前失败。提供商密钥如果仅存于 Shell 环境中，`mda deploy` 会将它作为本次部署的密钥转发。

保留的平台变量、空值、`.env` 和 `.env.*` 文件都不会复制到编译后的构建归档。

关于身份验证密钥的读取顺序和保留变量，见 [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md#authentication)。

## 从 GitHub 部署 {#deploy-from-github}

你也可以直接在 LangSmith Cloud 中通过 GitHub 仓库构建并部署智能体，并选择在分支收到推送时自动重新构建。先授予 GitHub App 访问仓库的权限，参见[管理 GitHub 仓库访问权限](https://docs.langchain.com/langsmith/deploy-to-cloud.md#manage-github-repository-access)。

1. 将你的 [Managed Deep Agent 项目](/sections/managed-deep-agents/project-structure/)推送到 GitHub。不要提交 `.env` 或 `.mda/build/`。
2. 在 [LangSmith](https://smith.langchain.com) 中打开 **Agent Servers** 并选择 **+ Agent Server**。选择仓库，为部署命名，并指定分支或标签。
3. 勾选 **This is a Managed Deep Agent project**，将 **Project directory** 设为包含 `agent.py` 或 `agent.ts` 的目录。如果项目位于仓库根目录，请填 `.`。
4. 选择 **Serverless** 或 **Dedicated** 作为 [Agent Server 类型](https://docs.langchain.com/langsmith/cloud-platform-features.md#deployment-types)，并按需开启推送时自动更新。
5. 在 **Environment Variables** 中添加模型提供商密钥和其他密钥，然后选择 **Submit**。

LangSmith 会在构建时编译项目，将仓库的 `instructions.md` 和 `skills/` 同步到 Context Hub，并设置项目中声明的定时任务和渠道。

## 排查部署故障 {#troubleshoot-a-deploy}

部署故障排查见 [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md#troubleshooting)。

如果部署进入 `BUILD_FAILED` 或 `DEPLOY_FAILED` 状态，请在 LangSmith 中打开 CLI 输出的部署 URL，查看该修订版本的日志。

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="Agent Server" href="https://docs.langchain.com/langsmith/agent-server-overview.md" icon="server" rich>
了解托管部署的运行时。
</Card>
<Card title="MCP 端点" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md" icon="plug" rich>
将已部署智能体作为工具提供给 MCP 客户端。
</Card>
<Card title="身份" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md" icon="fingerprint" rich>
验证调用者身份并提供私有线程。
</Card>
<Card title="定时计划" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md" icon="calendar" rich>
按托管 Cron 计划运行智能体。
</Card>
<Card title="自定义工具" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md" icon="tool" rich>
将编写好的 LangChain 工具添加到智能体定义。
</Card>
<Card title="CLI 参考" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md" icon="terminal" rich>
查询所有 `mda` 命令和选项。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-deploy.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
