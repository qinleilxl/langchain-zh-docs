---
title: Model providers
titleZh: 模型提供商
source: https://docs.langchain.com/oss/openwiki/providers
status: translated
descriptionZh: 为 OpenWiki 配置推理提供商和凭据。
---

# 模型提供商

OpenWiki 支持以下提供商：

| 提供商 | 凭据 | 说明 |
| --- | --- | --- |
| `openai` | `OPENAI_API_KEY` | 对公开 Responses API 的 OpenAI 兼容网关，可选配置 `OPENAI_BASE_URL`。 |
| `openai-chatgpt` | ChatGPT OAuth 令牌 | 使用 ChatGPT 登录；用量计入 Plus、Pro 或 Team 的 Codex 额度。 |
| `copilot` | GitHub CLI 会话或 `COPILOT_API_KEY` | 可选 `COPILOT_BASE_URL`。CI 需要 OAuth 令牌，不能使用经典个人访问令牌。 |
| `openrouter` | `OPENROUTER_API_KEY` | 可选 `OPENWIKI_OPENROUTER_PROVIDER_ONLY` 允许列表。 |
| `anthropic` | `ANTHROPIC_API_KEY` | 可选 `ANTHROPIC_BASE_URL`。 |
| `bob` | `BOB_API_KEY` | 可选 `BOB_BASE_URL`。模型 ID 固定为 `premium`，无需选择模型。 |
| `gemini` | `GEMINI_API_KEY` | Google AI Studio。 |
| `gemini-enterprise` | Google ADC 和 `GOOGLE_CLOUD_PROJECT` | 可选 `GOOGLE_CLOUD_LOCATION`，默认是 `global`。 |
| `bedrock` | AWS 凭据和区域 | 显式配置 Bedrock 凭据，或使用 AWS SDK 默认凭据链。 |
| `baseten` | `BASETEN_API_KEY` | 可选 `BASETEN_BASE_URL`。 |
| `fireworks` | `FIREWORKS_API_KEY` | 可选 `FIREWORKS_BASE_URL`。 |
| `mistral` | `MISTRAL_API_KEY` | 可选 `MISTRAL_BASE_URL`。 |
| `nebius` | `NEBIUS_API_KEY` | Nebius Token Factory。 |
| `nvidia` | `NVIDIA_API_KEY` | 可选 `NVIDIA_BASE_URL`。 |
| `openai-compatible` | `OPENAI_COMPATIBLE_API_KEY` | 需要 `OPENAI_COMPATIBLE_BASE_URL` 和自定义模型 ID。 |

凭据和默认设置保存在 `~/.openwiki/.env` 中。进程环境变量优先于文件中的值。

可按以下方式设置当前使用的提供商与模型：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=openai
OPENWIKI_MODEL_ID=gpt-5.6-terra
```

### 提供商请求重试次数 {#provider-retries}

覆盖提供商首次请求失败后的重试次数：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER_RETRY_ATTEMPTS=3
```

值必须是正整数。未设置时默认重试 3 次；如果 `OPENWIKI_PAGE_CONCURRENCY` 大于 `1`，默认次数为 5。

### 输出令牌数上限 {#output-token-limits}

可选的 `OPENWIKI_MAX_OUTPUT_TOKENS` 用于覆盖每次请求的输出预算。若设置，必须为正整数。OpenWiki 会按当前提供商对应的请求格式传参：

- **`maxOutputTokens`**：`gemini`。
- **`maxTokens`**：`anthropic`、`openai`、`openai-compatible`、`openrouter`、`bedrock`、Gemini Enterprise 的非 Google 模型服务、`openai-chatgpt` 和 `copilot`。

未设置时保留各提供商 SDK 默认值，但有以下内置上限：

- **Anthropic**：近期的 Claude 4、5 模型默认上限为 `16384` 个令牌，否则旧版 LangChain 元数据会把较新 Claude 别名的上限限制为 `4096`。
- **Bedrock**：默认上限为 `16000` 个令牌。如果模型支持的上限更低，可用 `OPENWIKI_BEDROCK_MAX_TOKENS` 覆盖。

