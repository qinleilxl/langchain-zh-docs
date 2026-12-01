---
title: "Managed Deep Agents CLI reference"
titleZh: "Managed Deep Agents CLI 参考"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-cli"
descriptionZh: "mda 命令、项目文件与部署行为参考。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Managed Deep Agents CLI 参考

> mda 命令、项目文件与部署行为参考。

`mda` CLI 用于编译和部署通过代码定义的 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 项目。

该 CLI 随 `managed-deepagents` Python 软件包一起提供。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

最快的端到端流程见[快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)。具体工作流程见[身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)、[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)、[评估](https://docs.langchain.com/langsmith/python/managed-deep-agents-evals.md)、[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)、[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)、[自定义中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)、[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)、[消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)、[定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md)和[部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。

## 安装 {#install}

`mda init` 会将 `managed-deepagents` 声明为项目依赖，因此请从项目目录运行 `mda` 可执行程序。

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uvx --from managed-deepagents mda init my-agent
cd my-agent
uv sync
uv run mda --version
```

此软件包为编写智能体、身份、定时计划和沙盒配置提供采用蛇形命名的 API，以及 `mda` 命令行入口。

## 身份验证 {#authentication}

`mda deploy` 使用 `LANGSMITH_API_KEY` 验证身份，按以下顺序查找凭据：

1. Shell 环境。
2. 项目的 `.env` 文件。
3. 已缓存的浏览器登录凭据。

如果都没有找到，CLI 会在交互式终端提示你粘贴密钥，或按 Enter 在浏览器中登录。手动输入的密钥会保存到项目的 `.env` 文件。

从 `mda` 0.10.0 起，只要同一配置项同时存在于 Shell 环境和项目 `.env`，CLI 就优先使用 Shell 中的值，包括 `LANGSMITH_ENDPOINT` 和 `LANGSMITH_WORKSPACE_ID`。两处的值不一致时，CLI 会采用 Shell 中的值并发出警告。

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=<LANGSMITH_API_KEY>
OPENAI_API_KEY=<OPENAI_API_KEY>
```

要使用组织范围的密钥部署，请设置 `LANGSMITH_WORKSPACE_ID`，或向 `mda deploy` 传入 `--workspace-id`。

LangSmith API 密钥用于验证部署权限。智能体的模型提供商在运行时也需要凭据。将提供商密钥写入 `.env`，在 Shell 中导出，或在 LangSmith 工作区中配置为密钥。例如，`openai:gpt-6.1-sol` 需要 `OPENAI_API_KEY`。

`mda deploy` 会把 `.env` 中未保留的条目（如 `OPENAI_API_KEY`、MCP 令牌及自定义工具凭据）作为托管部署密钥转发。`LANGSMITH_API_KEY` 用于验证部署权限。`LANGGRAPH_HOST_API_KEY` 和 `LANGCHAIN_API_KEY` 是保留的平台变量，但不能替代部署用的 `LANGSMITH_API_KEY`。这些变量和 `LANGSMITH_WORKSPACE_ID` 都不会作为用户管理的部署密钥上传。

## 命令一览 {#command-overview}

| 命令 | 用途 |
| - | - |
| `mda --help` | 显示 CLI 帮助。 |
| `mda --version` | 显示已安装的 CLI 版本。 |
| `mda init <name>` | 为 Python Managed Deep Agents 项目生成骨架。 |
| `mda build [path]` | 将项目编译为托管 LangGraph 应用，不执行部署。 |
| `mda evals …` | 初始化 Harbor 工作区，继续在编码智能体中编写评估。 |
| `mda dev [path]` | 编译项目，并在本地 LangGraph 开发服务器上运行。 |
| `mda chat [path]` | 通过本地开发服务器，在终端与智能体对话。 |
| `mda connections …` | 管理工具及 MCP 连接器的身份验证。 |
| `mda deploy [path]` | 编译、同步 Context Hub 上下文、上传，并部署到 LangSmith。 |
| `mda pull [path]` | 从 Context Hub 将指令与技能拉取到本地项目。 |
| `mda channels init slack` | 为当前项目添加 Slack 渠道声明。 |
| `mda channels setup [channel]` | 为已部署的智能体设置项目渠道，无需重新部署。 |
| `mda logs [path]` | 持续查看已部署智能体的 Agent Server 日志。 |
| `mda delete [path]` / `mda destroy [path]` | 删除已部署的智能体及其创建的 LangSmith 资源。 |

## 初始化项目 {#initialize-projects}

使用 `mda init` 创建新项目目录：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uvx --from managed-deepagents mda init my-agent
```

| 参数或选项 | 用途 |
| - | - |
| `name` | 必填的项目目录名。如果目标已存在，命令会失败。 |
| `--instructions TEXT` | 写入 `instructions.md` 的系统提示词。 |
| `--instructions-file PATH` | 从文件读取要写入 `instructions.md` 的系统提示词。设为 `-` 时从标准输入读取。 |
| `--identity` | 添加托管身份验证，线程归各用户所有。 |
| `--memory agent\|none` | 可选。创建根目录中的记忆声明。如果省略，不创建记忆文件，也不会启用持久记忆。 |
| `--model SPEC` | 智能体使用的模型，格式为 `provider:model`。 |
| `--no-sandbox` | 不生成托管沙盒声明。 |
| `--channel slack` | 初始化智能体时加入 Slack 渠道声明。可重复传入，`--channels` 是别名。 |

要在新项目中加入 Slack：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uvx --from managed-deepagents mda init my-agent --channel slack
```

生成骨架所用的语言取决于运行的软件包，而非当前目录。PyPI 包始终生成 Python 项目；通过 PyPI 安装的 CLI 会拒绝 TypeScript 项目。

骨架包含：

| 文件 | 说明 |
| - | - |
| `agent.py` | 导出由 `define_deep_agent(...)` 创建的命名变量 `agent`。 |
| `instructions.md` | 托管系统提示词。 |
| `pyproject.toml` | 对应语言的最小项目清单。 |
| `README.md` | 本地项目说明。 |
| `.env` | 部署身份凭据与运行时密钥。不要提交实际密钥。 |
| `.gitignore` | 忽略 `.env`、`.env.*`、`.mda/` 和依赖缓存。 |

评估任务需主动启用，`mda init` 不会创建。在项目根目录运行 `mda evals init -i`，初始化 Harbor 工作区，然后用编码智能体和 `eval-engineering` 技能继续。

## 初始化 Slack 渠道 {#initialize-a-slack-channel}

在现有托管智能体项目的根目录运行以下命令：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda channels init slack
```

命令会在 `channels/` 目录创建 Slack 渠道声明。下次运行 `mda deploy` 会配置智能体在 Slack 中显示所需的资源。完整流程见[将托管智能体接入 Slack](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)。

## 构建项目 {#build-projects}

使用 `mda build` 将项目编译为托管 LangGraph 应用，但不部署：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda build
```

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `--out OUT` | 编译后的应用输出目录，默认为 `<path>/.mda/build`。构建前会清空该目录，因此该目录必须不存在、为空，或由先前的构建写入。 |

## 评估项目 {#evaluate-projects}

使用 `mda evals init` 初始化 Harbor 工作区。通过交互式交接，使用编码智能体与 `eval-engineering` 技能开发完整任务。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda evals init -i
```

| 命令或选项 | 用途 |
| - | - |
| `mda evals init` | 在缺少 `evals/harbor-job.json` 时创建它，并在 `.mda/evals/` 下生成 Harbor 适配器与运行时设置。在项目根目录执行。 |
| `-i`、`--interactive` | 用 eval-engineering 提示词启动检测到的编码智能体，或复制提示词供其他智能体使用。 |

交接会让编码智能体安装 `eval-engineering` 技能、检查托管智能体，并在 `evals/<task>/` 下编写完整的 Harbor 任务。同时提供固定版本的 Harbor 命令，用于加载 MDA 作业插件与 LangSmith 插件。

`mda evals compile` 是 Harbor 作业插件使用的内部命令。插件会在 Harbor 作业开始时执行它，所以不需要单独编译评估产物。

工作流程见[评估](https://docs.langchain.com/langsmith/python/managed-deep-agents-evals.md)。

## 本地开发 {#develop-locally}

使用 `mda dev` 编译项目并运行本地 LangGraph 开发服务器：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda dev
```

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `--port PORT` | 向 LangGraph 开发服务器传入端口。 |
| `--hostname HOSTNAME` | 向 LangGraph 开发服务器传入主机名。 |
| `--no-browser` | 开发服务器启动时，不在浏览器中打开 Studio。 |
| `--no-reload` | 禁用开发服务器热重载。 |
| `--no-schedules` | 不在本地服务器创建项目定时计划。 |

`mda dev` 将项目编译到 `.mda/build`，然后在该目录启动语言对应的 LangGraph 开发服务器：

| 项目语言 | 开发服务器命令 |
| - | - |
| Python | `uv run --with langgraph-cli[inmem]>=0.4.36 langgraph dev` |

运行 `mda dev` 前请安装 `uv`。CLI 会自动解析本地 LangGraph 开发服务器，因此无需自行安装 `langgraph-cli[inmem]`。

项目配置沙盒时，`mda dev` 会尝试使用指定的提供商。如果没有提供商凭据，或无法通过提供商创建沙盒，则回退到以本地临时目录作为沙盒，并输出选中的路径。

本地开发时，`mda dev` 将项目的 `.env` 文件复制到 `.mda/build/.env`，让 LangGraph 加载模型提供商密钥等运行时凭据。

## 在终端聊天 {#chat-from-the-terminal}

使用 `mda chat` 在终端与智能体聊天。命令复用正在运行的本地开发服务器，或为本次会话启动一个：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda chat
```

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `--url URL` | 代替本地地址使用的 Agent Server URL。必须是本地开发服务器或通往该服务器的隧道，因为 `mda chat` 不发送凭据。 |
| `--assistant ID` | 助手 ID。默认使用 `mda dev` 准备的助手 ID，其次是智能体的 `name`。 |
| `-t`、`--thread ID` | 继续已有的线程。 |
| `--env-file PATH` | `mda chat` 启动开发服务器时，从该文件而非项目的 `.env` 读取环境变量。需要 `mda` 0.10.0 或更高版本。 |

## 管理连接 {#manage-connections}

连接将托管智能体接入外部服务。凭据保存在 LangSmith 工作区，轮换后无需重新部署。由用户持有的连接会解析调用者本人的凭据。工具和 MCP 连接器在运行时使用 `connections.get(...)` 解析连接。

连接可以用三种方式之一创建：不透明密钥（固定 API 密钥）、通用 OAuth（使用服务目录或自定义端点的自有 BYOT 应用），或 MCP OAuth（通过 MCP 服务器 URL 发现并注册）。使用 `mda connections` 管理当前工作区的这些凭据。

| 命令 | 用途 |
| - | - |
| `mda connections catalog` | 列出提供预配置 OAuth 设置的服务。 |
| `mda connections create <slug>` | 创建不透明密钥、通用 OAuth 或 MCP OAuth 连接。 |
| `mda connections list` | 列出工作区的连接元数据。 |
| `mda connections get <slug>` | 显示一个连接的元数据。 |
| `mda connections delete <slug>` | 删除连接及其储存内容。 |

`mda connections create` 的第一个参数是你为连接指定的标识，也是代码传给 `connections.get(...)` 的名称。提供商名称则传给 `--oauth`。

OAuth 服务目录让你不必自己查找提供商的设置。把目录内的服务传给 `--oauth`，CLI 会提供授权 URL、令牌 URL、令牌端点验证方式、授权参数和默认作用域，你只需提供客户端 ID 与客户端密钥。目录不会限制可以使用的提供商；对目录之外的提供商，可传入 `--authorize-url` 和 `--token-url`。目录名称包括 `github`、`google`、`linear`、`slack`、`atlassian` 和 `notion-api`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections catalog
```

为自定义 Tavily 工具创建由智能体持有的 API 密钥：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create organization-tavily --secret-from-env TAVILY_API_KEY
```

控制连接创建的选项如下：

| 选项 | 用途 |
| - | - |
| `--project PATH` | 设置项目目录，默认为当前目录。 |
| `--workspace-id WORKSPACE_ID` | 覆盖 `LANGSMITH_WORKSPACE_ID`。 |
| `--agent-server-id AGENT_SERVER_ID` | 没有本地项目时，为由智能体持有的密钥或 OAuth 授权设置 Agent Server ID。 |
| `--secret-from-env VAR` | 从 Shell 或项目的 `.env` 读取固定值或 OAuth 客户端密钥。 |
| `--secret-from-file PATH` | 从文件读取固定值或 OAuth 客户端密钥。 |
| `--oauth SERVICE` | 使用 `mda connections catalog` 里某项服务的预配置设置。 |
| `--grant-type GRANT` | 将 OAuth 授权类型设为 `authorization_code` 或 `client_credentials`，默认为 `authorization_code`。 |
| `--client-id CLIENT_ID` | 设置 OAuth 客户端 ID。 |
| `--auth-method METHOD` | 将令牌端点验证方式设为 `client_secret_basic`、`client_secret_post` 或 `none`。 |
| `--scope SCOPE` | 替换提供商的默认作用域。每个作用域分别传一次。 |
| `--allowed-scope SCOPE` | 限制授权流程可请求的最大作用域。每个作用域分别传一次。 |
| `--authorization-param KEY=VALUE` | 添加 OAuth 授权查询参数。每个参数分别传一次。 |
| `--token-param KEY=VALUE` | 向 OAuth 令牌请求添加参数。每个参数分别传一次。 |
| `--authorize-url URL` | 设置自定义 OAuth 授权端点。必须提供 `--token-url`。 |
| `--token-url URL` | 设置自定义 OAuth 令牌端点。使用 `authorization_code` 授权时，必须提供 `--authorize-url`。 |
| `--mcp URL` | 从 MCP 服务器 URL 发现 OAuth 配置，并创建 MCP OAuth 连接。 |
| `--authorize` | 登录已部署智能体使用的账户，保存由智能体持有的 OAuth 授权。需要 OAuth 选项，以及项目目录或 `--agent-server-id`。 |

`--deployment-id` 仍然是 `--agent-server-id` 的隐藏兼容别名。旧的 CLI 版本可能要求使用旧写法。运行 `mda connections create --help` 查看支持的选项。

不带指定值的选项和 `--oauth` 端点时，如果标识恰好匹配项目中一个由用户持有的 MCP 连接，`mda connections create <slug>` 会推断为 MCP OAuth。

在 `catalog`、`list` 或 `get` 中使用 `--json`，可输出机器可读内容。在 `delete` 中用 `--yes` 可跳过确认提示。

凭据归属、创建方式、调用者身份以及运行时示例，见[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

## 部署项目 {#deploy-projects}

使用 `mda deploy` 编译项目，并部署到 LangSmith：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `--name NAME` | Agent Server 名称。默认使用 `define_deep_agent` 中的智能体 `name`。 |
| `--agent-server-type serverless\|dedicated` | 创建 Agent Server 时指定类型，默认为 `serverless`。 |
| `--workspace-id WORKSPACE_ID` | 要部署到的工作区 ID。覆盖 `LANGSMITH_WORKSPACE_ID`。 |
| `--context-strategy overwrite\|keep-hub` | 如果上次同步后，在 Context Hub 中修改了 `instructions.md` 或 `skills/`，用此选项处理冲突。非交互 Shell 中必填。参见 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md#source-of-truth)。 |
| `--no-wait` | 触发远程构建后退出，不轮询等待部署完成。 |

Python 与 JavaScript 包使用同一个 `mda` CLI。它接受 `--deployment-type` 作为 `--agent-server-type` 的隐藏兼容别名。旧版本可能要求旧写法。执行 `mda deploy --help` 可查看安装版本支持的选项。

部署依次执行以下步骤：

1. 验证项目目录，并加载智能体入口。
2. 解析 LangSmith API 密钥及可选工作区 ID。
3. 将 `.env` 中的非保留值收集为托管部署密钥。
4. 确认能从 `.env`、Shell 环境或 LangSmith 工作区密钥获得模型提供商 API 密钥。
5. 将归部署管理的上下文同步到 Context Hub。
6. 将项目编译到 `.mda/build`，并提取可选的 `schedules/` 和 `channels/` 声明。
7. 按名称创建或查找 LangSmith 托管部署。
8. 将构建产物归档、上传，并触发远程构建。
9. 除非设置 `--no-wait`，否则轮询修订版本直到达到 `DEPLOYED`。
10. 除非设置 `--no-wait`，否则同步定时计划对应的 LangSmith 托管 Cron 任务。
11. 配置已声明的 Slack 渠道。如果需要 Slack 授权或工作区批准，CLI 会显示需要执行的操作，等待你完成后再继续。

包含 Slack 渠道的项目不能使用 `--no-wait`，因为设置 Slack 需要已部署的 Agent Server URL。完整流程见[将托管智能体接入 Slack](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)。

成功后，CLI 会输出 LangSmith 部署控制台 URL。密钥转发和部署建议见[部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。

## 从 LangSmith 拉取上下文 {#pull-context-from-langsmith}

使用 `mda pull`，将部署的智能体在 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md) 中的 `instructions.md` 与 `skills/` 复制到本地项目。有人在 LangSmith 修改了智能体指令或技能，而你希望本地项目也采用这些变更时，可以使用此命令。

> [!NOTE]
>
> `mda pull` 需要 `mda` 0.10.2 或更高版本。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda pull --dry-run
```

`mda pull` 会列出要添加、覆盖或删除的每个文件，在实际修改前询问。它不会修改智能体代码或记忆，也不会向远程写入。

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `-n`、`--name NAME` | 部署名称，默认使用智能体的 `name`。 |
| `--dry-run` | 显示预计改动，不修改文件。 |
| `-y`、`--yes` | 不经询问直接应用改动。没有终端时必填。 |
| `--workspace-id ID` | 要读取的工作区。覆盖 `LANGSMITH_WORKSPACE_ID`。 |
| `--agent-environment ENV` | 要读取的智能体环境。默认使用 `.env` 中的 `LANGSMITH_AGENT_ENVIRONMENT`。 |
| `--env-file PATH` | 从指定文件而非项目的 `.env` 读取凭据。 |

## 不部署即可设置消息渠道 {#set-up-channels-without-deploying}

使用 `mda channels setup` 为已部署的智能体添加渠道。它执行与 `mda deploy` 相同的渠道设置，但不会再次部署。

如果只想检查渠道状态而不修改配置，请加上 `--json`。存在未设置的渠道时，命令以非零状态码退出，因此可以在 CI 中用作检查。

> [!NOTE]
>
> `mda channels setup` 需要 `mda` 0.10.1 或更高版本，目前为实验功能。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda channels setup
```

在终端中，命令会询问要设置哪些渠道。没有终端或传入 `--json` 时，只报告每个渠道的状态。并非所有渠道都已设置时，以非零状态码退出。

| 参数或选项 | 用途 |
| - | - |
| `channel` | 要设置的渠道，例如 `slack`。默认为项目中的全部渠道。 |
| `-n`、`--name NAME` | 部署名称，默认使用智能体的 `name`。 |
| `--json` | 以 JSON 输出各个渠道状态，不设置任何内容。 |
| `--workspace-id ID` | 部署所属的工作区。覆盖 `LANGSMITH_WORKSPACE_ID`。 |
| `--agent-environment ENV` | 目标智能体环境。默认使用 `.env` 中的 `LANGSMITH_AGENT_ENVIRONMENT`。 |
| `--env-file PATH` | 从指定文件而非项目的 `.env` 读取环境变量。 |

`mda deploy` 也会在上传新修订版本前，为现有部署设置渠道。如果渠道无法设置，部署会在上传前停止。

## 读取部署日志 {#read-deployment-logs}

使用 `mda logs` 持续查看已部署智能体的 Agent Server 日志：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda logs
```

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `--name NAME` | Agent Server 名称，默认使用项目中智能体的 `name`。 |
| `--lines LINES` | 获取的近期日志行数，默认为 `1000`。 |
| `--level LEVEL` | 只显示指定级别或更严重的条目：`debug`、`info`、`warning`、`error` 或 `critical`。 |
| `--follow` | 持续追踪新日志。这是交互式终端的默认行为。 |
| `--no-follow` | 输出近期日志后退出。这是使用管道输出时的默认行为。 |
| `--workspace-id WORKSPACE_ID` | 要读取的工作区 ID。覆盖 `LANGSMITH_WORKSPACE_ID`。 |

## 删除部署 {#delete-deployments}

使用 `mda delete` 删除已部署的托管智能体，以及它创建的 LangSmith 资源。`mda destroy` 是此命令的别名。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda delete
```

| 参数或选项 | 用途 |
| - | - |
| `path` | 项目目录，默认为当前目录。 |
| `--name NAME` | Agent Server 名称。默认使用 `define_deep_agent` 中的智能体 `name`。 |
| `--workspace-id WORKSPACE_ID` | 部署所在的工作区 ID。覆盖 `LANGSMITH_WORKSPACE_ID`。 |
| `--yes` | 不询问确认，直接删除。 |

## 故障排查 {#troubleshooting}

| 现象 | 原因及解决办法 |
| - | - |
| `project root ... is not a directory` | 向 `mda dev` 或 `mda deploy` 传入目录路径。 |
| `no agent entry file found` | 在项目根目录添加 `agent.py`。 |
| `mda dev` 找不到 `uv` | 安装 `uv`，让 `mda dev` 可以解析本地 LangGraph 开发服务器。 |
| `No LangSmith API key found` | 设置 `LANGSMITH_API_KEY`，或将它加入项目的 `.env`。 |
| 部署失败并返回 401 或 403 | 确认 API 密钥属于有部署权限的工作区。参见[定价方案](https://docs.langchain.com/langsmith/pricing-plans.md)。 |
| 部署提示缺少模型提供商 API 密钥 | 将提供商密钥（如 `OPENAI_API_KEY`）加到 `.env`、在 Shell 中导出，或配置为 LangSmith 工作区密钥。 |
| 部署提示 Context Hub 冲突 | 上次同步后，Context Hub 中的 `instructions.md` 或 `skills/` 有改动，或同步过程中仓库发生变化。在交互式终端，回答覆盖提示。在非交互 Shell 中，带 `--context-strategy overwrite` 或 `--context-strategy keep-hub` 重新运行。参见 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md#source-of-truth)。 |
| 构建产物超过 200 MB | 部署前从项目中移除生成的产物或大文件。 |
| 部署达到 `BUILD_FAILED` 或 `DEPLOY_FAILED` | 在 LangSmith 中打开 CLI 输出的部署 URL，查看修订版本日志。 |

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-cli.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
