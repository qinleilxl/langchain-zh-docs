---
title: "Customize Deep Agents"
titleZh: "自定义 Deep Agents"
source: "https://docs.langchain.com/oss/python/deepagents/customization"
descriptionZh: "了解如何通过系统提示词、工具、子智能体等自定义 Deep Agents。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 自定义 Deep Agents

> 了解如何通过系统提示词、工具、子智能体等自定义 Deep Agents。

围绕你的目标搭建智能体框架。`create_deep_agent` 提供了可用于生产的基础：你可以接入自己的数据、调整智能体的行为，并添加场景所需的能力。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    system_prompt="You are a helpful assistant.",
    tools=[search, fetch_url],
    memory=["./AGENTS.md"],
    skills=["./skills/"],
)
```

| 参数 | 用途 |
| - | - |
| [`model=`](#model) | 指定使用的模型 |
| [`system_prompt=`](#system-prompt) | 为智能体提供自定义指令 |
| [`tools=`](#tools) | 指定智能体可以调用的领域工具 |
| [`memory=`](#memory) | 指定启动时加载的 AGENTS.md 文件 |
| [`skills=`](#skills) | 指定按需加载知识的技能目录 |
| [`backend=`](#backends) | 指定文件系统后端（默认为 StateBackend） |
| [`permissions=`](https://docs.langchain.com/oss/python/deepagents/permissions) | 为文件系统设置路径级访问控制 |
| [`subagents=`](#subagents) | 指定接收委派任务的自定义子智能体 |
| [`middleware=`](#middleware) | 将额外中间件合并到 [Deep Agents 中间件栈](#deep-agents-stack)。实例的 `.name` 与内置中间件同名时会原位替换；否则排在最后一个核心中间件之后、配置文件额外中间件、提示词缓存和记忆之前 |
| [`interrupt_on=`](#human-in-the-loop) | 在工具调用前暂停，等待人工审批 |
| [`response_format=`](#structured-output) | 指定结构化输出的模式 |
| [`state_schema=`](https://docs.langchain.com/oss/python/deepagents/context-engineering#custom-state-schema) | 指定自定义图状态模式 |
| [`context_schema=`](https://docs.langchain.com/oss/python/deepagents/context-engineering#runtime-context) | 指定每次运行的上下文模式（用户 ID、API 密钥、功能开关等） |
| [配置文件](#profiles) | 将各模型的默认设置封装为可复用的配置 |

> [accordion] 完整函数签名
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> create_deep_agent(
>     model: str | BaseChatModel | None = None,
>     tools: Sequence[BaseTool | Callable | dict[str, Any]] | None = None,
>     *,
>     system_prompt: str | SystemMessage | None = None,
>     middleware: Sequence[AgentMiddleware[StateT_co, ContextT]] = (),
>     subagents: Sequence[SubAgent | CompiledSubAgent | AsyncSubAgent] | None = None,
>     skills: list[str] | None = None,
>     memory: list[str] | None = None,
>     permissions: list[FilesystemPermission] | None = None,
>     backend: BackendProtocol | None = None,
>     interrupt_on: dict[str, bool | InterruptOnConfig] | None = None,
>     response_format: ResponseFormat[ResponseT] | type[ResponseT] | dict[str, Any] | None = None,
>     state_schema: type[DeepAgentState] | None = None,
>     context_schema: type[ContextT] | None = None,
>     checkpointer: Checkpointer | None = None,
>     store: BaseStore | None = None,
>     debug: bool = False,
>     name: str | None = None,
>     cache: BaseCache | None = None
> ) -> CompiledStateGraph[AgentState[ResponseT], ContextT, InputAgentState, OutputAgentState[ResponseT]]
> ```

有关完整参数列表，请参阅 [`create_deep_agent` API 参考](https://reference.langchain.com/python/deepagents/graph/create_deep_agent)。如果希望从零组装完全自定义的智能体框架，请参阅[配置智能体框架](https://docs.langchain.com/oss/python/langchain/agents.md#configure-the-harness)，或按照[从零构建深度智能体](https://docs.langchain.com/oss/python/langchain/deep-agent-from-scratch.md)指南逐步操作。

> [!TIP]
>
> 随着你添加工具、子智能体和后端，可以借助 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-customization) 追踪这些组件如何协同工作。请按[可观测性快速入门](https://docs.langchain.com/langsmith/observability-quickstart.md)完成设置。
>
> 我们也建议配置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)。它会监控追踪记录、发现问题并提出修复建议。

## 模型 {#model}

