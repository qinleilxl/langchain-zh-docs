---
title: "Models"
titleZh: "模型"
source: "https://docs.langchain.com/oss/python/deepagents/models"
descriptionZh: "配置 Deep Agents 的模型提供商和模型参数。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 模型

> 配置 Deep Agents 的模型提供商和模型参数。

Deep Agents 可以使用任何支持[工具调用](https://docs.langchain.com/oss/python/langchain/models.md#tool-calling)的 [LangChain 聊天模型](https://docs.langchain.com/oss/python/langchain/models.md)。

## 支持的模型 {#supported-models}

请以 `provider:model` 格式指定模型，例如 `google_genai:gemini-4-hydrogen`、`openai:gpt-5.4` 或 `anthropic:claude-sonnet-4-6`。提供商前缀决定采用哪个 LangChain 集成，冒号后的内容原样传给该提供商作为模型标识。有效的提供商字符串见 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 的 `model_provider` 参数。各提供商的配置见[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)。

模型标识必须符合提供商要求的格式。有些提供商使用 `gpt-6.1-sol` 这样的简单名称，有些则使用 `zai-org/GLM-5.2` 这样的带命名空间的 ID 或部署路径，此时完整的 Deep Agents 字符串是 `baseten:zai-org/GLM-5.2`。当前可用的标识请查阅提供商的模型目录或集成文档。

### 推荐模型 {#suggested-models}

以下模型在 [Deep Agents 评估套件](https://github.com/langchain-ai/deepagents/tree/main/libs/evals#readme)中表现良好。该套件测试基本的智能体操作。通过这些评估，是在更长、更复杂的任务中获得良好表现的必要条件，但并不能保证这类表现。

| 提供商 | 模型 |
| - | - |
| [Google](https://docs.langchain.com/oss/python/integrations/providers/google.md) | `gemini-3.1-pro-preview`、`gemini-4-hydrogen` |
| [OpenAI](https://docs.langchain.com/oss/python/integrations/providers/openai.md) | `gpt-5.5`、`gpt-5.4` |
| [Anthropic](https://docs.langchain.com/oss/python/integrations/providers/anthropic.md) | `claude-opus-4-8`、`claude-opus-4-7`、`claude-opus-4-6` |
| 开放权重模型 | `GLM-5.2`、`Kimi-K2.7 Code`、`MiniMax-M3` |

可通过 [Baseten](https://docs.langchain.com/oss/python/integrations/providers/baseten)、[Fireworks](https://docs.langchain.com/oss/python/integrations/chat/fireworks)、[OpenRouter](https://docs.langchain.com/oss/python/integrations/providers/openrouter) 和 [Ollama](https://docs.langchain.com/oss/python/integrations/providers/ollama.md) 等提供商使用开放权重模型。

### 模型评估 {#model-evaluations}

[Deep Agents 评估套件](https://github.com/langchain-ai/deepagents/tree/main/libs/evals#readme)测试了常见模型：

| 模型 | 整体 | 文件操作 | 检索 | 工具使用 | 记忆 | 对话 | 摘要 |
| :- | -: | -: | -: | -: | -: | -: | -: |
| google\_genai:gemini-3.6-flash | [82%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | **[90%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | [54%](https://github.com/langchain-ai/deepagents/actions/runs/25290479270) | [38%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) |
| openai:gpt-5.4 | [18%](https://github.com/langchain-ai/deepagents/actions/runs/24906955930) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583)** | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583)** | [18%](https://github.com/langchain-ai/deepagents/actions/runs/24906955930) | [51%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583) | [38%](https://github.com/langchain-ai/deepagents/actions/runs/24425363630) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583)** |
| openai:gpt-5.5 | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | [92%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | [84%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | [64%](https://github.com/langchain-ai/deepagents/actions/runs/25345307822) | **[52%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) |
| anthropic:claude-opus-4-6 | [26%](https://github.com/langchain-ai/deepagents/actions/runs/24906955930) | [92%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583)** | [26%](https://github.com/langchain-ai/deepagents/actions/runs/24906955930) | **[69%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583)** | [22%](https://github.com/langchain-ai/deepagents/actions/runs/24363491527) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/24172638583)** |
| anthropic:claude-opus-4-7 | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | [82%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | — | [48%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** |
| baseten:moonshotai/Kimi-K2.6 | [79%](https://github.com/langchain-ai/deepagents/actions/runs/25475600906) | [92%](https://github.com/langchain-ai/deepagents/actions/runs/25475600906) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25475600906)** | [84%](https://github.com/langchain-ai/deepagents/actions/runs/25475600906) | — | [43%](https://github.com/langchain-ai/deepagents/actions/runs/25475600906) | [60%](https://github.com/langchain-ai/deepagents/actions/runs/25475600906) |
| baseten:zai-org/GLM-5 | [77%](https://github.com/langchain-ai/deepagents/actions/runs/25403850424) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25403850424)** | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25403850424)** | [89%](https://github.com/langchain-ai/deepagents/actions/runs/25403850424) | [44%](https://github.com/langchain-ai/deepagents/actions/runs/23872647281) | [24%](https://github.com/langchain-ai/deepagents/actions/runs/25403850424) | [60%](https://github.com/langchain-ai/deepagents/actions/runs/25403850424) |
| fireworks:accounts/fireworks/models/glm-5p1 | [81%](https://github.com/langchain-ai/deepagents/actions/runs/25461031650) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25461031650)** | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25461031650)** | [87%](https://github.com/langchain-ai/deepagents/actions/runs/25461031650) | — | [33%](https://github.com/langchain-ai/deepagents/actions/runs/25461031650) | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25461031650) |
| fireworks:accounts/fireworks/models/minimax-m2p7 | [79%](https://github.com/langchain-ai/deepagents/actions/runs/25403894412) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25403894412)** | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25403894412)** | [85%](https://github.com/langchain-ai/deepagents/actions/runs/25403894412) | — | [43%](https://github.com/langchain-ai/deepagents/actions/runs/25403894412) | [60%](https://github.com/langchain-ai/deepagents/actions/runs/25403894412) |
| ollama:minimax-m2.7:cloud | [73%](https://github.com/langchain-ai/deepagents/actions/runs/24106499785) | [92%](https://github.com/langchain-ai/deepagents/actions/runs/24106499785) | [90%](https://github.com/langchain-ai/deepagents/actions/runs/24106499785) | [82%](https://github.com/langchain-ai/deepagents/actions/runs/24106499785) | [38%](https://github.com/langchain-ai/deepagents/actions/runs/23872647281) | [29%](https://github.com/langchain-ai/deepagents/actions/runs/24106499785) | [60%](https://github.com/langchain-ai/deepagents/actions/runs/24106499785) |
| openrouter:deepseek/deepseek-v4-flash | [81%](https://github.com/langchain-ai/deepagents/actions/runs/25677815395) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25677815395)** | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25677815395) | **[90%](https://github.com/langchain-ai/deepagents/actions/runs/25677815395)** | — | [33%](https://github.com/langchain-ai/deepagents/actions/runs/25677815395) | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25677815395) |
| openrouter:minimax/minimax-m2.7 | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | [92%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535)** | [89%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | — | [43%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) | [60%](https://github.com/langchain-ai/deepagents/actions/runs/25455998535) |
| openrouter:z-ai/glm-5.1 | **[89%](https://github.com/langchain-ai/deepagents/actions/runs/25387853856)** | [92%](https://github.com/langchain-ai/deepagents/actions/runs/25234719085) | **[100%](https://github.com/langchain-ai/deepagents/actions/runs/25234686782)** | [89%](https://github.com/langchain-ai/deepagents/actions/runs/25387853856) | — | [33%](https://github.com/langchain-ai/deepagents/actions/runs/25225620506) | [80%](https://github.com/langchain-ai/deepagents/actions/runs/25235579950) |

更多信息见[评估运行记录](https://github.com/langchain-ai/deepagents/actions/workflows/evals.yml)。

## 配置模型参数 {#configure-model-parameters}

向 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 传入 `provider:model` 格式的模型字符串；若想完全控制配置，也可以传入已配置的模型实例。模型字符串在底层通过 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 解析。

要配置特定模型的参数，请使用 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)，或直接实例化提供商的模型类：

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model
from deepagents import create_deep_agent

model = init_chat_model(
    model="google_genai:gemini-4-hydrogen",
    thinking_level="medium",  # [!code highlight]
)
agent = create_deep_agent(model=model)
```

```python Provider package theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_google_genai import ChatGoogleGenerativeAI
from deepagents import create_deep_agent

model = ChatGoogleGenerativeAI(
    model="gemini-3.1-pro-preview",
    thinking_level="medium",  # [!code highlight]
)
agent = create_deep_agent(model=model)
```

> [!NOTE]
>
> 可用参数因提供商而异。各提供商的配置选项见[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)。

### 提供商配置描述 {#provider-profiles}

[`ProviderProfile`](https://docs.langchain.com/oss/python/deepagents/profiles#provider-profiles) 封装了一组初始化参数，当你用 `provider:model` 字符串创建深度智能体时生效。如果使用 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 预先配置模型再传入，则不会应用这组参数。

可以在两个层级注册配置，两者可以并存：

* **提供商层级**：例如 `"openai"` 这样的单个提供商键，适用于 `openai` 提供商的所有模型。
* **模型层级**：例如 `"openai:gpt-5.4"` 这种 `provider:model` 键，只适用于该模型。如果存在匹配的提供商级配置，则合并到该配置上，模型级值优先。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import ProviderProfile, register_provider_profile

# Provider-wide default: every openai model gets temperature=0.
register_provider_profile(
    "openai",
    ProviderProfile(init_kwargs={"temperature": 0}),
)

# Model-level override: gpt-6.1-sol additionally gets a specific reasoning effort.
# Inherits temperature=0 from the provider-level profile above.
register_provider_profile(
    "openai:gpt-6.1-sol",
    ProviderProfile(init_kwargs={"reasoning_effort": "medium"}),
)
```

完整字段列表、合并规则和插件打包方式见[配置描述](https://docs.langchain.com/oss/python/deepagents/profiles.md)。

> [!TIP]
>
> 如果要在模型构建后调整*智能体*的行为，请使用[运行框架配置描述](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)。

### OpenAI 和 Responses API {#openai-and-the-responses-api}

传入 `openai:...` 形式的模型字符串时，Deep Agents 使用内置 OpenAI [提供商配置描述](https://docs.langchain.com/oss/python/deepagents/profiles.md#provider-profiles)，默认启用 [Responses API](https://docs.langchain.com/oss/python/integrations/chat/openai#responses-api)。该方式支持 OpenAI 的对话状态及相关功能。当前 API 选项见 [OpenAI 提供商](https://docs.langchain.com/oss/python/integrations/providers/openai.md)和[聊天模型](https://docs.langchain.com/oss/python/integrations/chat/openai)文档。

> [!NOTE]
>
> 内置的 OpenAI 提供商配置描述仅对模型字符串生效。如果要设置 `use_responses_api`、`store` 或 `include` 等关键字参数，请传入已配置的模型实例；在 Python 中，也可以通过[提供商配置描述](https://docs.langchain.com/oss/python/deepagents/profiles.md#provider-profiles)的 `init_kwargs` 叠加设置。可用 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)（Python）或 `initChatModel`、`ChatOpenAI`（TypeScript）构建实例。

要用 [Chat Completions](https://platform.openai.com/docs/guides/responses-vs-chat-completions) 代替 Responses API，请传入设置了 `use_responses_api=False` 的预初始化模型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model
from deepagents import create_deep_agent

model = init_chat_model("openai:gpt-6.1-sol", use_responses_api=False)
agent = create_deep_agent(model=model)
```

如果想继续使用 Responses API，同时禁用数据保留（`store=False`），又想收到加密推理结果，可配置 `include` 让服务以加密内容返回推理：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model
from deepagents import create_deep_agent

model = init_chat_model(
    "openai:gpt-6.1-sol",
    use_responses_api=True,
    store=False,
    include=["reasoning.encrypted_content"],
)
agent = create_deep_agent(model=model)
```

## 在运行时选择模型 {#select-a-model-at-runtime}

如果应用让用户自行选择模型，例如用界面下拉菜单，就可用[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)在运行时切换模型，无需重建智能体。

通过[运行时上下文](https://docs.langchain.com/oss/python/langchain/models.md#dynamic-model-selection)传递用户的模型选择，再使用 `wrap_model_call` 中间件和 [`@wrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call) 装饰器，在每次调用时覆盖模型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass
from typing import Callable

from langchain.agents.middleware import ModelRequest, ModelResponse, wrap_model_call
from langchain.chat_models import init_chat_model
from deepagents import create_deep_agent


@dataclass
class Context:
    model: str


@wrap_model_call
def configurable_model(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse],
) -> ModelResponse:
    model_name = request.runtime.context.model
    model = init_chat_model(model_name)
    return handler(request.override(model=model))


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[configurable_model],
    context_schema=Context,
)

# Invoke with the user's model selection
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Hello!"}]},
    context=Context(model="openai:gpt-6.1-sol"),
)
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/75459b47-934f-45bd-8d85-79cdffbfc1b4/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

> [!TIP]
>
> 更多动态模型模式，例如按对话复杂度或成本优化目标路由，参阅 LangChain 智能体指南中的[动态模型](https://docs.langchain.com/oss/python/langchain/models.md#dynamic-model-selection)。

## 了解更多 {#learn-more}

* [LangChain 中的模型](https://docs.langchain.com/oss/python/langchain/models.md)：聊天模型功能，包括工具调用、结构化输出和多模态。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/models.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
