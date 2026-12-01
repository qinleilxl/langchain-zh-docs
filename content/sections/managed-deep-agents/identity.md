---
title: "Add identity to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加身份验证"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-identity"
descriptionZh: "使用 LangSmith API 密钥、Supabase、其他 JWT 提供商或自有后端，验证 Managed Deep Agents 部署的调用者。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加身份验证

> 使用 LangSmith API 密钥、Supabase、其他 JWT 提供商或自有后端，验证 Managed Deep Agents 部署的调用者。

身份验证控制谁能调用托管智能体，例如启动运行或发送消息的应用与 SDK 客户端。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

将身份声明放在项目根目录中：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  identity.py
```

完整项目布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

## 选择身份提供商 {#choose-the-identity-provider}

默认情况下，`mda init` 要求调用者提供 LangSmith API 密钥。持有该密钥的人都可使用同一个部署，并可能看到相同的线程。要让每位已登录的最终用户拥有私有会话，请改用 Supabase、其他 JWT 提供商或自有后端：

| 目标 | 使用方式 |
| - | - |
| 限制 SDK 客户端、脚本与服务对部署的访问 | [LangSmith API 密钥（默认）](#configure-identity-with-a-langsmith-api-key) |
| 让已登录的最终用户拥有私有会话，并由 Managed Deep Agents 验证用户身份 | [Supabase](#configure-identity-with-supabase) |
| 用户通过 Auth0、Okta、Clerk 或 Microsoft Entra ID 等其他提供商登录 | [其他 JWT 提供商](#configure-identity-with-another-jwt-provider) |
| 用户已通过你自己的 API 完成身份验证，并需要私有会话 | [自有后端](#configure-identity-with-your-own-backend) |

Supabase、其他 JWT 提供商和后端身份验证，都可为每位最终用户提供私有线程。差异在于谁验证用户：使用 Supabase 或其他 JWT 提供商时，浏览器发送访问令牌，由 Managed Deep Agents 验证。使用后端身份验证时，由你的 API 验证用户并提供验证后的用户 ID。

更多信息见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

> [!NOTE]
>
> 对于托管部署，LangSmith Studio 通过另一条经工作区验证的路径访问部署。不管使用哪种身份提供商，具备 LangSmith 工作区 API 访问权限的调用者，都可以读取和搜索该部署的所有线程，但不能修改最终用户拥有的线程。因此，按用户隔离仅适用于最终用户之间，不适用于 LangSmith 工作区成员。

## 使用 LangSmith API 密钥配置身份验证 {#configure-identity-with-a-langsmith-api-key}

`mda init` 会生成此身份提供商，作为安全的默认选项。调用者须提供有效的 LangSmith 工作区 API 密钥，由 Managed Deep Agents 向 LangSmith Cloud 验证。

```python identity.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import auth, define_identity

identity = define_identity(auth=auth.langsmith_api_key())
```

客户端通过 `x-api-key` 发送密钥。项目的 `.env` 无需添加验证端点或租户设置，由 LangSmith 提供。

> [!WARNING]
>
> 持有密钥的人都能访问部署，请把它当作机密。默认方式不会为各最终用户提供私有线程。如果不允许 Alice 查看 Bob 的线程，请用 [Supabase](#configure-identity-with-supabase)、[其他 JWT 提供商](#configure-identity-with-another-jwt-provider)或[自有后端](#configure-identity-with-your-own-backend)。

## 使用 Supabase 配置身份验证 {#configure-identity-with-supabase}

如果浏览器或其他客户端以已登录用户的身份调用部署，可以使用 Supabase。每位用户都有自己的私有线程，其归属关系由 Managed Deep Agents 配置。有关底层 LangSmith Agent Server 模式，见[将会话设为私有](https://docs.langchain.com/langsmith/resource-auth.md)。

<Steps>
<Step title="在 Supabase 中启用身份验证">
<a id="enable-auth-in-supabase"></a>

在 Supabase 控制台，启用要使用的身份提供商，例如邮箱和密码方式。

</Step>
<Step title="复制项目标识">
<a id="copy-the-project-reference"></a>

复制项目标识，也就是项目 URL 中位于 `.supabase.co` 之前的子域名。

</Step>
<Step title="声明身份验证">
<a id="declare-supabase-identity"></a>

用该项目标识声明身份验证：

```python identity.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import auth, define_identity

identity = define_identity(
    auth=auth.supabase(project_ref="your-project-ref"),
)
```

如果使用自定义身份验证域名，请用 `url` 代替项目标识。

</Step>
<Step title="从客户端发送访问令牌">
<a id="send-the-access-token"></a>

在客户端应用里设置 Supabase 项目 URL 和可公开的密钥（在 Supabase 控制台中标为 `anon`）。让用户登录，并在每次请求部署时发送访问令牌：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import httpx

response = httpx.post(
    f"{deployment_url}/threads/{thread_id}/runs",
    headers={
        "Authorization": f"Bearer {supabase_access_token}",
        "Content-Type": "application/json",
    },
    json=run_body,
)
```

可公开的密钥（在 Supabase 控制台中标为 `anon`）只用于客户端登录 Supabase。在此模式下不要发送 LangSmith API 密钥。Bearer 令牌即调用者身份凭据。

Managed Deep Agents 根据项目标识得出项目 JWKS URL（`https://<project-ref>.supabase.co/auth/v1/.well-known/jwks.json`），再用它验证 JWT。

> [!NOTE]
>
> 为已有部署添加 Supabase 身份验证，不会给原有线程补充归属元数据。在依赖基于身份的线程访问控制前，请先规划并测试迁移。