要让以上适用的提供商使用同一上限，可设置：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_MAX_OUTPUT_TOKENS=16384
```

OpenRouter 默认不发送 `max_tokens`，因此额度预检查会按照模型公布的完整输出上限预留余额。余额较少时可能出现 402 错误。在 OpenRouter 运行中，`OPENWIKI_OPENROUTER_MAX_TOKENS` 优先于 `OPENWIKI_MAX_OUTPUT_TOKENS`。可按以下方式设置：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_OPENROUTER_MAX_TOKENS=8192
```

设置上限能避免上述 402，但很长的生成结果可能会被截断，因此建议在余额允许的范围内使用尽可能高的值。

### 推理强度 {#reasoning-effort}

可选的全局变量 `OPENWIKI_REASONING_EFFORT` 适用于明确支持推理的模型：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_REASONING_EFFORT=high
```

保持未设置即可使用提供商默认值。无效的提供商、模型与推理强度组合会在发送请求前报错。当前提供商及模型不支持这个设置时，即使值是从环境继承的，也会报错。

| 提供商 | 模型 | 支持的值 | 对应请求字段 |
| --- | --- | --- | --- |
| `openai` | `gpt-5.6-terra`、`gpt-5.6-luna`、`gpt-5.6-sol` | `none`、`low`、`medium`、`high`、`xhigh`、`max` | Responses API 的 `reasoning.effort` |
| `openai-chatgpt` | `gpt-5.6-terra`、`gpt-5.6-luna`、`gpt-5.6-sol` | `none`、`low`、`medium`、`high`、`xhigh`、`max` | Responses API 的 `reasoning.effort` |
| `nvidia` | `nvidia/nemotron-3-super-120b-a12b` | `none`、`low`、`high` | Chat Completions 的 `reasoning_effort` |
| `gemini` | `gemini-4-hydrogen` | `low`、`medium`、`high`、`xhigh` | Gemini 思考级别 |
| `openai-compatible` | 启用后可用于任意模型 ID | `none`、`low`、`medium`、`high`、`xhigh`、`max` | Responses API 的 `reasoning.effort` 或 Chat Completions 的 `reasoning_effort` |

其他所有提供商与模型的组合都不支持选择推理强度，包括 OpenRouter。

使用 `openai-compatible` 时须先启用推理强度设置：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_OPENAI_COMPATIBLE_REASONING_EFFORT_SUPPORTED=true
```

启用后，如果设置了 `OPENWIKI_OPENAI_COMPATIBLE_USE_RESPONSES_API=true`，OpenWiki 会把 `OPENWIKI_REASONING_EFFORT` 映射到 Responses API；否则映射到 Chat Completions 的 `reasoning_effort`。

在交互式聊天中，可使用 `/effort` 选择可用值，或使用 `/effort default` 恢复提供商默认值。

## IBM Bob {#ibm-bob}

IBM Bob 使用 API 密钥，模型 ID 固定为 `premium`，所以 OpenWiki 不会显示模型选择器：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=bob
BOB_API_KEY=your-bob-api-key
```

设置可选的 `BOB_BASE_URL` 可更改默认推理端点 `https://api.us-east.bob.ibm.com/inference/v1`。此提供商始终启用流式输出。

若想在 IBM Bob / Bob Shell 中运行 OpenWiki，不将 Bob 配置为独立提供商，请参阅[编程智能体集成](/oss/openwiki/integrations)。

## GitHub Copilot {#github-copilot}

使用 GitHub Copilot：

1. 执行 `openwiki --init` 时选择 GitHub Copilot。如果 GitHub CLI 已有有效会话，OpenWiki 可以复用。否则，在凭据提示处执行 `gh auth login`。
2. 选择模型，例如 `gpt-6.1-sol`。