向 `model` 参数传入 `provider:model` 格式的字符串，或已初始化的模型实例。所有提供商见[支持的模型](https://docs.langchain.com/oss/python/deepagents/models.md#supported-models)，经过测试的推荐模型见[建议使用的模型](https://docs.langchain.com/oss/python/deepagents/models.md#suggested-models)。

> [!TIP]
>
> 使用 `provider:model` 格式（例如 `openai:gpt-6.1-sol`）可快速切换模型。

> [tab] OpenAI
>
> 👉 阅读 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openai/)
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[openai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[openai]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from deepagents import create_deep_agent
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> agent = create_deep_agent(model="openai:gpt-6.1-sol")
> # this calls init_chat_model for the specified model with default parameters
> # to use specific model parameters, use init_chat_model directly
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
> from deepagents import create_deep_agent
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> model = init_chat_model(model="openai:gpt-6.1-sol")
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openai import ChatOpenAI
> from deepagents import create_deep_agent
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> model = ChatOpenAI(model="gpt-6.1-sol")
> agent = create_deep_agent(model=model)
> ```

> [tab] Anthropic
>
> 👉 阅读 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic/)
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[anthropic]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[anthropic]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from deepagents import create_deep_agent
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> agent = create_deep_agent(model="anthropic:claude-sonnet-4-6")
> # this calls init_chat_model for the specified model with default parameters
> # to use specific model parameters, use init_chat_model directly
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
> from deepagents import create_deep_agent
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> model = init_chat_model(model="claude-sonnet-4-6")
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_anthropic import ChatAnthropic
> from deepagents import create_deep_agent
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> model = ChatAnthropic(model="claude-sonnet-4-6")
> agent = create_deep_agent(model=model)
> ```

> [tab] Azure
>
> 👉 阅读 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/azure_chat_openai/)
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[openai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[openai]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from deepagents import create_deep_agent
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> agent = create_deep_agent(model="azure_openai:gpt-6.1-sol")
> # this calls init_chat_model for the specified model with default parameters
> # to use specific model parameters, use init_chat_model directly
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
> from deepagents import create_deep_agent
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> model = init_chat_model(
>     model="azure_openai:gpt-6.1-sol",
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
> )
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openai import AzureChatOpenAI
> from deepagents import create_deep_agent
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> model = AzureChatOpenAI(
>     model="gpt-6.1-sol",
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
> )
> agent = create_deep_agent(model=model)
> ```

> [tab] Google Gemini
>
> 👉 阅读 [Google GenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai/)
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[google-genai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[google-genai]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from deepagents import create_deep_agent
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> agent = create_deep_agent(model="google_genai:gemini-4-hydrogen")
> # this calls init_chat_model for the specified model with default parameters
> # to use specific model parameters, use init_chat_model directly
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
> from deepagents import create_deep_agent
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> model = init_chat_model(model="google_genai:gemini-4-hydrogen")
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_google_genai import ChatGoogleGenerativeAI
> from deepagents import create_deep_agent
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")
> agent = create_deep_agent(model=model)
> ```

> [tab] AWS Bedrock
>
> 👉 阅读 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/bedrock/)
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[aws]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[aws]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> # Follow the steps here to configure your credentials:
> # https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> agent = create_deep_agent(
>     model="anthropic.claude-sonnet-4-6",
>     model_provider="bedrock_converse",
> )
> # this calls init_chat_model for the specified model with default parameters
> # to use specific model parameters, use init_chat_model directly
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.chat_models import init_chat_model
> from deepagents import create_deep_agent
>
> # Follow the steps here to configure your credentials:
> # https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> model = init_chat_model(
>     model="anthropic.claude-sonnet-4-6",
>     model_provider="bedrock_converse",
> )
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_aws import ChatBedrock
> from deepagents import create_deep_agent
>
> # Follow the steps here to configure your credentials:
> # https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> model = ChatBedrock(model="anthropic.claude-sonnet-4-6")
> agent = create_deep_agent(model=model)
> ```

> [tab] HuggingFace
>
> 👉 阅读 [HuggingFace 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/huggingface/)
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[huggingface]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[huggingface]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from deepagents import create_deep_agent
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> agent = create_deep_agent(
>     model="microsoft/Phi-3-mini-4k-instruct",
>     model_provider="huggingface",
>     temperature=0.7,
>     max_tokens=1024,
> )
> # this calls init_chat_model for the specified model with default parameters
> # to use specific model parameters, use init_chat_model directly
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
> from deepagents import create_deep_agent
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> model = init_chat_model(
>     model="microsoft/Phi-3-mini-4k-instruct",
>     model_provider="huggingface",
>     temperature=0.7,
>     max_tokens=1024,
> )
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint
> from deepagents import create_deep_agent
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> llm = HuggingFaceEndpoint(
>     repo_id="microsoft/Phi-3-mini-4k-instruct",
>     temperature=0.7,
>     max_length=1024,
> )
> model = ChatHuggingFace(llm=llm)
> agent = create_deep_agent(model=model)
> ```