</Step>
</Steps>

## 使用其他 JWT 提供商配置身份验证 {#configure-identity-with-another-jwt-provider}

如果用户通过 Auth0、Okta、Clerk 或 Microsoft Entra ID 等能签发 JWT 访问令牌的身份提供商登录，可使用此选项。Managed Deep Agents 会用提供商的公钥验证签名，并为每位用户提供私有线程。

声明提供商，指定签发者、令牌的受众及用于标识用户的声明：

```python identity.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_identity

identity = define_identity(
    auth={
        "issuer": "https://your-tenant.us.auth0.com/",
        "audience": "https://api.example.com",
        "discover": True,
        "claims": {"user": "sub"},
    }
)
```

* **`issuer`**：必须与令牌的 `iss` 声明匹配。
* **`audience`**：必须与令牌的 `aud` 声明匹配。
* **`discover`**：通过提供商的 `/.well-known/openid-configuration` 查找公钥。如果提供商不发布该文档，请移除 `discover`，并将 `jwks` 设为公钥 URL。
* **`claims.user`**：指定作为用户 ID 的声明。线程和已保存的凭据都以该值为键。也可以设置 `claims.groups` 和 `claims.email`。

客户端以 `Authorization: Bearer <access_token>` 发送访问令牌，同 [Supabase 示例](#send-the-access-token)。

工具和中间件可以从 `principal.claims` 读取令牌中每个已验证声明。示例见[在工具中读取运行时](https://docs.langchain.com/langsmith/python/managed-deep-agents-runtime.md#read-the-runtime-in-tools)。

## 使用自有后端配置身份验证 {#configure-identity-with-your-own-backend}

如果你自己的 API 已经验证用户并代表他们调用部署，可以使用后端身份验证。后端用共享密钥证明自身身份，并标明调用者。Managed Deep Agents 仅在密钥匹配时信任该标识，并为每个标识对应的用户提供私有线程。

此模式下浏览器不会直接访问部署。请求从浏览器发到你的 API，再由 API 发到部署。

<Steps>
<Step title="声明后端身份验证">
<a id="declare-backend-identity"></a>

```python identity.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_identity

identity = define_identity(auth="backend")
```

</Step>
<Step title="生成入站密钥">
<a id="generate-the-ingress-secret"></a>

生成一个随机值，并以 `MDA_INGRESS_SECRET` 为名添加到项目的 `.env`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openssl rand -hex 32
```

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
MDA_INGRESS_SECRET=<MDA_INGRESS_SECRET>
```

`mda deploy` 会将此值转发为托管部署密钥。如果项目声明了后端身份验证却缺少该值，部署会在构建前的预检阶段失败，因为它会对所有请求返回 401。关于 `.env` 的值如何传到部署，见[部署](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md#secrets-and-environment-files)。

</Step>
<Step title="从后端发送两个请求头">
<a id="send-both-headers"></a>

在你自己的 API 中验证用户，然后在每个部署请求中添加密钥和解析出的用户 ID：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import httpx

response = httpx.post(
    f"{deployment_url}/threads/{thread_id}/runs",
    headers={
        "x-mda-ingress-secret": mda_ingress_secret,
        "x-mda-user-id": user_id,
        "Content-Type": "application/json",
    },
    json=run_body,
)
```

`x-mda-user-id` 使用你自己的系统中标识该用户的同一个值，并在不同会话间保持稳定。线程和已保存的凭据以该值为键，同一用户如果使用新标识就会看到另一组线程。

> [!WARNING]
>
> `MDA_INGRESS_SECRET` 是服务端密钥。只要密钥有效，Managed Deep Agents 就接受请求附带的任意 `x-mda-user-id`，因此密钥持有者能以任意用户身份操作。请仅在后端保存，绝不要放在浏览器代码、移动端应用或客户端打包文件中。

</Step>
</Steps>

## 按组织或租户限制访问范围 {#scope-access-by-organization-or-tenant}

Managed Deep Agents 不接受[自定义 LangGraph 身份验证处理器](https://docs.langchain.com/langsmith/custom-auth.md)。它自带的处理器以用户 ID 为键管理线程、已保存凭据和用户记忆；换用其他处理器会破坏这些功能。

若要按组织或租户设定访问范围，请按用户需要共享的内容来选择用户 ID：

* 如果同一组织所有人都应共享线程和凭据，就用组织 ID 作为用户 ID。
* 如果每位用户都需要私有线程，则使用其个人 ID。在后端调用部署前检查所属组织，或在工具和中间件中从 `principal.claims` 读取组织声明。

## 测试与部署 {#test-and-deploy}

先通过 [`mda dev`](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli#develop-locally) 在本地测试项目，再用 [`mda deploy`](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy) 部署。在 LangSmith 打开部署的追踪记录，检查模型调用、工具调用、错误和延迟。

身份验证失败会返回 401。对于默认的 LangSmith API 密钥模式，请确认客户端会发送 `x-api-key`。使用 Supabase 时，确认客户端会发送 `Authorization: Bearer <access_token>`，`project_ref` 或 `projectRef` 和 Supabase 项目匹配，并且调用者无法访问其他用户的线程（403）。对于其他 JWT 提供商，确认 `issuer` 和 `audience` 分别与令牌中的 `iss` 和 `aud` 声明一致，并确认调用者无法访问其他用户的线程（403）。对于后端身份验证，确认 API 会同时发送 `x-mda-ingress-secret` 和 `x-mda-user-id`，密钥与部署上的 `MDA_INGRESS_SECRET` 一致，并确认一个用户的标识无法访问另一个用户的线程（403）。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-identity.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