OpenWiki 让 GitHub CLI 令牌继续保存在 GitHub CLI 自己的凭据存储中，不会复制到 `~/.openwiki/.env`。在没有 GitHub CLI 会话的 CI 或无界面环境中，将 `COPILOT_API_KEY` 设为 GitHub **OAuth 令牌**。Copilot API 不接受第三方集成使用经典或细粒度个人访问令牌。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=copilot
OPENWIKI_MODEL_ID=gpt-6.1-sol
```

## Mistral {#mistral}

> Mistral 提供商需要 OpenWiki v0.8.0 或更高版本。

Mistral 提供兼容 OpenAI 的聊天补全接口，支持工具调用。将 `MISTRAL_API_KEY` 设为你的 Mistral API 密钥：

```bash
OPENWIKI_PROVIDER=mistral
MISTRAL_API_KEY=your-mistral-api-key
```

可用 `MISTRAL_BASE_URL` 覆盖默认端点（`https://api.mistral.ai/v1`）。预设模型包括 `mistral-small-2603`（Mistral Small 4）、`mistral-large-4`（Mistral Large 4）和 `codestral-2508`（Codestral）。Mistral 也提供随版本滚动更新的 `*-latest` 别名，可直接填为自定义模型 ID。

## Microsoft Entra 认证 {#microsoft-entra-auth}

如果 OpenAI 兼容端点需要 Entra 持有者令牌，而非静态 API 密钥，可以让 OpenWiki 使用 Microsoft Entra ID（原 Azure Active Directory）提供令牌。

> [!NOTE]
>
> Entra ID 认证需要 OpenWiki v0.7.0 或更高版本。

若要交互配置，执行 `openwiki --init`，选择 **OpenAI-compatible**，再选择 **Microsoft Entra ID**。输入 HTTPS API 根地址、网关接受的令牌作用域和模型 ID。OpenWiki 会保存设置，用于后续 `--update`，不会请求或保存访问令牌。

对于非交互运行，可通过环境变量设置同样的值：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_AUTH=entra-id
OPENAI_COMPATIBLE_BASE_URL=https://gateway.example.com/openai/v1
OPENAI_COMPATIBLE_ENTRA_SCOPE=api://gateway-application-id/.default
OPENWIKI_MODEL_ID=your-gateway-model
```

- **`OPENAI_COMPATIBLE_AUTH`**：设为 `entra-id` 以启用 Entra 认证，默认是 `api-key`。Entra 模式不需要 `OPENAI_COMPATIBLE_API_KEY`。
- **`OPENAI_COMPATIBLE_BASE_URL`**：必须使用 HTTPS，且不得在 URL 中嵌入凭据。
- **`OPENAI_COMPATIBLE_ENTRA_SCOPE`**：可选；默认是 Azure OpenAI 的 `https://cognitiveservices.azure.com/.default`。自定义网关可能需要其他作用域。

