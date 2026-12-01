---
title: Providers and models
titleZh: 提供商与模型
source: https://docs.langchain.com/oss/python/concepts/providers-and-models
status: translated
descriptionZh: 通过统一的 LangChain API 访问不同提供商的模型。
---

# 提供商与模型

LangChain 提供一套统一 API，可使用任意受支持提供商的模型。安装提供商软件包，选择模型名称即可开始构建应用。无论使用 OpenAI、Anthropic、Google 还是其他受支持的提供商，应用代码都可以保持一致。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    subgraph "Your code"
        A["LangChain API<br/>(invoke, stream, bind_tools)"]
    end

    subgraph "Providers"
        B["OpenAI"]
        C["Anthropic"]
        D["Google"]
        E["AWS Bedrock"]
        F["...and more"]
    end

    A --> B
    A --> C
    A --> D
    A --> E
    A --> F

    classDef code fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef provider fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33

    class A code
    class B,C,D,E,F provider
```

图中，应用代码统一调用 LangChain 的 `invoke`、`stream` 和 `bind_tools`，由接口连接 OpenAI、Anthropic、Google、AWS Bedrock 等提供商。

## 一套 API，访问不同模型 {#one-api-for-any-model}

LangChain 中的聊天模型，无论来自哪个提供商，都实现同一套接口。因此，你可以：

- **更换提供商**而不重写应用逻辑。
- **对照比较模型**，并运行相同的代码。
- 跨提供商使用[工具调用](/oss/python/langchain/tools)、[结构化输出](/oss/python/langchain/structured-output)和[流式输出](/oss/python/langchain/streaming)等**高级功能**。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

openai_model = init_chat_model("openai:gpt-6.1-sol")
anthropic_model = init_chat_model("anthropic:claude-opus-4-8")
google_model = init_chat_model("google-genai:gemini-3.1-pro-preview")

for model in [openai_model, anthropic_model, google_model]:
    response = model.invoke("Explain quantum computing in one sentence.")
    print(response.text)
```

## 什么是提供商？ {#what-is-a-provider}

**提供商**是托管 AI 模型并通过 API 提供访问的公司或平台，例如 OpenAI、Anthropic、Google 和 AWS Bedrock。

在 LangChain 中，每个提供商都有专用的**集成包**（如 `langchain-openai`、`langchain-anthropic`），为其模型实现标准 LangChain 接口。这样可以：

- 为每个提供商使用具备独立的版本与依赖管理的**专用软件包**。
- 在有需要时使用**提供商特有功能**，例如 OpenAI 的 Responses API 或 Anthropic 的扩展思考。
- 通过环境变量**自动处理 API 密钥**。

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langchain-openai       # For OpenAI models
uv add langchain-anthropic    # For Anthropic models
uv add langchain-google-genai # For Google models
```

完整的提供商软件包列表见[集成页面](/oss/python/integrations/providers/overview)。

## 查找模型名称 {#find-model-names}

每个提供商支持一组特定的模型名称。初始化聊天模型时，可用以下两种方式指定模型：

```python Provider prefix format theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model("openai:gpt-6.1-sol")
```

```python Direct class instantiation theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="gpt-6.1-sol")
```

使用 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 并传入 `provider:model` 格式时，LangChain 会确定提供商，并加载相应的集成包。如果模型名称不会引起歧义，也可以省略提供商前缀，例如 `"gpt-6.1-sol"` 会解析到 OpenAI。

请在提供商自己的文档中查找可用模型名称。以下是一些常见提供商：

| 提供商 | 在哪里查找模型名称 |
| :--- | :--- |
| [OpenAI](/oss/python/integrations/providers/openai) | [OpenAI 模型页面](https://platform.openai.com/docs/models) |
| [Anthropic](/oss/python/integrations/providers/anthropic) | [Anthropic 模型页面](https://docs.anthropic.com/en/docs/about-claude/models) |
| [Google](/oss/python/integrations/providers/google) | [Google AI 模型页面](https://ai.google.dev/gemini-api/docs/models) |
| [AWS Bedrock](/oss/python/integrations/providers/aws) | [Bedrock 支持的模型](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) |
| [Ollama](/oss/python/integrations/providers/ollama) | [Ollama 模型库](https://ollama.com/library) |
| [Groq](/oss/python/integrations/providers/groq) | [Groq 支持的模型](https://console.groq.com/docs/models) |

## 立即使用新模型 {#use-new-models-immediately}

LangChain 提供商软件包会把模型名称直接传给提供商 API，因此提供商一旦发布新模型，就可以传入新名称使用，不用更新 LangChain：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model = init_chat_model("google_genai:gemini-mythos")
```

前提是提供商软件包的版本支持该模型所需的 API 版本。多数模型发布向后兼容，不需要更新软件包。

## 模型能力 {#model-capabilities}

不同提供商和模型支持的功能不同。聊天模型集成及其能力列表见[聊天模型集成页面](/oss/python/integrations/chat)。

## 路由器和代理 {#routers-and-proxies}

**路由器**也称代理或网关，通过同一套 API 和凭据访问多个提供商的模型。它们可简化计费、让你不用更换集成便能切换模型，并提供自动回退和负载均衡等功能。

| 提供商 | 集成 | 说明 |
| :--- | :--- | :--- |
| [OpenRouter](https://openrouter.ai/) | [`ChatOpenRouter`](/oss/python/integrations/chat/openrouter) | 统一访问 OpenAI、Anthropic、Google、Meta 等厂商的模型。 |
| [LiteLLM](https://www.litellm.ai/) | [`ChatLiteLLM`](/oss/python/integrations/chat/litellm) | 为 100 多个提供商提供统一接口，支持路由、回退和费用跟踪。 |

以下情况适合使用路由器：

- 用同一个 API 密钥和计费账户**访问多个提供商**。
- **动态切换模型**，不必管理多家提供商的凭据。
- **设置备用模型**，让主模型失败时自动改用另一个模型重试。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model("openrouter:anthropic/claude-sonnet-4-6")
response = model.invoke("Hello!")
```

## OpenAI 兼容端点 {#openai-compatible-endpoints}

很多提供商提供与 OpenAI [Chat Completions API](https://platform.openai.com/docs/api-reference/chat) 兼容的端点。你可以为 [`ChatOpenAI`](/oss/python/integrations/chat/openai) 配置自定义 `base_url` 来连接它们：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    base_url="https://your-provider.com/v1",
    api_key="your-api-key",
    model="provider-model-name",
)
```

> [!WARNING]
>
> `ChatOpenAI` 仅面向 [OpenAI 官方 API 规范](https://github.com/openai/openai-openapi)。它不会提取或保留第三方提供商的非标准响应字段。若需要非标准功能，请使用专用的提供商软件包或路由器。

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="模型指南" href="/oss/python/langchain/models">
学习调用模型、流式输出、批处理和工具调用等用法。
</Card>
<Card title="聊天模型集成" href="/oss/python/integrations/chat">
浏览所有聊天模型集成，以及各自支持的能力。
</Card>
<Card title="所有提供商" href="/oss/python/integrations/providers/overview">
查看完整的提供商软件包和集成列表。
</Card>
<Card title="智能体" href="/oss/python/langchain/agents">
构建以模型为推理能力的智能体。
</Card>
</CardGroup>

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/concepts/providers-and-models.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