> [tab] 其他
>
> 传入任意[受支持的模型字符串](https://docs.langchain.com/oss/python/deepagents/models.md#supported-models)，或已初始化的模型实例。例如：
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[deepseek]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[deepseek]"
> ```
>
> ```python default parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(model="provider:model-name")
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain.chat_models import init_chat_model
>
> model = init_chat_model("provider:model-name")
> agent = create_deep_agent(model=model)
> ```
>
> ```python model class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_<provider> import Chat<Provider>
> # from langchain_deepseek import ChatDeepSeek
>
> from deepagents import create_deep_agent
>
> model = Chat<Provider>(model="model-name")
> # model = ChatDeepSeek(model="deepseek-v4-pro")
>
> agent = create_deep_agent(model=model)
> ```

> [!TIP]
>
> 遇到暂时性的 API 错误时，聊天模型会自动重试，并采用指数退避。有关 `max_retries` 和 `timeout` 的默认值、限制和调整示例，请参见 LangChain [模型](https://docs.langchain.com/oss/python/langchain/models.md#connection-resilience)页面。

## 工具 {#tools}

除了管理文件、启动子智能体的[内置工具](https://docs.langchain.com/oss/python/deepagents/overview.md#execution-environment)，还可以提供自定义工具：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[internet_search],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[internet_search],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[internet_search],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[internet_search],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[internet_search],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[internet_search],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal
from tavily import TavilyClient
from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    tools=[internet_search],
)
```

### MCP 工具 {#mcp-tools}

> [!TIP]
>
> Deep Agents 完全支持[模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)工具。你可以从任意 MCP 服务器加载工具，例如数据库、API 或文件系统，再将这些工具直接传给 `create_deep_agent`。

安装带有 `mcp` 可选依赖的 LangChain，即可连接 MCP 服务器：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install "langchain[mcp]"
```

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="google_genai:gemini-4-hydrogen",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="openai:gpt-6.1-sol",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="anthropic:claude-sonnet-5",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="openrouter:z-ai/glm-5.2",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="fireworks:accounts/fireworks/models/glm-5p2",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="baseten:zai-org/GLM-5.2",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

from deepagents import create_deep_agent
from langchain.mcp import MCPAdapter


async def main():
    config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools()
        agent = create_deep_agent(
            model="ollama:north-mini-code-1.0",
            tools=tools,
        )
        await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "Use the MCP server to help me."}
                ]
            },
            config={"configurable": {"thread_id": "1"}},
        )
```

有关 stdio 服务器、OAuth 身份验证、工具筛选和有状态会话等配置，请参阅完整的 [MCP 指南](https://docs.langchain.com/oss/python/langchain/mcp.md)。

## 系统提示词 {#system-prompt}

通过 `system_prompt=` 向智能体提供你自己的指令：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    system_prompt=research_instructions,
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    system_prompt=research_instructions,
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    system_prompt=research_instructions,
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    system_prompt=research_instructions,
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    system_prompt=research_instructions,
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    system_prompt=research_instructions,
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_instructions = """\
You are an expert researcher. Your job is to conduct \
thorough research, and then write a polished report. \
"""

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    system_prompt=research_instructions,
)
```

> [!NOTE]
>
> 除了字符串，主智能体还接受带有结构化[内容块](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)的 [`SystemMessage`](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)；Deep Agents 会保留这些内容块（[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)字典定义中的提示词仍须是字符串）。

> [accordion] 子智能体提示词
>
> 声明式[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)会根据自身模型确定适用的配置覆盖项，再将解析后的 `base_system_prompt` 和 `system_prompt_suffix` 应用于编写好的 `system_prompt`。如果配置文件只指定 `system_prompt_suffix`（内置 Anthropic 和 OpenAI 配置通常如此），则将后缀追加到原提示词；如果设置了 `base_system_prompt`，则整体替换原提示词。

> [accordion] 通用子智能体提示词
>
> 自动添加的[通用子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#the-general-purpose-subagent)按以下优先顺序确定基础提示词：**`general_purpose_subagent.system_prompt`（已设置时）→ `HarnessProfile.base_system_prompt`（已设置时）→ SDK 的通用子智能体默认提示词**。随后再追加配置文件的提示词后缀。两个覆盖字段同时设置时，专门用于通用子智能体的字段优先，因此后者不会被悄悄忽略：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import (
>     GeneralPurposeSubagentProfile,
>     HarnessProfile,
>     register_harness_profile,
> )
>
> register_harness_profile(
>     "anthropic",
>     HarnessProfile(
>         base_system_prompt="You are ACME's support orchestrator.",  # main agent
>         general_purpose_subagent=GeneralPurposeSubagentProfile(
>             system_prompt="You are a research subagent. Cite sources.",  # GP subagent
>         ),
>         system_prompt_suffix="Always think step by step.",
>     ),
> )
> ```
>
> | 对象 | 最终使用的系统提示词 |
> | - | - |
> | 主智能体 | `"You are ACME's support orchestrator." + SUFFIX` |
> | 通用子智能体 | `"You are a research subagent. Cite sources." + SUFFIX` |

## 中间件 {#middleware}

Deep Agents 支持各种[中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview.md)，包括下文列出的内置中间件、LangChain 提供的预构建中间件、特定提供商的中间件，以及你自己编写的中间件。

通过 `create_deep_agent` 的 `middleware` 参数传入中间件。合并到 [Deep Agents 中间件栈](#deep-agents-stack)时，框架会根据实例的 `.name` 与内置中间件进行匹配。匹配的实例会原位替换对应的内置中间件，未匹配的实例会插入 [`PatchToolCallsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware) 之后。参见[覆盖默认中间件实例](#override-a-default-middleware-instance)。

### Deep Agents 中间件栈 {#deep-agents-stack}

`create_deep_agent` 按固定顺序构建中间件栈。[基础栈](#bare-stack)是只传入模型时得到的中间件栈。[完整栈](#full-stack)列出了所有中间件的组装顺序，包括仅在传入可选参数或由适用的[框架配置文件](https://docs.langchain.com/oss/python/deepagents/profiles.md)提供时才出现的位置。

#### 基础栈 {#bare-stack}

当只传入 `model`、未传入其他可选参数时，主智能体通常包含：

1. [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware)
2. [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware)（会自动添加[通用子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#default-subagent)，除非框架配置文件禁用了它）
3. [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)
4. [`PatchToolCallsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware)
5. **提示词缓存**中间件（始终注册；遇到不支持的模型时不执行任何操作）
6. **框架配置文件提供的额外中间件**（如果适用的模型配置文件定义了这些中间件）
7. [`UnsupportedContentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware)
8. [`ModelRefusalMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware)
9. **排除工具的筛选器**（如果适用的模型配置文件定义了要排除的工具）

#### 完整栈 {#full-stack}

按执行顺序排列：

1. [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware)：负责读取、写入、浏览目录等文件系统操作。传入 `permissions` 时，文件系统权限检查也会在此处应用，因此能检查智能体可能调用的每个工具。

2. [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware)：仅在至少有一个同步子智能体时启用。负责启动和协调子智能体以执行委派任务。[基础栈](#bare-stack)默认包含此项，因为框架会自动添加通用子智能体。要省略它，请禁用通用子智能体，并且不要传入同步 `subagents`。参见[不使用子智能体运行](https://docs.langchain.com/oss/python/deepagents/subagents.md#running-without-subagents)。

3. [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)：对话变长时压缩消息历史，使其保持在上下文限制内（通过 [create\_summarization\_middleware](https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_middleware)）。

4. [`PatchToolCallsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware)：运行在中断后恢复，或收到格式错误的工具调用参数时，修复消息历史中尚未配对的工具调用。它在 Anthropic 提示词缓存以及下方列出的后续中间件**之前**运行。

5. [`AsyncSubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware)：仅在配置异步子智能体时启用。

6. **你传入的中间件**：通过 `middleware` 参数传入的可选中间件会合并在 Patch 中间件之后、其余中间件之前。实例的 `.name` 与内置中间件同名时，会原位替换该项，不会重复添加；未匹配的实例会插入此处。参见[覆盖默认中间件实例](#override-a-default-middleware-instance)。

7. **框架配置文件提供的额外中间件**：如果适用的模型配置文件提供了特定提供商的中间件，则在此处加入。

8. [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware)：仅在传入 `skills` 时启用。它在你传入的中间件之后、紧接着提示词缓存之前运行，因此能看到摘要后的对话以及实际调用的模型。传入名为 `SkillsMiddleware` 的中间件可原位替换它。

9. **提示词缓存**（[`AnthropicPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware) 和 [`BedrockPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-aws/middleware/prompt_caching/BedrockPromptCachingMiddleware)）：两个中间件都始终注册，并在 Patch 中间件和你传入的中间件**之后**运行，让缓存的前缀与实际发送给模型的内容一致。遇到不支持的模型时，两者均不执行任何操作（`unsupported_model_behavior="ignore"`）。因此，Anthropic 中间件用于 Anthropic 模型，Bedrock 中间件用于支持缓存的 AWS Bedrock 模型。

10. [`MemoryMiddleware`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware)：仅在传入 `memory` 时启用。

    > [!NOTE]
    >
    > `MemoryMiddleware` 放在配置文件提供的额外中间件和提示词缓存中间件**之后**，以减少更新注入的记忆导致缓存前缀失效的可能性。`create_deep_agent` 的实现注释也说明了这一顺序的原因。

11. `HumanInTheLoopMiddleware`：仅在传入 `interrupt_on` 时启用。遇到已配置的工具调用时暂停，等待人工审批或输入。

12. [`UnsupportedContentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware)：将请求中不受支持的多模态内容替换为文本占位符。

13. [`ModelRefusalMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware)：模型拒绝时引发 [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)。它在你传入的中间件之后运行，因此如果传入了 [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)，请求会先使用下一个模型重试。有关应对方式，参见[处理模型拒绝](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#handle-a-refusal)。

14. **排除工具的筛选器**：如果框架配置文件列出了要排除的工具，中间件会从智能体的可用工具中移除它们。

> Python 版 Deep Agents 的内置中间件将 `trace_policy` 设为 `TracePolicy(process_inputs=omit_payload)`。因此，LangSmith 在记录生命周期钩子的 span 时会将输入留空，而不是写入完整的智能体状态。钩子输出、模型调用和工具调用仍会被追踪。未设置自身追踪策略的 `langchain` 中间件（如人工审批中间件）不受影响。此行为需要 `deepagents>=0.7.9`。

### 同步子智能体中间件栈 {#synchronous-subagent-stack}

内置的**通用**子智能体和每个声明式同步 `SubAgent` 图，都使用由 `create_deep_agent` 在代码中构建的中间件栈。它与主智能体的大体相同（文件系统、摘要、Patch 中间件、配置文件提供的额外项、技能、Anthropic 和 Bedrock 缓存，以及可选的权限检查），但子智能体图中**没有** [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware)（只有父智能体提供 `task` 工具）。

声明式子智能体设置了 `interrupt_on` 时，该值会传给为它创建智能体的 `create_agent`，以便在指定的工具调用中加入人工审批或输入。

### 预构建中间件 {#prebuilt-middleware}

LangChain 还提供了其他预构建中间件，可用于添加重试、回退或个人身份信息（PII）检测等功能。更多信息见[预构建中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md)。

`deepagents` 库还提供 [`create_summarization_tool_middleware`](https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_tool_middleware)，让智能体能够在适当的时候（例如两个任务之间）触发摘要，而不必按固定的令牌间隔触发。更多信息见[摘要](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#summarization)。

### 特定提供商的中间件 {#provider-specific-middleware}

有关针对特定大语言模型提供商优化的中间件，请参阅[中间件集成](https://docs.langchain.com/oss/python/integrations/middleware.md)。

### 自定义中间件 {#custom-middleware}

可以传入额外的中间件来扩展功能、添加工具，或实现自定义钩子：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import wrap_tool_call
from langchain.tools import tool
from deepagents import create_deep_agent


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


call_count = [0]  # Use list to allow modification in nested function


@wrap_tool_call
def log_tool_calls(request, handler):
    """Intercept and log every tool call - demonstrates cross-cutting concern."""
    call_count[0] += 1
    tool_name = request.name if hasattr(request, "name") else str(request)

    print(f"[Middleware] Tool call #{call_count[0]}: {tool_name}")
    print(f"[Middleware] Arguments: {request.args if hasattr(request, 'args') else 'N/A'}")

    # Execute the tool call
    result = handler(request)

    # Log the result
    print(f"[Middleware] Tool call #{call_count[0]} completed")

    return result


agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    tools=[get_weather],
    middleware=[log_tool_calls],
)
```

> [!WARNING]
>
> **初始化后不要修改实例属性**
>
> 如果需要跨多次钩子调用跟踪数值（例如计数器或累积的数据），请使用图状态。
> 图状态按设计限定在线程范围内，所以并发运行时也可以安全地更新。
>
> **推荐写法：**
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents.middleware import AgentMiddleware
>
>
> class CustomMiddleware(AgentMiddleware):
>     def __init__(self):
>         pass
>
>     def before_agent(self, state, runtime):
>         return {"x": state.get("x", 0) + 1}  # Update graph state instead
> ```
>
> **不推荐的写法：**
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> class CustomMiddlewareBad(AgentMiddleware):
>     def __init__(self):
>         self.x = 1
>
>     def before_agent(self, state, runtime):
>         self.x += 1  # Mutation causes race conditions
> ```
>
> 原地修改数据，例如在 `before_agent` 中修改 `self.x` 或在钩子中更改其他共享值，可能引发难以察觉的错误和竞态条件。因为很多操作会并发运行，包括子智能体、并行工具以及不同线程上的并行调用。
>
> 有关如何用自定义属性扩展状态，参阅[自定义中间件：自定义状态模式](https://docs.langchain.com/oss/python/langchain/middleware/custom.md#custom-state-schema)。
>
> 如果必须在自定义中间件中直接修改数据，请考虑子智能体、并行工具或多次智能体调用同时运行时会发生什么。

### 覆盖默认中间件实例 {#override-a-default-middleware-instance}

> [!NOTE]
>
> 按 `.name` 匹配并覆盖默认中间件需要 `deepagents>=0.7`。

如果传入的中间件实例的 `.name` 与 [Deep Agents 中间件栈](#deep-agents-stack)中的某项（如 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)）匹配，它会原位替换内置实例，而不会追加一个重复的实例。如果 `.name` **不匹配**任何内置项，则不会替换任何实例，而会排在最后一个核心中间件之后、配置文件额外中间件、提示词缓存和记忆之前。完整顺序见[完整栈](#full-stack)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware import SummarizationMiddleware

backend = StateBackend()
model = "openai:gpt-6.1-sol"

custom_summarization = SummarizationMiddleware(
    model=model,
    backend=backend,
    summary_prompt="Your custom summary prompt here.",
)

agent = create_deep_agent(
    model=model,
    middleware=[custom_summarization],  # replaces the default SummarizationMiddleware
)
```

> [!NOTE]
>
> 覆盖会**替换**默认中间件实例，两个实例的设置不会合并。因此，要为替换实例提供它所需的全部设置。对 `FilesystemMiddleware` 来说，这一点尤其重要：若要覆盖此中间件，必须直接向自定义实例传入 `backend`，并在适用时传入 `permissions`，因为它不会继承传给 `create_deep_agent()` 的 `backend=` 和 `permissions=`。要限制智能体可以使用的文件系统工具，请向自定义 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 实例传入 `tools` 允许列表。有关示例，参阅[虚拟文件系统访问](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)中的「限制文件系统工具」。

Deep Agents 自动添加的通用子智能体会继承主智能体对其默认中间件所做的覆盖，但不会一并继承主智能体专用的中间件。

通过 `subagents=` 定义的声明式子智能体不会继承主智能体的中间件自定义设置。若要针对某个子智能体覆盖中间件，请直接在它自己的 [`middleware`](https://docs.langchain.com/oss/python/deepagents/subagents#subagent-dictionary-based) 字段传入覆盖项。该字段按[同步子智能体中间件栈](#synchronous-subagent-stack)匹配，方式与主智能体的 `middleware=` 一致。

#### 示例 {#examples}

> [accordion] 调整摘要的触发时机
>
> 覆盖 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)，自定义 `trigger` 和 `keep` 阈值。这样可以提前或推迟压缩对话历史，并控制每次压缩时保留多少条最近的消息。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.middleware import SummarizationMiddleware
>
> backend = StateBackend()
> model = "anthropic:claude-sonnet-4-6"
>
> agent = create_deep_agent(
>     model=model,
>     middleware=[
>         SummarizationMiddleware(
>             model=model,
>             backend=backend,
>             trigger=("tokens", 100000),  # summarize once the conversation exceeds 100k tokens
>             keep=("messages", 20),  # keep the most recent 20 messages verbatim
>         ),
>     ],
> )
> ```
>
> `trigger` 也接受 `("fraction", ...)`，表示模型上下文窗口的一定比例。传入多个阈值时，只要满足其中任意一个就会触发。完整选项见 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) 参考。

> [accordion] 使用成本更低的模型生成摘要
>
> > [!NOTE]
> >
> > `summarizer` 参数需要 `deepagents>=0.7.26`。
>
> 使用 `summarizer=` 覆盖 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)，可改用其他模型或自定义可调用对象生成摘要。主 `model` 仍用于提供配置并统计令牌数。
>
> 传入模型名称字符串或 `BaseChatModel` 实例时，该模型会按照 `summary_prompt` 生成摘要。传入 `Runnable` 或其他可调用对象时，它会直接生成摘要文本，不使用 `summary_prompt`。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.middleware import SummarizationMiddleware
>
> backend = StateBackend()
> model = "anthropic:claude-sonnet-4-6"
>
> agent = create_deep_agent(
>     model=model,
>     middleware=[
>         SummarizationMiddleware(
>             model=model,  # profile and token counting
>             backend=backend,
>             summarizer="anthropic:claude-haiku-5-5",  # cheaper model writes the summary
>         ),
>     ],
> )
> ```

> [accordion] 修改提示词缓存的有效期
>
> 覆盖 [`AnthropicPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware) 可延长缓存有效期，默认值为 `5m`。这适用于两轮对话间隔较长的智能体。默认的缓存方式见[提示词缓存](https://docs.langchain.com/oss/python/deepagents/overview.md#prompt-caching)。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_anthropic.middleware import AnthropicPromptCachingMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-4-6",
>     middleware=[
>         AnthropicPromptCachingMiddleware(ttl="1h"),  # replaces the default 5m TTL
>     ],
> )
> ```

> [accordion] 限制已启用的文件系统工具
>
> > [!NOTE]
> >
> > `FilesystemMiddleware` 的 `tools` 允许列表需要 `deepagents>=0.7`。
>
> 覆盖 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 并提供 `tools` 允许列表，可以只向模型提供部分文件系统工具，而不是整套默认工具。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.middleware import FilesystemMiddleware
>
> backend = StateBackend()
>
> # Read-only agent: write_file, edit_file, delete, and execute are never shown
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-4-6",
>     backend=backend,
>     middleware=[
>         FilesystemMiddleware(backend=backend, tools=["read_file", "ls", "glob", "grep"]),
>     ],
> )
> ```
>
> 更多信息见[限制文件系统工具](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)。

> [accordion] 自定义技能目录在系统提示词中的呈现方式
>
> 可以用自定义 `system_prompt=` 模板覆盖 [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware)，以控制
> 自动生成的技能目录如何呈现。例如，你可以在目录前后补充上下文、
> 调整各节顺序，或在目录所在的同一内容块中加入技能选择提示（如优先级或类别偏好）。
> 模板必须含有 `{skills_locations}`、
> `{skills_list}` 和 `{skills_load_warnings}` 占位符。中间件会在
> 每轮对话中替换这些占位符，因此添加、
> 重命名或删除技能时，目录会自动保持同步。
>
> 下面的示例将技能选择提示放在技能目录旁：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends.filesystem import FilesystemBackend
> from deepagents.middleware.skills import SkillsMiddleware
>
> backend = FilesystemBackend(root_dir="/path/to/skills")
>
> custom_skills_prompt = """## Skills
>
> Routing hints:
> - For research topics → prefer arxiv-search first
> - For general questions → use web-research
> - For LangGraph documentation → langgraph-docs
>
> {skills_locations}
>
> {skills_list}
>
> {skills_load_warnings}
> """
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-4-6",
>     middleware=[
>         SkillsMiddleware(
>             backend=backend,
>             sources=["/path/to/skills"],
>             system_prompt=custom_skills_prompt,
>         ),
>     ],
> )
> ```
>
> 在这种情况下，无需再向 `create_deep_agent` 传入 `skills=`，因为覆盖实例
> 已经负责 `backend` 和 `sources`。缺少任何占位符（`{skills_locations}`、
> `{skills_list}` 或 `{skills_load_warnings}`）都会在构造时引发 `ValueError`。

> [accordion] 关闭自动生成的技能目录
>
> 使用 `system_prompt=None` 覆盖 [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware) 后，仍可加载技能，
> 但不会再把技能一节追加到系统提示词。
> 技能仍保存在 `state["skills_metadata"]` 中，并且仍可通过文件系统工具访问技能文件。
> 如果你希望手动编写描述（例如一段简短的技能选择提示），
> 可以在 `create_deep_agent(system_prompt=...)` 中
> 仅提供所需的说明，无需使用内置描述。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends.filesystem import FilesystemBackend
> from deepagents.middleware.skills import SkillsMiddleware
>
> backend = FilesystemBackend(root_dir="/path/to/skills")
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-4-6",
>     system_prompt="""You are a research assistant.
>
> Skills (read the SKILL.md file when relevant):
> - /path/to/skills/arxiv-search/SKILL.md — papers
> - /path/to/skills/web-research/SKILL.md — general web lookups
> - /path/to/skills/langgraph-docs/SKILL.md — LangGraph documentation
> """,
>     middleware=[
>         SkillsMiddleware(
>             backend=backend,
>             sources=["/path/to/skills"],
>             system_prompt=None,
>         ),
>     ],
> )
> ```
>
> `create_deep_agent` 的 `system_prompt` 中提到的技能名称、路径和手动编写的提示，
> 都需要由调用方在技能发生变化时自行同步。

### 解释器 {#interpreters}

使用[解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)可添加 `eval` 工具，让 JavaScript 在受限的 QuickJS 运行时中执行。智能体需要通过代码编排工具、批量处理任务、在代码中处理错误或转换结构化数据，但不需要完整的 Shell 环境时，可以使用解释器。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[CodeInterpreterMiddleware()],
)
```

关于设置、以编程方式调用工具、编排子智能体以及相关限制，请参阅[解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)。

## 子智能体 {#subagents}

可以用子智能体隔离细节工作，避免主智能体的上下文因任务细节而膨胀：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal

from deepagents import create_deep_agent
from tavily import TavilyClient

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


research_subagent = {
    "name": "research-agent",
    "description": "Used to research more in depth questions",
    "system_prompt": "You are a great researcher",
    "tools": [internet_search],
    "model": "openai:gpt-6.1-sol",  # Optional override, defaults to main agent model
}
subagents = [research_subagent]

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    subagents=subagents,
)
```

更多信息见[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)。

## 后端 {#backends}

深度智能体可以借助工具，通过虚拟文件系统存储、读取和编辑文件。默认使用 [`StateBackend`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend)。

如果使用[技能](#skills)或[记忆](#memory)，需要在创建智能体之前将所需的技能文件或记忆文件添加到后端。

> [tab] StateBackend
>
> 存储在 `langgraph` 状态中的文件系统后端，作用域为当前线程。
>
> 文件通过检查点存储在同一线程的多轮对话间保留，不跨线程共享。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="google_genai:gemini-4-hydrogen")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=StateBackend(),
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="openai:gpt-6.1-sol")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=StateBackend(),
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="anthropic:claude-sonnet-5")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=StateBackend(),
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="openrouter:z-ai/glm-5.2")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=StateBackend(),
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="fireworks:accounts/fireworks/models/glm-5p2")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=StateBackend(),
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="baseten:zai-org/GLM-5.2")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=StateBackend(),
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
>
> # By default we provide a StateBackend
> agent = create_deep_agent(model="ollama:north-mini-code-1.0")
>
> # Under the hood, it looks like
> agent2 = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=StateBackend(),
> )
> ```

> [tab] FilesystemBackend
>
> 使用本机文件系统。
>
> > [!WARNING]
> >
> > 此后端授予智能体直接读写文件系统的权限。
> > 请谨慎使用，并且仅在合适的环境中启用。
> > 更多信息见 [`FilesystemBackend`](https://docs.langchain.com/oss/python/deepagents/backends#filesystembackend-local-disk)。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=FilesystemBackend(root_dir=".", virtual_mode=True),
> )
> ```
>
> > [!TIP]
> >
> > 用 `CompositeBackend` 封装 `FilesystemBackend`，避免将智能体内部数据（外置保存的工具结果、对话历史）写入项目文件所在的磁盘位置。参见[推荐做法](https://docs.langchain.com/oss/python/deepagents/backends.md#filesystembackend-local-disk)。

> [tab] LocalShellBackend
>
> 可直接在宿主机上执行 Shell 命令的文件系统。除了文件系统工具，还提供 `execute` 工具来运行命令。
>
> > [!WARNING]
> >
> > 此后端授予智能体直接读写宿主机文件系统的权限，**还允许在宿主机上不受限制地执行 Shell 命令**。
> > 请格外谨慎，仅在合适的环境中使用。
> > 更多信息见 [`LocalShellBackend`](https://docs.langchain.com/oss/python/deepagents/backends#localshellbackend-local-shell)。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LocalShellBackend
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
> )
> ```

> [tab] StoreBackend
>
> 提供*跨线程持久化*的长期文件存储。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=StoreBackend(
>         namespace=lambda rt: (rt.server_info.user.identity,),
>     ),
>     store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
> )
> ```
>
> > [!NOTE]
> >
> > 部署到 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 时，请省略 `store` 参数。平台会自动为你的智能体配置存储。
>
> > [!TIP]
> >
> > `namespace` 参数控制数据隔离。多用户部署时，请始终设置[命名空间工厂](https://docs.langchain.com/oss/python/deepagents/backends.md#namespace-factories)，按用户或租户隔离数据。

> [tab] ContextHubBackend
>
> 将文件持久保存在 LangSmith Hub 仓库中。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import ContextHubBackend
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=ContextHubBackend("my-agent"),
> )
> ```
>
> 更多信息见 [`ContextHubBackend`](https://docs.langchain.com/oss/python/deepagents/backends#contexthubbackend)。

> [tab] CompositeBackend
>
> 一种灵活的后端，可根据文件系统路径将操作路由到不同后端。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
>         },
>     ),
>     store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
> )
> ```

更多信息见[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)。

### 沙箱 {#sandboxes}

沙箱是一类专用[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)。它在隔离环境中运行智能体代码，有独立的文件系统，并通过 `execute` 工具运行 Shell 命令。
需要让深度智能体写入文件、安装依赖、运行命令，又不想改变本机状态时，请使用沙箱后端。

将沙箱后端传给 `backend` 即可配置沙箱：

> [tab] LangSmith
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langsmith
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langsmith
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LangSmithSandbox
> from langchain_anthropic import ChatAnthropic
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
> ls_sandbox = client.create_sandbox()
> backend = LangSmithSandbox(sandbox=ls_sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     client.delete_sandbox(ls_sandbox.name)
> ```

> [tab] Daytona
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-daytona
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-daytona
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from daytona import Daytona
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_daytona import DaytonaSandbox
>
> sandbox = Daytona().create()
> backend = DaytonaSandbox(sandbox=sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     sandbox.stop()
> ```

> [tab] E2B
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-e2b
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-e2b
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from e2b import Sandbox
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_e2b import E2BSandbox
>
> e2b_sandbox = Sandbox.create()
> backend = E2BSandbox(sandbox=e2b_sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     e2b_sandbox.kill()
> ```

> [tab] Modal
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-modal
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-modal
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import modal
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_modal import ModalSandbox
>
> app = modal.App.lookup("your-app")
> modal_sandbox = modal.Sandbox.create(app=app)
> backend = ModalSandbox(sandbox=modal_sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     modal_sandbox.terminate()
> ```

> [tab] Runloop
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-runloop
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-runloop
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
>
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_runloop import RunloopSandbox
> from runloop_api_client import RunloopSDK
>
> client = RunloopSDK(bearer_token=os.environ["RUNLOOP_API_KEY"])
>
> devbox = client.devbox.create()
> backend = RunloopSandbox(devbox=devbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     devbox.shutdown()
> ```

> [tab] Vercel
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-vercel-sandbox
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-vercel-sandbox
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_vercel_sandbox import VercelSandbox
> from vercel.sandbox import Sandbox
>
> sandbox = Sandbox.create(runtime="python3.13")
> backend = VercelSandbox(sandbox=sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     sandbox.stop()
> ```

更多信息见[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。

## 人工介入 {#human-in-the-loop}

某些工具操作可能涉及敏感事项，需要先经人工审批才能执行。
可以为每个工具单独配置审批：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from deepagents import create_deep_agent
from langgraph.checkpoint.memory import MemorySaver


@tool
def remove_file(path: str) -> str:
    """Delete a file from the filesystem."""
    return f"Deleted {path}"


@tool
def fetch_file(path: str) -> str:
    """Read a file from the filesystem."""
    return f"Contents of {path}"


@tool
def notify_email(to: str, subject: str, body: str) -> str:
    """Send an email."""
    return f"Sent email to {to}"


# Checkpointer is REQUIRED for human-in-the-loop
checkpointer = MemorySaver()

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,  # Default: approve, edit, reject, respond
        "fetch_file": False,  # No interrupts needed
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # No editing
    },
    checkpointer=checkpointer,  # Required!
)
```

可以配置主智能体和子智能体在调用工具时中断，也可以在工具内部配置中断。
更多信息见[人工介入](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。

## 技能 {#skills}

你可以通过[技能](https://docs.langchain.com/oss/python/deepagents/overview.md)为深度智能体提供新的能力和专业知识。
[工具](https://docs.langchain.com/oss/python/deepagents/customization.md#tools)通常负责较底层的功能，例如对本地文件系统的操作。技能则可以包含完成任务的详细步骤、参考资料、模板和其他资源。
只有当智能体判断某项技能有助于处理当前提示时，才会加载相应文件。
这种按需逐步加载的方式，减少了启动时需要处理的令牌数量和上下文内容。

技能示例见 [Deep Agents 示例技能](https://github.com/langchain-ai/deepagentsjs/tree/main/examples/skills)。

要为深度智能体添加技能，请将技能配置作为参数传给 `create_deep_agent`：

> [tab] StateBackend
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

> [tab] StoreBackend
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> store = InMemoryStore()
> backend = StoreBackend(
>     namespace=lambda _rt: ("filesystem",),
>     store=store,
> )
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> backend.upload_files(
>     [("/skills/langgraph-docs/SKILL.md", skill_content.encode("utf-8"))]
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     store=store,
>     skills=["/skills/"],
> )
>
> result = agent.invoke(
>     {"messages": [{"role": "user", "content": "What is langgraph?"}]},
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

> [tab] FilesystemBackend
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends.filesystem import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> backend = FilesystemBackend(root_dir="/Users/user/{project}", virtual_mode=True)
> backend.upload_files(
>     [("/skills/langgraph-docs/SKILL.md", skill_content.encode("utf-8"))]
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     skills=["/skills/"],
>     interrupt_on={
>         "write_file": True,
>         "read_file": False,
>         "edit_file": True,
>     },
>     checkpointer=checkpointer,  # Required for filesystem operations!
> )
>
> result = agent.invoke(
>     {"messages": [{"role": "user", "content": "What is langgraph?"}]},
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

## 记忆 {#memory}

使用 [`AGENTS.md` 文件](https://agents.md/)为深度智能体提供额外的上下文。

> [!TIP]
>
> 如需生成可由编程智能体通过 `AGENTS.md` 发现的仓库 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

创建深度智能体时，可以向 `memory` 参数传入一个或多个文件路径：

> [tab] StateBackend
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     memory=[
>         "/AGENTS.md"
>     ],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "123456"}},
> )
> ```

> [tab] StoreBackend
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
>
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> with urlopen(
>     "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/examples/text-to-sql-agent/AGENTS.md"
> ) as response:
>     agents_md = response.read().decode("utf-8")
>
> # Create the store and add the file to it
> store = InMemoryStore()
> file_data = create_file_data(agents_md)
> store.put(
>     namespace=("filesystem",),
>     key="/AGENTS.md",
>     value=file_data,
> )
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=StoreBackend(namespace=lambda _rt: ("filesystem",)),
>     store=store,
>     memory=["/AGENTS.md"],
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>         "files": {"/AGENTS.md": create_file_data(agents_md)},
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

> [tab] FilesystemBackend
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=FilesystemBackend(root_dir="/Users/user/{project}"),
>     memory=[
>         "./AGENTS.md"
>     ],
>     interrupt_on={
>         "write_file": True,  # Default: approve, edit, reject
>         "read_file": False,  # No interrupts needed
>         "edit_file": True,   # Default: approve, edit, reject
>     },
>     checkpointer=checkpointer,  # Required!
> )
>
> result = agent.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Please tell me what's in your memory files.",
>             }
>         ],
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

