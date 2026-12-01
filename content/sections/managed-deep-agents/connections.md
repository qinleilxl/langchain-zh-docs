---
title: "Manage connections"
titleZh: "管理连接"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-connections"
descriptionZh: "保存 API 密钥与 OAuth 授权，让 Managed Deep Agents 在运行时验证访问外部服务的身份。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 管理连接

> 保存 API 密钥与 OAuth 授权，让 Managed Deep Agents 在运行时验证访问外部服务的身份。

连接将托管智能体与 GitHub、Notion 或 Tavily 等外部服务关联起来。凭据存放在 LangSmith 工作区中。在自定义工具或 MCP 服务器定义中使用 `connections.get(...)`，即可在运行时解析凭据。

连接可以：

* **让凭据不进项目文件**：每次执行 `mda deploy` 时，都会收集 `.env` 的值作为部署密钥，但连接的凭据留在工作区。
* **让每位调用者保留自己的身份**：由用户持有的连接会解析发起请求者的凭据，让智能体读取此人可见的文档，并以其身份操作。环境变量则对所有人共享一个值。
* **免去自己搭建 OAuth 流程**：Managed Deep Agents 负责往返授权，因此项目无需回调路由、令牌存储或授权界面。托管智能体会自动处理这些流程。
* **在不同智能体间复用标识**：连接归工作区所有，多项部署可以解析同一个标识。每项部署在该标识下持有自己的凭据；请在各个项目根目录分别运行一次 `mda connections create <slug>`。轮换某项部署的凭据后，新值在下次运行时生效，无需重新部署。

只需一条命令，就能把供 Managed Deep Agents 使用的凭据存到 LangSmith：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create organization-tavily --secret-from-env TAVILY_API_KEY
```

只需一行代码即可读取：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
api_key = await connections.get("organization-tavily", {"type": "agent"})
```