OpenWiki 通过 [Azure Identity](https://learn.microsoft.com/en-us/javascript/api/overview/azure/identity-readme) 获取并缓存令牌，在到期前刷新。每个运行 OpenWiki 的环境都应单独配置 Azure Identity 凭据：

- **工作负载身份联合**：设置 `AZURE_CLIENT_ID`、`AZURE_TENANT_ID` 和 `AZURE_FEDERATED_TOKEN_FILE`。设置文件变量后，OpenWiki 使用 `WorkloadIdentityCredential`。将该变量指向执行器提供的令牌文件，不要把文件提交到仓库。
- **其他环境**：OpenWiki 使用 `DefaultAzureCredential`，它接受 `az login`、托管标识、环境变量等方式提供的凭据。

生成的 CI 工作流会保留认证模式和作用域，但仍需要在 CI 中配置能无人值守使用的 Azure Identity 凭据。

## OpenAI（ChatGPT 登录） {#openai-chatgpt-login}

`openai-chatgpt` 提供商使用 ChatGPT 订阅调用 OpenAI 的 Codex 后端，不使用按量计费的 API 密钥：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=openai-chatgpt openwiki code --init
```

向导会在浏览器中打开 OpenAI 认证页，也会打印 URL 以便在无界面环境中使用。登录后，OpenWiki 会将其维护的 OAuth 令牌保存到 `~/.openwiki/.env`，并自动刷新访问令牌。请像保护密码一样保护刷新令牌。

## Gemini Enterprise Agent Platform {#gemini-enterprise-agent-platform}

`gemini-enterprise` 提供商使用 Google 应用默认凭据（ADC），不需要 API 密钥：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=gemini-enterprise
GOOGLE_CLOUD_PROJECT=your-gcp-project
GOOGLE_CLOUD_LOCATION=global
```

凭据必须具有 Gemini Enterprise Agent Platform 权限（`roles/aiplatform.user`），要使用的模型必须在 Model Garden 启用。合作伙伴模型和开放权重模型（MaaS）依赖具体区域，使用时请显式设置 `GOOGLE_CLOUD_LOCATION`。

## AWS Bedrock {#aws-bedrock}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=bedrock
BEDROCK_AWS_ACCESS_KEY_ID=your-access-key-id
BEDROCK_AWS_SECRET_ACCESS_KEY=your-secret-access-key
BEDROCK_AWS_REGION=us-east-1
OPENWIKI_MODEL_ID=anthropic.claude-sonnet-5
```

未设置显式 Bedrock 凭据时，OpenWiki 使用 AWS SDK 默认凭据提供链。直接填入 Bedrock 模型 ID。部分较新模型需要跨区域推理配置文件 ID，例如 `us.anthropic.claude-sonnet-5`，不能只用模型 ID。

如果没有设置 `OPENWIKI_MAX_OUTPUT_TOKENS` 或 `OPENWIKI_BEDROCK_MAX_TOKENS`，OpenWiki 会对 Bedrock 使用 `16000` 个输出令牌的上限。如果没有显式向 Converse API 传入上限，API 自身的上限为 `4096` 个令牌，可能截断较长的 Wiki 页面。

Bedrock 流式输出空闲超时可通过 `OPENWIKI_STREAM_IDLE_TIMEOUT` 设置，单位为毫秒，接受 `0` 到 `2147483647` 的整数。设为 `0` 禁用超时监视机制，未设置时保留 `@langchain/aws` 提供商的默认值。

## OpenAI 兼容端点 {#openai-compatible-endpoints}

如果网关或本地服务器提供与 OpenAI 兼容的聊天补全接口，使用 `openai-compatible` 提供商：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_API_KEY=your-gateway-key
OPENAI_COMPATIBLE_BASE_URL=https://your-gateway.example.com/v1
OPENWIKI_MODEL_ID=your-gateway-model-name
```

Requesty、Opper 等托管网关使用同一个提供商。将基础 URL 设为网关端点，将模型 ID 设为网关对外提供的模型：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Requesty
OPENWIKI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_API_KEY=your-gateway-key
OPENAI_COMPATIBLE_BASE_URL=https://router.requesty.ai/v1
OPENWIKI_MODEL_ID=openai/gpt-6.1-sol
```

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Opper
OPENWIKI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_API_KEY=your-opper-key
OPENAI_COMPATIBLE_BASE_URL=https://api.opper.ai/v3/compat
OPENWIKI_MODEL_ID=claude-sonnet-4-6
```

本地服务也使用相同配置，例如 Ollama（`http://localhost:11434/v1`）和 LM Studio（`http://localhost:1234/v1`）。即便本地服务器忽略密钥值，OpenWiki 仍要求设置 `OPENAI_COMPATIBLE_API_KEY`。

OpenWiki 内部发送非流式请求，即使终端没有实时展示输出也是如此。某些网关只接受流式请求，即模型在保持打开的连接上分块返回输出。若把非流式请求发到这类网关，它可能拒绝请求，或返回 HTTP 200 但内容为空。如果 Wiki 是空的且没有报错，通常需要启用流式传输。

如果网关有此要求，为 `openai-compatible` 启用流式传输：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_OPENAI_COMPATIBLE_STREAMING=true
```

流式传输默认关闭，因为提供商可能指向任意第三方端点，经过代理或负载均衡器时不能保证可用。启用后，也会让客户端报告估算的令牌数，而非服务器返回的数量。

若要让 OpenAI 兼容提供商使用 Responses API，而非聊天补全接口：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_OPENAI_COMPATIBLE_USE_RESPONSES_API=true
```

## 固定 OpenRouter 上游提供商 {#openrouter-provider-pinning}

如果 OpenRouter 通过多个上游提供商提供同一个模型，可限制路由范围：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PROVIDER=openrouter
OPENROUTER_API_KEY=your-key
OPENWIKI_OPENROUTER_PROVIDER_ONLY=Novita
```

## 另请参阅 {#see-also}

- [快速开始](/oss/openwiki/quickstart)
- [CLI 命令参考](/oss/openwiki/cli-reference)
- [自定义 OpenWiki](/oss/openwiki/customize)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/providers.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