## 配置文件 {#profiles}

[框架配置文件](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)是一套按模型组织的可复用配置。`create_deep_agent` 选定匹配的模型后，会自动应用该配置。如果你希望某种行为由模型决定，而无需在每个调用位置调整，就适合用配置文件。例如，为 Claude 补充适合其指令风格的系统提示词后缀、为 GPT 重写工具描述，或仅针对某一提供商注入额外的中间件。

一个配置文件可以包含：自定义的基础系统提示词（`base_system_prompt`）、追加的后缀（`system_prompt_suffix`）、工具描述的覆盖项、要排除的工具或中间件、要注入的额外中间件，以及对自动添加的通用子智能体的调整。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import HarnessProfile, register_harness_profile

# Append a system-prompt suffix whenever gpt-6.1-sol is selected.
register_harness_profile(
    "openai:gpt-6.1-sol",
    HarnessProfile(system_prompt_suffix="Respond in under 100 words."),
)
```

有关注册键、合并规则和插件打包，请参阅[配置文件](https://docs.langchain.com/oss/python/deepagents/profiles.md)。范围更窄的配套 API [提供商配置文件](https://docs.langchain.com/oss/python/deepagents/profiles.md#provider-profiles)则封装特定提供商的模型构造参数（API 密钥、超时时间、重试设置）。

## 结构化输出 {#structured-output}

Deep Agents 支持[结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md)。
调用 `create_deep_agent()` 时，可通过 `response_format` 参数指定所需的结构化输出模式。
模型生成结构化数据时，Deep Agents 会提取并验证数据，再将其放在智能体状态的「structured\_response」键下返回。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from typing import Literal

from pydantic import BaseModel, Field
from tavily import TavilyClient

from deepagents import create_deep_agent

tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])


def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
    include_raw_content: bool = False,
):
    """Run a web search"""
    return tavily_client.search(
        query,
        max_results=max_results,
        include_raw_content=include_raw_content,
        topic=topic,
    )


class WeatherReport(BaseModel):
    """A structured weather report with current conditions and forecast."""
    location: str = Field(description="The location for this weather report")
    temperature: float = Field(description="Current temperature in Celsius")
    condition: str = Field(
        description="Current weather condition (e.g., sunny, cloudy, rainy)"
    )
    humidity: int = Field(description="Humidity percentage")
    wind_speed: float = Field(description="Wind speed in km/h")
    forecast: str = Field(description="Brief forecast for the next 24 hours")


agent = create_deep_agent(
    model=model,
    response_format=WeatherReport,
    tools=[internet_search],
)

result = agent.invoke(
    {
        "messages": [
            {
                "role": "user",
                "content": "What's the weather like in San Francisco?",
            }
        ]
    }
)

print(result["structured_response"])
# location='San Francisco, California' temperature=18.3 condition='Sunny' humidity=48 wind_speed=7.6 forecast='Pleasant sunny conditions expected to continue with temperatures around 64°F (18°C) during the day, dropping to around 52°F (11°C) at night. Clear skies with minimal precipitation expected.'
```

<Card title="查看示例追踪记录" href="https://smith.langchain.com/public/16a3e30d-ebfc-49f4-93f4-d1a9a676403d/r" icon="external-link" rich>
打开此示例的公开 LangSmith 运行记录。
</Card>

更多信息和示例见[响应格式](https://docs.langchain.com/oss/python/langchain/structured-output.md#response-format)。

## 高级配置 {#advanced}

`create_deep_agent` 基于 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 预先组装了一套中间件栈。如果需要构建完全自定义的智能体，逐项选择要启用的功能，请参阅[配置智能体框架](https://docs.langchain.com/oss/python/langchain/agents.md#configure-the-harness)。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/customization.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