本文其余部分介绍这两个步骤中的两项选择：凭据归谁所有，以及服务采用哪种验证方式。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 选择凭据归属方 {#choose-a-credential-owner}

每次调用 `connections.get(...)`，都会指定要解析的凭据归谁所有：

| 归属方 | 解析结果 | 适用场景 |
| - | - | - |
| `agent` | 归部署所有的一份凭据，所有调用者共用。 | 每位调用者都需要同一个能力，例如 Tavily 网页搜索、共享知识库或在同一个团队频道发布消息。 |
| `user` | 调用者自己的凭据，每个人自行授权自己的账户。 | 智能体以发起请求者的身份操作，例如搜索只有此人能看到的 Notion 页面、以其名义提交问题或发送邮件。 |

同一智能体的两位调用者，共享由智能体持有的凭据，但分别持有自己的用户凭据：

![左侧由智能体持有连接，两位调用者的运行都解析为一份共享的团队 Tavily 密钥。右侧由用户持有连接，每次运行都解析为调用者自己的 Notion 令牌。](https://mintcdn.com/langchain-5e9cc07a/3q5FS3Rl6Grxuv-3/langsmith/images/mda-connections-owners-light.png?fit=max\&auto=format\&n=3q5FS3Rl6Grxuv-3\&q=85\&s=0273a0895d2a5739a7cbe744676f6171)

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
tavily_key = await connections.get("organization-tavily", {"type": "agent"})
notion_token = await connections.get("engineering-notion", {"type": "user"})
```

`connections.get(...)` 将凭据值解析为字符串。

连接把凭据归在同一个标识下。连接属于工作区，不属于某个具体归属方，但每份凭据都有自己的归属方。系统没有 `--owner` 选项，归属方由你使用的[创建方式](#choose-a-create-mode)决定。

`connections.get(...)` 只会选择归属方，不会创建凭据。如果指定的归属方没有自己的凭据，`agent` 会导致运行失败，`user` 会引发 [`credential_authorization_required` 中断](#handle-the-authorization-interrupt)。同一标识下属于其他归属方的凭据，不能满足本次查找。

由智能体持有的凭据属于项目部署，因此至少要成功执行一次 [`mda deploy`](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy) 后再创建。部署只能读取自己持有的凭据。如果希望另一项部署解析同一个标识，请在另一个项目根目录再次运行 `mda connections create <slug>`。如果标识已存在，命令会附加一份新的、由智能体持有的凭据，而不是报错。

### 识别调用者 {#identify-the-caller}

由用户持有的连接依据 Managed Deep Agents 附加到运行上的调用者身份进行解析。身份的来源取决于调用方式：

| 调用入口 | 调用者身份 |
| - | - |
| [Slack 渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md) | 发出消息的 Slack 用户。 |
| LangSmith Studio | 当前登录的 LangSmith 用户。 |
| SDK 客户端或自定义前端 | 项目的[身份声明](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)验证过的身份。 |

默认身份声明会验证 LangSmith API 密钥。该密钥验证的是调用客户端，不是具体的人，因此所有出示该密钥的调用者都解析为同一身份。若要给每位已登录用户提供自己的凭据，请声明 [Supabase 身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md#configure-identity-with-supabase)。

代码不向 `connections.get(...)` 传入用户 ID。运行时会解析调用者，并返回此人的凭据。

> [!NOTE]
>
> Slack 和 Studio 会替调用者完成往返授权。目前仍在开发对自定义渠道的原生支持。如果现在就要根据调用者身份构建自定义前端，请参阅[处理授权中断](#handle-the-authorization-interrupt)并联系 [LangChain 团队](https://forum.langchain.com/c/help/langsmith/)。

## 选择创建方式 {#choose-a-create-mode}

凭据归属决定智能体如何使用凭据，创建方式决定凭据如何进入工作区，取决于外部服务的验证方式：

| 方式 | 适用场景 | 创建选项 | 凭据归属 |
| - | - | - | - |
| **不透明密钥** | 服务使用固定 API 密钥或其他静态密钥。 | `--secret-from-env`、`--secret-from-file`、标准输入或交互式提示 | 智能体 |
| **通用 OAuth** | 自己注册 OAuth 应用（BYOT），例如向 GitHub 或 Google 注册。 | 目录内的服务用 `--oauth <service>`，自定义提供商用 `--authorize-url` 和 `--token-url` | 各个调用者；使用 [`--authorize`](#authorize-an-agent-owned-oauth-account) 或[客户端凭据](#create-a-client-credentials-connection)时归智能体 |
| **MCP OAuth** | MCP 服务器公布 OAuth 支持，并自动注册客户端。 | `--mcp <url>`；如果项目已经声明由用户持有的 MCP 服务器，也可只传标识 | 各个调用者；使用 [`--authorize`](#authorize-an-agent-owned-oauth-account) 时归智能体 |

下图可帮助你选择服务需要的创建方式，并说明该方式支持哪类归属方：

![创建方式决策树。固定 API 密钥对应共享的不透明密钥。智能体代表各调用者操作时，支持 OAuth 的 MCP 服务器使用 MCP OAuth，其他服务使用通用 OAuth，两者均按调用者授权。若智能体不代表各调用者操作，提供商签发应用凭据时采用客户端凭据，否则采用带 --authorize 的 OAuth，两者均共享。](https://mintcdn.com/langchain-5e9cc07a/3q5FS3Rl6Grxuv-3/langsmith/images/mda-connections-create-mode-light.png?fit=max\&auto=format\&n=3q5FS3Rl6Grxuv-3\&q=85\&s=9220d993c735cee46e4408dfcd843970)

例如：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Opaque secret: store a fixed API key for the agent
uv run mda connections create organization-tavily --secret-from-env TAVILY_API_KEY

# General OAuth: register your own app, and let each caller authorize
uv run mda connections create frontend-github --oauth github \
  --client-id "********" --secret-from-env GITHUB_CLIENT_SECRET

# MCP OAuth: let the MCP server register a client for you
uv run mda connections create engineering-notion --mcp https://mcp.notion.com/mcp
```

请勿在同一命令中混用不同方式。例如，`--mcp` 不能与 `--oauth`、自定义端点、`--client-id` 或密钥值组合。

### 为连接命名 {#name-a-connection}

`mda connections create` 的第一个参数是连接标识，由你命名，也是代码传给 `connections.get(...)` 的名称。它不是提供商名称，提供商名称传给 `--oauth`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
mda connections create frontend-github --oauth github
#                      ^ your slug      ^ catalog provider
```

标识在同一工作区中必须唯一。请使用小写字母、数字及单个连字符，并让名称能指明连接所指向的账户，例如 `organization-tavily` 或 `engineering-notion`。

## 创建不透明密钥 {#create-an-opaque-secret}

为智能体保存固定密钥。从环境变量、文件、标准输入或交互式提示读取值。适用于自定义工具的 API 密钥，例如 Tavily 搜索密钥。通过 CLI 创建的不透明密钥由智能体持有。

将原始值放到 Shell 环境或项目 `.env` 文件中，再从该变量创建连接。在项目根目录运行命令。CLI 需要 LangSmith API 密钥和工作区 ID。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create organization-tavily --secret-from-env TAVILY_API_KEY
```

这会把 `TAVILY_API_KEY` 对应的值保存为由智能体持有的密钥。运行时代码通过 `connections.get(...)` 解析它。

其他提供值的方法：

* **`--secret-from-file PATH`**：从仅包含密钥的文件中读取单个值。
* **标准输入**：通过管道或重定向传值，例如 `printf '%s' "$ACME_API_KEY" | mda connections create acme-api`。
* **交互式提示**：在交互终端中省略指定值的选项。CLI 会隐藏输入，使密钥不出现在屏幕或 Shell 历史里。

由 CLI 创建的不透明密钥始终归智能体所有。如需为每位调用者分配凭据，请使用 [OAuth 连接](#create-a-general-oauth-connection)。

请发放专属于智能体的密钥，不要复用个人密钥。专用密钥可以单独限制权限、轮换与撤销，不会影响其他使用者。

### 在自定义工具中使用不透明密钥 {#use-an-opaque-secret-in-a-custom-tool}

以下工具解析由智能体持有的 `organization-tavily` 连接，再将凭据发送到 Tavily API：

```python tools/search_web.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import httpx
from langchain.tools import tool
from managed_deepagents import connections


@tool(parse_docstring=True)
async def search_web(query: str) -> str:
    """
    Search the web.

    Args:
        query: Search query.
    """
    api_key = await connections.get("organization-tavily", {"type": "agent"})
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(
            "https://api.tavily.com/search",
            json={"api_key": api_key, "query": query, "max_results": 5},
        )
        response.raise_for_status()
        return response.text
```

如何把工具添加到智能体，见[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。

## 创建通用 OAuth 连接 {#create-a-general-oauth-connection}

注册自己的 OAuth 客户端（BYOT），让调用者给智能体授予访问提供商 API 的权限。适用于自行注册 OAuth 应用的 REST 或 GraphQL API。对于能够自动发现并注册客户端的 MCP 服务器，请改用 [MCP OAuth](#create-an-mcp-oauth-connection)。

### 使用 OAuth 服务目录 {#use-the-oauth-catalog}

每个 OAuth 提供商都需要五项设置：授权 URL、令牌 URL、令牌端点验证方式、授权参数及默认作用域。目录条目提供这五项，因此用 `--oauth <service>` 加上自己的客户端 ID 与密钥，即可完成配置。

服务目录不会限制你能使用哪些提供商。对于目录未覆盖的服务，可以[自行传入端点](#register-a-provider-with-custom-endpoints)。

用以下命令列出目录：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections catalog
```

命令会输出各服务的默认作用域，以及注册应用的页面。它不会调用 LangSmith，因此不需要工作区 ID 或 API 密钥。将第一列的值传给 `--oauth`。

| `--oauth` 的值 | 注册应用 | 默认作用域 |
| - | - | - |
| `atlassian` | [Atlassian](https://developer.atlassian.com/console/myapps/) | `read:me` `offline_access` |
| `bitbucket` | [Bitbucket](https://bitbucket.org/account/settings/app-auth/) | `account` |
| `box` | [Box](https://app.box.com/developers/console) | 无 |
| `click-up` | [ClickUp](https://app.clickup.com/settings/apps) | 无 |
| `discord` | [Discord](https://discord.com/developers/applications) | `identify` `email` |
| `dropbox` | [Dropbox](https://www.dropbox.com/developers/apps) | `account_info.read` |
| `facebook` | [Facebook](https://developers.facebook.com/apps/) | `email` `public_profile` |
| `figma` | [Figma](https://www.figma.com/developers/apps) | `current_user:read` |
| `github` | [GitHub](https://github.com/settings/developers) | `read:user` |
| `gitlab` | [GitLab](https://gitlab.com/-/user_settings/applications) | `read_user` |
| `google` | [Google](https://console.cloud.google.com/apis/credentials) | `openid` `https://www.googleapis.com/auth/userinfo.email` |
| `hubspot` | [HubSpot](https://developers.hubspot.com/) | `oauth` |
| `huggingface` | [Hugging Face](https://huggingface.co/settings/applications/new) | `openid` `profile` `email` |
| `linear` | [Linear](https://linear.app/settings/api/applications/new) | `read` |
| `linkedin` | [LinkedIn](https://www.linkedin.com/developers/apps) | `openid` `profile` `email` |
| `notion-api` | [Notion API](https://www.notion.so/my-integrations) | 无 |
| `patreon` | [Patreon](https://www.patreon.com/portal/registration/register-clients) | `identity` `identity[email]` |
| `reddit` | [Reddit](https://www.reddit.com/prefs/apps) | `identity` |
| `salesforce` | [Salesforce](https://login.salesforce.com/) | `api` `refresh_token` |
| `slack` | [Slack](https://api.slack.com/apps) | `chat:write` |
| `spotify` | [Spotify](https://developer.spotify.com/dashboard) | `user-read-email` |
| `stripe-link` | [Stripe Link](https://docs.stripe.com/agentic-commerce/link-cli/oauth) | `payment_methods.agentic` `userinfo:read` |
| `twitch` | [Twitch](https://dev.twitch.tv/console/apps) | `user:read:email` |
| `x` | [X](https://developer.x.com/en/portal/dashboard) | `tweet.read` `users.read` `offline.access` |

没有默认作用域的服务需要指定 `--scope`。

> [accordion] 有些服务的 API 与 MCP 服务器使用各自的 OAuth 应用
>
> Notion 就是其中之一。`--oauth notion-api` 在 Notion 的 REST API 上注册应用，无法用该应用授权 Notion 的 MCP 服务器。如需使用 MCP 服务器，请创建 [MCP OAuth 连接](#create-an-mcp-oauth-connection)。遇到同时提供两类服务的提供商，请查阅对方文档。

GitHub 需要 OAuth 客户端 ID 和客户端密钥。先设置 `GITHUB_CLIENT_SECRET`，再创建连接。将 `********` 替换为客户端 ID：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create frontend-github \
  --oauth github \
  --client-id "********" \
  --secret-from-env GITHUB_CLIENT_SECRET
```

创建时，CLI 会输出应向提供商注册的重定向 URI。请在调用者授权前，到提供商的应用设置页面注册这个 URI。该 URI 随你的 LangSmith 主机变化，例如生产环境使用 `https://api.smith.langchain.com/v1/agent-auth/oauth/callback`。[BYOC](https://docs.langchain.com/langsmith/byoc.md) 则使用你的数据平面端点。

可选参数：

* **`--scope SCOPE`**：替换目录默认值。每个作用域分别传一次。
* **`--allowed-scope SCOPE`**：限制今后授权可以请求的作用域上限。默认为 `--scope` 的值，且必须覆盖所有 `--scope`。
* **`--authorization-param KEY=VALUE`**：添加额外的授权查询参数。每个参数分别传一次。
* **`--auth-method METHOD`**：指定客户端验证令牌端点身份的方式：`client_secret_basic`、`client_secret_post`，或用于公开客户端的 `none`。默认使用目录中该服务的方式。

### 使用自定义端点注册提供商 {#register-a-provider-with-custom-endpoints}

如果目录未覆盖某个服务，请传入两个端点以及客户端 ID 与作用域：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create acme \
  --authorize-url https://auth.acme.com/authorize \
  --token-url https://auth.acme.com/token \
  --client-id "********" \
  --secret-from-env ACME_CLIENT_SECRET \
  --scope read
```

大多数提供商会拒绝不带 `scope` 参数的授权请求。手动注册时请传入 `--scope`，目录包含该提供商时则可使用 `--oauth <service>`。

如果 Stripe 等提供商的令牌端点要求自定义请求头，请在 `mda connections create` 中加 `--token-request-header KEY=VALUE`。每个请求头分别传一次。此选项支持授权码与客户端凭据两种授权方式。请求头的值只能写入，不能读回。

### 创建客户端凭据连接 {#create-a-client-credentials-connection}

OAuth 的客户端凭据授权将智能体验证为应用，而不是某个人。传入 `--grant-type client_credentials`，CLI 会在创建连接时请求令牌。无需通过浏览器登录，调用者也不会看到授权提示。

当提供商签发机器到机器的 OAuth 凭据时，使用此方式。如果提供商只验证自然人身份，请改用[授权由智能体持有的账户](#authorize-an-agent-owned-oauth-account)。

客户端凭据连接需要令牌 URL、客户端 ID 及客户端密钥。先设置 `ACME_CLIENT_SECRET`，再创建连接。将 `********` 替换为客户端 ID：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create acme-api \
  --grant-type client_credentials \
  --token-url https://auth.acme.com/oauth/token \
  --client-id "********" \
  --secret-from-env ACME_CLIENT_SECRET \
  --scope read
```

CLI 会输出标识、授权类型及已保存的作用域。请在项目目录运行，因为令牌属于该项目的部署。如果令牌请求失败，CLI 会删除连接，而不是留下不可用的连接。

如果目录条目提供令牌 URL，也可以用 `--oauth <service>`。目录默认作用域和授权参数不适用于此授权方式，因此如果提供商要求作用域，请传入 `--scope`。

可选参数：

* **`--scope SCOPE`**：请求某个作用域。每个作用域分别传一次。
* **`--auth-method METHOD`**：将客户端密钥作为 `client_secret_basic` 或 `client_secret_post` 发送。默认为 `client_secret_basic`。公开客户端（`none`）不能使用这种授权方式。
* **`--token-param KEY=VALUE`**：向令牌请求添加参数，例如 `--token-param audience=https://api.acme.com`。每个参数分别传一次。授权流程自行设置 `grant_type`、`client_id`、`client_secret` 和 `scope`，因此不接受这四个键。

此授权方式不接受授权码专用选项 `--authorize-url`、`--authorization-param` 和 `--allowed-scope`。

客户端凭据连接总是归智能体所有，所以每位调用者都以应用的身份操作。运行时代码以与其他智能体凭据相同的方式解析它：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
access_token = await connections.get("acme-api", {"type": "agent"})
```

### 授权由智能体持有的 OAuth 账户 {#authorize-an-agent-owned-oauth-account}

如果提供商签发自己的应用凭据，例如 Slack 机器人令牌、GitHub App 安装令牌或 Notion 内部集成令牌，优先使用该凭据并将它存为[由智能体持有的密钥](#create-an-opaque-secret)。应用凭据的权限限定在应用范围内，可以单独撤销，不依赖个人账户。如果提供商通过 OAuth 签发应用身份，请创建[客户端凭据连接](#create-a-client-credentials-connection)。

只有当提供商没有应用身份、且 API 只能以个人身份验证时，才使用 `--authorize`。

默认情况下，OAuth 连接会在运行时收集各调用者的授权。传入 `--authorize` 后，你只需自行登录一次，并把授权存给部署。此后每位调用者都会以该账户操作，不会看到授权提示：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create support-linear \
  --oauth linear \
  --client-id "********" \
  --secret-from-env LINEAR_CLIENT_SECRET \
  --scope read --scope write \
  --authorize
```

CLI 会为你登录的账户启动授权流程，并将授权结果存入部署。运行时代码将它解析为由智能体持有的凭据：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
access_token = await connections.get("support-linear", {"type": "agent"})
```

`--authorize` 仅适用于 OAuth 连接。可与 `--oauth`、自定义端点或 `--mcp` 一起使用。在项目目录运行命令，因为授权属于该项目的部署。

每位调用者都应使用同一共享账户，而非以自己的身份操作时，可使用由智能体持有的 OAuth 账户。例如，用企业 Notion 账户给问答智能体授予读取权限。

> [!TIP]
>
> 请授权由团队持有的专用账户，不要使用自己的账户。你登录的那个账户，随后会成为智能体代表每位调用者操作时使用的身份。使用个人账户有三个代价：
>
> * 智能体会获得你在该提供商上的全部访问权限。
> * 提供商的审计日志会以你的姓名记录智能体操作。
> * 你的访问权限改变时，智能体也会停止工作。
>
> 这样取得的授权会一直绑定到授权账户，即便该账户专供智能体使用也一样。密码重置、会话撤销或账户停用都会使授权失效，因此应把这个账户当作生产基础设施管理。
>
> 为专用账户配置满足智能体需要的最小 `--scope` 值。用 `--allowed-scope` 限制将来授权可以请求的范围。

### 在自定义工具中访问 OAuth 令牌 {#access-an-oauth-token-in-a-custom-tool}

此工具会解析已验证调用者的 GitHub 连接，再调用 GitHub REST API：

```python tools/get_github_user.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import httpx
from langchain.tools import tool
from managed_deepagents import connections


@tool
async def get_github_user() -> str:
    """Get the authenticated caller's GitHub login."""
    # Replace `frontend-github` with the name of your connection.
    access_token = await connections.get("frontend-github", {"type": "user"})
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.get(
            "https://api.github.com/user",
            headers={"Authorization": f"Bearer {access_token}"},
        )
        response.raise_for_status()
        return response.json()["login"]
```

## 创建 MCP OAuth 连接 {#create-an-mcp-oauth-connection}

对于支持 OAuth 客户端注册的远程 MCP 服务器，Managed Deep Agents 会发现其 OAuth 元数据并自动注册客户端。无需提供客户端 ID 或密钥。

### 先声明 MCP 服务器 {#declare-the-mcp-server-first}

在 `tools/mcp.py` 中添加服务器，引用其连接标识。

```python tools/mcp.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import connections, define_mcp

mcp = define_mcp(
    servers={
        "notion": {
            "transport": "http",
            "url": "https://mcp.notion.com/mcp",
            "connection": connections.get("engineering-notion", {"type": "user"}),
        },
    },
)
```

更多信息见[连接到 MCP 服务器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)。

### 根据项目声明创建连接 {#create-from-the-project-declaration}

如果标识恰好匹配一个项目内由用户持有的 MCP 连接，创建时只需传入该标识。CLI 会从 MCP 声明读取服务器 URL：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create engineering-notion
```

### 根据指定的 MCP URL 创建连接 {#create-from-an-explicit-mcp-url}

若要明确指定服务器 URL，或尚未在项目中声明标识，可传入 `--mcp`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create engineering-notion --mcp https://mcp.notion.com/mcp
```

不带协议的值，例如 `mcp.notion.com/mcp`，会保存为 `https://mcp.notion.com/mcp`。

如果服务器无法自动注册客户端，CLI 会给出提示，并指引你改用通用 OAuth（`--oauth` 或手动指定端点）。

`mda deploy` 对缺失的用户 MCP 连接也执行相同推断。它不改动已有连接，通过 OAuth 发现为每个缺失且唯一的 MCP 连接创建记录。如果无法发现或注册，会在部署前失败。

## 处理授权中断 {#handle-the-authorization-interrupt}

Managed Deep Agents 会处理 OAuth 往返授权，项目不用自己提供回调路由、令牌存储、刷新逻辑或授权界面。运行暂停，等调用者授权后，再使用其凭据恢复。

已连接服务的调用者可以直接进入工具调用。没有授权的调用者先完成往返授权，再进入同一个工具调用：

![调用者发送消息，运行检查此人是否连接了 Notion。已经连接时，直接进入读取调用者令牌的工具。尚未连接时，运行暂停并发送连接链接。调用者登录 Notion 后运行恢复，工具读到对应令牌。](https://mintcdn.com/langchain-5e9cc07a/3q5FS3Rl6Grxuv-3/langsmith/images/mda-connections-interrupt-light.png?fit=max\&auto=format\&n=3q5FS3Rl6Grxuv-3\&q=85\&s=05d4da1e74df24c4bcd755b043a6b1f5)

在首次模型调用前，Managed Deep Agents 会检查本次运行需要的所有用户连接。若调用者缺少一个或多个授权，凭据检查会触发一次 LangGraph 中断。Slack 和 LangSmith Studio 会为调用者处理此中断。自定义前端会从 LangChain 前端 SDK 读取同样的数据，并在调用者连接后恢复。

由用户持有的连接要求调用者通过验证。匿名运行或仅以智能体身份发起的运行无法通过凭据检查。调用者身份的来源见[识别调用者](#identify-the-caller)。

### 中断数据 {#interrupt-payload}

使用 [`useStream`](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop#setting-up-usestream)（`@langchain/react`、`@langchain/vue`、`@langchain/svelte`）或 `injectStream`（`@langchain/angular`）时，待处理的中断位于 `stream.interrupt`，凭据检查数据位于 `stream.interrupt.value`。

对于缺失的 OAuth 授权，`credentials` 中每项都带有让调用者完成授权的 URL：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "type": "credential_authorization_required",
  "message": "Connect the following integrations to continue.",
  "credentials": [
    {
      "slug": "engineering-notion",
      "kind": "oauth2",
      "connect_url": "https://api.smith.langchain.com/v1/agent-auth/...",
      "auth_id": "sess_abc123"
    }
  ]
}
```

一次中断会列出所有缺失的授权。请逐项处理后再恢复运行。`"kind": "secret"` 的条目表示由用户持有的 API 密钥，而非 OAuth 授权。Slack 和 Studio 不会收集这类凭据。更多信息见[当前限制](#review-current-limitations)。

| 字段 | 出现条件 | 含义 |
| - | - | - |
| `type` | 始终 | 用于区分类型，必须是 `credential_authorization_required`。 |
| `message` | 始终 | 供用户阅读的摘要，显示在待处理授权上方。 |
| `credentials` | 始终 | 每项缺失的授权对应一个条目。 |
| `credentials[].slug` | 始终 | 要授权的连接标识。 |
| `credentials[].kind` | 始终 | `secret` 表示密码形式的 API 密钥，`oauth2` 表示 OAuth。 |
| `credentials[].connect_url` | `oauth2` | 调用者完成授权的 HTTPS URL。 |
| `credentials[].auth_id` | `oauth2` | 为轮询状态提供的授权会话 ID。 |

### 在界面中读取中断 {#read-the-interrupt-in-your-ui}

渲染中断的前端是 Web 应用，因此不管智能体用 Python 还是 TypeScript 编写，这些示例都使用 TypeScript。

检测 `stream.interrupt` 中的凭据检查数据并显示连接卡片。所有授权保存成功后，调用 `stream.respond` 恢复运行：

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

type CredentialAuthorizationRequired = {
  type: "credential_authorization_required";
  message?: string;
  credentials: Array<{
    slug: string;
    kind: "oauth2" | "secret";
    connect_url?: string;
    auth_id?: string;
  }>;
};

function isCredentialAuthorization(
  value: unknown
): value is CredentialAuthorizationRequired {
  return (
    typeof value === "object" &&
    value !== null &&
    "type" in value &&
    value.type === "credential_authorization_required"
  );
}

export function Chat() {
  const stream = useStream({
    apiUrl: "https://your-deployment.example",
    assistantId: "agent",
  });

  const payload = stream.interrupt?.value;
  const credentialAuth = isCredentialAuthorization(payload) ? payload : null;

  return (
    <div>
      {/* messages … */}
      {credentialAuth && (
        <ConnectCard
          payload={credentialAuth}
          onComplete={async (connectedSlugs) => {
            await stream.respond(
              {
                type: "credential_authorization_completed",
                connected_slugs: connectedSlugs,
              },
              { interruptId: stream.interrupt?.id }
            );
          }}
        />
      )}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { computed } from "vue";
import { useStream } from "@langchain/vue";

const stream = useStream({
  apiUrl: "https://your-deployment.example",
  assistantId: "agent",
});

const credentialAuth = computed(() => {
  const value = stream.interrupt.value?.value;
  return value?.type === "credential_authorization_required" ? value : null;
});

async function onComplete(connectedSlugs: string[]) {
  await stream.respond(
    {
      type: "credential_authorization_completed",
      connected_slugs: connectedSlugs,
    },
    { interruptId: stream.interrupt.value?.id }
  );
}
</script>

<template>
  <div>
    <!-- messages … -->
    <ConnectCard
      v-if="credentialAuth"
      :payload="credentialAuth"
      @complete="onComplete"
    />
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const stream = useStream({
    apiUrl: "https://your-deployment.example",
    assistantId: "agent",
  });

  $: payload = stream.interrupt?.value;
  $: credentialAuth =
    payload?.type === "credential_authorization_required" ? payload : null;

  async function onComplete(connectedSlugs: string[]) {
    await stream.respond(
      {
        type: "credential_authorization_completed",
        connected_slugs: connectedSlugs,
      },
      { interruptId: stream.interrupt?.id }
    );
  }
</script>

<div>
  <!-- messages … -->
  {#if credentialAuth}
    <ConnectCard payload={credentialAuth} onComplete={onComplete} />
  {/if}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component, computed } from "@angular/core";
import { injectStream } from "@langchain/angular";

@Component({
  selector: "app-chat",
  template: `
    <!-- messages … -->
    @if (credentialAuth(); as auth) {
      <app-connect-card
        [payload]="auth"
        (complete)="onComplete($event)"
      />
    }
  `,
})
export class ChatComponent {
  stream = injectStream({
    apiUrl: "https://your-deployment.example",
    assistantId: "agent",
  });

  credentialAuth = computed(() => {
    const value = this.stream.interrupt()?.value;
    return value?.type === "credential_authorization_required" ? value : null;
  });

  async onComplete(connectedSlugs: string[]) {
    await this.stream.respond(
      {
        type: "credential_authorization_completed",
        connected_slugs: connectedSlugs,
      },
      { interruptId: this.stream.interrupt()?.id }
    );
  }
}
```

关于通用中断生命周期（`stream.interrupt`、恢复、检查点），参阅[人工介入](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md)。

### 处理 OAuth 授权（`kind: "oauth2"`） {#handle-oauth-grants-kind-oauth2}

对每个 OAuth 条目：

1. 显示 `slug` 和打开 `connect_url` 的连接控件。只接受 HTTPS，拒绝 URL 中嵌有凭据的情况。
2. 对 Agent Auth 执行长轮询，直到会话结束：

```http theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
GET /v1/agent-auth/oauth-authorization-sessions/{auth_id}?wait_seconds=25
```

响应的 `status` 为 `pending`、`completed`、`failed` 或 `expired`。`pending` 时继续轮询；收到 `completed` 时，将此标识标记为已连接；收到 `failed` 或 `expired` 时，请调用者启动新运行，获取新的连接链接。

不要把访问令牌放进界面。Agent Auth 为调用者保存授权，智能体恢复运行时通过 `connections.get(...)` 读取。

### 恢复运行 {#resume-the-run}

`credentials` 中的每一项都连接成功后，用以下内容恢复运行：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "type": "credential_authorization_completed",
  "connected_slugs": ["engineering-notion"]
}
```

按照上例将该对象传给 `stream.respond(resume, { interruptId: stream.interrupt?.id })`。如果仍有缺失授权就尝试恢复，凭据检查会再次中断，并返回一份新的数据。

### Slack 内置处理 {#built-in-slack-handling}

智能体通过 Slack 渠道运行时，Slack 渲染带 HTTPS `connect_url` 的 OAuth 条目。调用者打开链接并完成授权后，Slack 会恢复运行，因此无需打开 LangSmith 即可连接服务。

> [!NOTE]
>
> 官方原文此处尚未提供 Slack OAuth 授权提示的截图。

## 查看与删除连接 {#inspect-and-delete-connections}

用 `list` 或 `get` 查看连接元数据。`list` 会显示工作区的所有连接，不限于此项目使用的连接：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections list
uv run mda connections get organization-tavily
uv run mda connections delete organization-tavily
```

给 `list` 或 `get` 传入 `--json` 可获得机器可读输出。给 `delete` 传入 `--yes` 会跳过确认提示。

## 本地开发 {#develop-locally}

运行 `mda dev` 时，由智能体持有的不透明连接读取 `MDA_DEV_<SLUG>`。CLI 将标识转成大写，并把连字符替换为下划线。例如，`organization-tavily` 读取 `MDA_DEV_ORGANIZATION_TAVILY`。

用户连接需要经过验证的调用者身份以及 Agent Auth。请部署智能体来端到端测试[授权中断](#handle-the-authorization-interrupt)。

## 当前限制 {#review-current-limitations}

连接是 Managed Deep Agents 公开测试版的一部分。当前版本有以下限制：

* **由用户持有的 API 密钥**：用户连接保存 OAuth 授权。Slack 和 Studio 不会收集每位调用者的 API 密钥，CLI 也不会为其创建空槽位。可以使用智能体密钥，或按下一节说明在自定义前端收集密钥。
* **自定义渠道**：Slack 与 Studio 会为调用者解析身份并完成授权。自定义前端需自行处理[授权中断](#handle-the-authorization-interrupt)。
* **工作区界面**：LangSmith 界面不列出连接。使用 `mda connections list` 和 `mda connections get` 查看连接元数据。
* **查看授权归属**：`mda connections list` 以工作区为范围，不会说明某个标识下的凭据归哪些部署持有。即使 `list` 显示标识，运行时报 `no agent connection is set for slug '<slug>'` 也表示本部署没有相应凭据。请在项目根目录运行 `mda connections create <slug>` 创建凭据。

> [accordion] 通过 Agent Auth 保存由用户持有的 API 密钥
>
> `"kind": "secret"` 的中断条目没有 `connect_url`。若要在自定义前端收集此类凭据，使用隐藏输入框获取值，再通过已有连接标识创建凭据：
>
> ```http theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> POST /v1/agent-auth/connections
> ```
>
> ```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {
>   "slug": "organization-tavily",
>   "display_name": "organization-tavily",
>   "credential": {
>     "kind": "secret",
>     "owner_type": "user",
>     "owner_id": "<caller-identity-id>",
>     "value": "<api-key>"
>   }
> }
> ```
>
> Agent Auth 会复用该标识对应的现有连接，并附加调用者的密钥。密钥只能写入。创建成功后，将该标识标记为已连接，再恢复运行。更多信息见[设置 Agent Auth](https://docs.langchain.com/langsmith/agent-auth.md)。

## 另请参阅 {#see-also}

* [Managed Deep Agents CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md)
* [连接到 MCP 服务器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)
* [添加自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)
* [为 Managed Deep Agents 添加身份验证](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)
* [部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)
* [人工介入](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md)
* [设置 Agent Auth](https://docs.langchain.com/langsmith/agent-auth.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-connections.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
