---
title: "Quickstart"
titleZh: "快速入门"
source: https://docs.langchain.com/oss/python/langchain/quickstart
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 快速入门

> 几分钟内构建你的第一个智能体。

本指南将带你在几分钟内创建一个功能完整的 AI 智能体。

**供 AI 编程助手使用的提示词：构建 LangChain 快速入门智能体**

请遵循 LangChain 快速入门，在当前工作目录中构建一个基础的 LangChain 智能体。

## 第 1 步：阅读指南 {#step-1-read-the-guide}

判断项目使用 Python 还是 TypeScript/JavaScript。获取并遵循相应指南；包名、模型标识符字符串和代码以该指南为准：

* Python：[Python 快速入门](https://docs.langchain.com/oss/python/langchain/quickstart.md)
* TypeScript：[TypeScript 快速入门](https://docs.langchain.com/oss/javascript/langchain/quickstart.md)

## 第 2 步：安装依赖 {#step-2-install-dependencies}

沿用项目已有的包管理器（`uv`、`pip`、`npm`、`pnpm`、`yarn` 或 `bun`）安装指南中的包。如果项目本来就固定依赖版本，请优先固定当前稳定版本，而不是使用会随时变动的 `latest` 标签。

## 第 3 步：配置模型凭证 {#step-3-configure-model-credentials}

检查是否已设置受支持供应商的 API 密钥（例如 `OPENAI_API_KEY`、`GOOGLE_API_KEY` 或 `ANTHROPIC_API_KEY`）。如果没有，请先询问用户选用哪个供应商，再停下来等用户创建密钥并将其设置在 Shell 环境或 `.env` 文件中。不要编造、硬编码或提交 API 密钥。

## 第 4 步：实现基础智能体 {#step-4-implement-the-basic-agent}

实现指南中的「构建基础智能体」示例：使用 `create_agent`、`get_weather` 等简单工具、一段简短的系统提示词和一次 `invoke` 调用。使用用户所选供应商的模型标识符字符串。打印最终消息的内容（Python：`.content_blocks`），供用户验证运行结果。

## 第 5 步（可选）：设置 LangSmith 追踪 {#step-5-optional-langsmith-tracing}

询问用户是否需要追踪。如果需要，按[创建智能体](https://docs.langchain.com/langsmith/create-an-agent.md)指南在基于智能体的工作区中注册一个智能体。让用户设置 `LANGSMITH_AGENT_ID`、`LANGSMITH_AGENT_ENVIRONMENT`、`LANGSMITH_TRACING=true` 和 `LANGSMITH_API_KEY`，然后重新运行。不要编造 LangSmith 密钥。

## 规则 {#rules}

* 仅完成本快速入门的内容。不要额外加入无关框架、评估或生产部署。
* 按照指南，优先使用 `langchain.agents` / `langchain` 提供的 `create_agent`。
* 密钥、供应商选择或项目惯例不明确时，先询问，不要猜测。

> [!TIP]
>
> **在使用 AI 编程助手？**
>
> * 安装 [LangChain Docs MCP 服务器](https://docs.langchain.com/use-these-docs.md)，让你的智能体能查找最新的 LangChain 文档和示例。
>
>   **供 AI 编程助手使用的提示词：连接 LangChain 文档 MCP 服务器**
>
>   请把两个 LangChain 文档 MCP 服务器都连接到我的编程助手，让它能查找最新的 LangChain、LangGraph 和 LangSmith 文档与 API 参考。
>
>   需添加的服务器：
>
>   * `docs-langchain`：[https://docs.langchain.com/mcp](https://docs.langchain.com/mcp)
>   * `reference-langchain`：[https://reference.langchain.com/mcp](https://reference.langchain.com/mcp)
>
>   判断我正在使用哪一种智能体或编辑器（Claude Code、Cursor、Codex CLI、Claude Desktop、Deep Agents Code、VS Code、Antigravity 或其他兼容 MCP 的客户端）。根据[文档](https://docs.langchain.com/use-these-docs.md)，使用对应的配置方法：
>
>   * Claude Code：对两个服务器分别执行 `claude mcp add --transport http`。默认仅在项目范围内配置；只有我要求全局访问时才使用 `--scope user`。
>   * Codex CLI：对每个服务器 URL 执行 `codex mcp add`。
>   * Cursor、Deep Agents Code、VS Code 或 Antigravity：按文档中对应客户端的字段名，把两个服务器的配置项都合并到 MCP 设置 JSON 中。
>   * Claude Desktop：打开 Settings > Connectors，把两个 URL 都添加进去。
>
>   不要自行编造其他 MCP URL。配置后确认两台服务器均已列出且可以连接。
> * 安装 [LangChain Skills](https://github.com/langchain-ai/langchain-skills)，改善智能体处理 LangChain 生态相关任务的表现。
>
>   **供 AI 编程助手使用的提示词：安装 LangChain Skills**
>
>   请为我的编程助手安装 LangChain Skills，以便更好地处理 LangChain、LangGraph 和 Deep Agents 任务。
>
>   使用 [LangChain Skills 仓库](https://github.com/langchain-ai/langchain-skills)提供的 Agent Skills 安装命令：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes
>   ```
>
>   如果我要求全局安装，请改用：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes --global
>   ```
>
>   判断我正在使用哪一种智能体或编辑器。如果我使用 Claude Code 并偏好插件方式，请按该仓库的 README 通过插件市场安装（先执行 `/plugin marketplace add`，再执行 `/plugin install`）。不要自行编造其他技能包名或安装 URL。安装后，确认智能体能使用这些技能。

## 安装依赖 {#install-dependencies}

要跟着示例操作，请安装以下依赖：

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv python pin 3.11
uv init
uv add langchain
uv sync
```

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Install Python 3.11+ separately if needed.
pip install -U langchain
```

```bash venv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Install Python 3.11+ separately if needed.
python3.11 -m venv .venv
source .venv/bin/activate
# Windows: .venv\Scripts\activate
pip install -U langchain
```

## 设置 API 密钥 {#set-up-api-keys}

从[任一受支持的模型供应商](https://docs.langchain.com/oss/python/integrations/providers/overview.md)（例如 Google Gemini 或 OpenAI）获取 API 密钥。

在 Shell 环境或 `.env` 文件中设置 API 密钥，例如：


<details><summary>OpenAI</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export OPENAI_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENAI_API_KEY=your-api-key
```

</details>



<details><summary>Google Gemini</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export GOOGLE_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
GOOGLE_API_KEY=your-api-key
```

</details>



<details><summary>Claude (Anthropic)</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export ANTHROPIC_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
ANTHROPIC_API_KEY=your-api-key
```

</details>



<details><summary>OpenRouter</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export OPENROUTER_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENROUTER_API_KEY=your-api-key
```

</details>



<details><summary>Fireworks</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export FIREWORKS_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
FIREWORKS_API_KEY=your-api-key
```

</details>



<details><summary>Baseten</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export BASETEN_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
BASETEN_API_KEY=your-api-key
```

</details>



<details><summary>Ollama</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Local: Ollama must be running (https://ollama.com)
# Cloud: Set your Ollama API key for hosted inference
export OLLAMA_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Local: Ollama must be running (https://ollama.com)
# Cloud: Set your Ollama API key for hosted inference
OLLAMA_API_KEY=your-api-key
```

</details>



<details><summary>Azure</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export AZURE_OPENAI_API_KEY="your-api-key"
export AZURE_OPENAI_ENDPOINT="https://your-resource.openai.azure.com"
export AZURE_OPENAI_DEPLOYMENT_NAME="your-deployment"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment
```

</details>



<details><summary>AWS Bedrock</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export AWS_ACCESS_KEY_ID="your-access-key"
export AWS_SECRET_ACCESS_KEY="your-secret-key"
export AWS_REGION="us-east-1"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
```

</details>



<details><summary>HuggingFace</summary>


```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export HUGGINGFACEHUB_API_TOKEN="hf_..."
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
HUGGINGFACEHUB_API_TOKEN=hf_...
```

</details>



<details><summary>其他供应商</summary>


查看受支持的[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)完整列表。

</details>


使用 [`python-dotenv`](https://pypi.org/project/python-dotenv/) 的 `load_dotenv()` 加载 `.env` 文件。

> [!TIP]
>
> 如果使用 LangSmith [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，发往供应商的流量会经由 LangSmith 路由。此时请使用网关密钥作为 API 密钥。

## 构建基础智能体 {#build-a-basic-agent}

先创建一个能够回答问题和调用工具的简单智能体。本例使用你所选的语言模型，把一个简单的天气查询函数当作工具，并用一段简单提示词引导智能体行为：

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="google_genai:gemini-2.5-flash-lite",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Claude (Anthropic) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="openrouter:anthropic/claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="fireworks:accounts/fireworks/models/qwen3p5-397b-a17b",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="ollama:devstral-2",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Azure theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

model = init_chat_model(
    "azure_openai:gpt-6.1-sol",
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
)
agent = create_agent(
    model=model,
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python AWS Bedrock theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="bedrock_converse:us.anthropic.claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python HuggingFace theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="huggingface:microsoft/Phi-3-mini-4k-instruct",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

运行代码并询问旧金山天气时，智能体会结合这条输入及其可用的上下文。
它识别出你在问旧金山的天气，随后以该城市的名称为参数调用天气工具。

> [!TIP]
>
> 修改模型名称并设置对应的 API 密钥，即可使用[任一受支持的模型](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 查看智能体内部发生了什么。请参阅[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成设置。
>
> 也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 构建实用智能体 {#build-a-real-world-agent}

在以下示例中，你将构建一个能回答文本文件相关问题的研究智能体。
过程中你会用到以下概念：

1. **详细的系统提示词**：更好地引导智能体行为。
2. **创建工具**：接入外部数据。
3. **配置模型**：使回答更加一致。
4. **对话记忆**：支持连续的聊天式交互。
5. **使用 Deep Agents**：运用内置功能。
6. **测试**智能体。

**1. 定义系统提示词**

系统提示词决定智能体的角色和行为。请写得具体、可执行：

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
SYSTEM_PROMPT = """You are a literary data assistant.

## Capabilities

- `fetch_text_from_url`: loads document text from a URL into the conversation.
Do not guess line counts or positions—ground them in tool results from the saved file."""
```

**2. 创建工具**

[工具](https://docs.langchain.com/oss/python/langchain/tools.md)让模型可以调用你定义的函数，与外部系统交互。
工具可以依赖[运行时上下文](https://docs.langchain.com/oss/python/langchain/runtime.md)，也可以读写[智能体记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)。

本例使用一个工具从指定 URL 加载文档：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import urllib.error
import urllib.request

from langchain.tools import tool


@tool
def fetch_text_from_url(url: str) -> str:
    """Fetch the document from a URL.
    """
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; quickstart-research/1.0)"},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            raw = resp.read()
    except urllib.error.URLError as e:
        return f"Fetch failed: {e}"
    text = raw.decode("utf-8", errors="replace")
    return text
```

> [!TIP]
>
> 给工具写清楚文档：工具的名称、描述及参数名称都会成为模型提示词的一部分。
> LangChain 的 [`@tool` 装饰器](https://reference.langchain.com/python/langchain-core/tools/convert/tool)为工具添加元数据，并支持通过 `ToolRuntime` 参数注入运行时信息。
> 详见[工具指南](https://docs.langchain.com/oss/python/langchain/tools.md)。

**3. 配置模型**

根据使用场景为[语言模型](https://docs.langchain.com/oss/python/langchain/models.md)设置合适的参数。例如：

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "openai:gpt-6.1-sol",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

```python Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "gemini-3.1-pro-preview",
    model_provider="google-genai",
    temperature=0.5,
    timeout=600,
    max_tokens=25000,
    streaming=True,
)
```

```python Claude (Anthropic) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "claude-sonnet-4-6",
    temperature=0.5,
    timeout=600,
    max_tokens=25000,
    streaming=True,
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "openrouter:anthropic/claude-sonnet-4-6",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "fireworks:accounts/fireworks/models/qwen3p5-397b-a17b",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "baseten:zai-org/GLM-5.2",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "ollama:devstral-2",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

```python Azure theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "azure_openai:gpt-6.1-sol",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
)
```

```python AWS Bedrock theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "us.anthropic.claude-sonnet-4-6",
    model_provider="bedrock_converse",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

```python HuggingFace theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "microsoft/Phi-3-mini-4k-instruct",
    model_provider="huggingface",
    temperature=0.5,
    timeout=300,
    max_tokens=25000,
)
```

初始化参数因模型和供应商而异，详情请参阅相应的参考文档。

**4. 添加记忆**

给智能体添加[记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)，在多次交互之间保留状态。
这样，智能体就能记住先前的对话和上下文。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import InMemorySaver

checkpointer = InMemorySaver()
```

> [!NOTE]
>
> 在生产环境中，请使用能把消息历史写入数据库的持久化检查点保存器（checkpointer）。
> 详见[添加和管理记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md#manage-short-term-memory)。

**5. 创建并运行智能体**

现在，把各个组件组合成智能体并运行。

这里对比两种创建智能体的框架：LangChain 智能体和 Deep Agents。
两者都能让你精细控制工具、记忆等功能。
主要区别是，Deep Agents 内置规划、文件系统工具和子智能体等常用能力。

希望用最少配置获得尽可能多的能力时，使用 Deep Agents；需要细粒度控制时，选择 LangChain 智能体。

要在本步骤比较两者，请先安装 `deepagents` 包：

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add deepagents
```

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U deepagents
```

> [!WARNING]
>
> 本例会把《了不起的盖茨比》全书内容发送给模型，可能需要一两分钟才能得到回答。下一步会展示输出示例。

下面分别试运行这两种智能体：

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents import create_deep_agent

agent = create_agent(
    model=model,
    tools=[fetch_text_from_url],
    system_prompt=SYSTEM_PROMPT,
    checkpointer=checkpointer,
)

deep_agent = create_deep_agent(
    model=model,
    tools=[fetch_text_from_url],
    system_prompt=SYSTEM_PROMPT,
    checkpointer=checkpointer,
)

content = f"""Project Gutenberg hosts a full plain-text copy of F. Scott Fitzgerald's The Great Gatsby.
URL: https://www.gutenberg.org/files/64317/64317-0.txt

Answer as much as you can:

1) How many lines in the complete Gutenberg file contain the substring `Gatsby` (count lines, not occurrences within a line, each line ends with a line break).
2) The 1-based line number of the first line in the file that contains `Daisy`.
3) A two-sentence neutral synopsis.

Do your best on (1) and (2). If at any point you realize you cannot **verify** an exact answer with
your available tools and reasoning, do not fabricate numbers: use `null` for that field and spell out
the limitation in `how_you_computed_counts`. If you encounter any errors please report what the error was and what the error message was."""

print("Running create_agent...", flush=True)
agent_result = agent.invoke(
    {"messages": [{"role": "user", "content": content}]},
    config={"configurable": {"thread_id": "great-gatsby-lc"}},
)
print("Running create_deep_agent...", flush=True)
deep_agent_result = deep_agent.invoke(
    {"messages": [{"role": "user", "content": content}]},
    config={"configurable": {"thread_id": "great-gatsby-da"}},
)
print("\ncreate_agent:")
print(agent_result["messages"][-1].content_blocks)
print("\ncreate_deep_agent:")
print(deep_agent_result["messages"][-1].content_blocks)
```

下方把所有组件整合成一份可运行的脚本：

**完整示例代码**

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import urllib.error
import urllib.request

from langchain.agents import create_agent
from deepagents import create_deep_agent
from langchain.chat_models import init_chat_model
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver

SYSTEM_PROMPT = """You are a literary data assistant.

## Capabilities

- `fetch_text_from_url`: loads document text from a URL into the conversation.
Do not guess line counts or positions—ground them in tool results from the saved file."""


@tool
def fetch_text_from_url(url: str) -> str:
    """Fetch the document from a URL.
    """
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; quickstart-research/1.0)"},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            raw = resp.read()
    except urllib.error.URLError as e:
        return f"Fetch failed: {e}"
    text = raw.decode("utf-8", errors="replace")
    return text


model = init_chat_model(
    "gemini-3.1-pro-preview",
    model_provider="google-genai",
    temperature=0.5,
    timeout=600,
    max_tokens=25000,
    streaming=True,
)

checkpointer = InMemorySaver()

agent = create_agent(
    model=model,
    tools=[fetch_text_from_url],
    system_prompt=SYSTEM_PROMPT,
    checkpointer=checkpointer,
)

deep_agent = create_deep_agent(
    model=model,
    tools=[fetch_text_from_url],
    system_prompt=SYSTEM_PROMPT,
    checkpointer=checkpointer,
)

content = f"""Project Gutenberg hosts a full plain-text copy of F. Scott Fitzgerald's The Great Gatsby.
URL: https://www.gutenberg.org/files/64317/64317-0.txt

Answer as much as you can:

1) How many lines in the complete Gutenberg file contain the substring `Gatsby` (count lines, not occurrences within a line, each line ends with a line break).
2) The 1-based line number of the first line in the file that contains `Daisy`.
3) A two-sentence neutral synopsis.

Do your best on (1) and (2). If at any point you realize you cannot **verify** an exact answer with
your available tools and reasoning, do not fabricate numbers: use `null` for that field and spell out
the limitation in `how_you_computed_counts`. If you encounter any errors please report what the error was and what the error message was."""

print("Running create_agent...", flush=True)
agent_result = agent.invoke(
    {"messages": [{"role": "user", "content": content}]},
    config={"configurable": {"thread_id": "great-gatsby-lc"}},
)
print("Running create_deep_agent...", flush=True)
deep_agent_result = deep_agent.invoke(
    {"messages": [{"role": "user", "content": content}]},
    config={"configurable": {"thread_id": "great-gatsby-da"}},
)
print("\ncreate_agent:")
print(agent_result["messages"][-1].content_blocks)
print("\ncreate_deep_agent:")
print(deep_agent_result["messages"][-1].content_blocks)
```

**6. 查看结果**

结果会随模型和实际运行情况而变化。以下为原始英文输出示例。


<details><summary>LangChain 智能体</summary>


```txt wrap expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
**1) Number of lines containing `Gatsby`:** `null`

**2) First line containing `Daisy`:** `null`

**3) Synopsis:**
The Great Gatsby follows the mysterious millionaire Jay Gatsby and his obsession with reuniting with his former lover, Daisy Buchanan, as narrated by his neighbor Nick Carraway. Set against the backdrop of the Roaring Twenties on Long Island, the novel explores themes of wealth, class, and the elusive nature of the American Dream.

**how_you_computed_counts:**
I successfully fetched the full text of the eBook using the `fetch_text_from_url` tool. However, because I do not have access to a code execution environment (like Python) or text-processing tools (like `grep`), I cannot deterministically split the text by line breaks, iterate through the thousands of lines, and verify the exact line numbers or match counts. LLMs cannot reliably perform exact line-counting or indexing over massive texts within their context window without external computational tools. As instructed, rather than fabricating or guessing a number, I have output `null` for the exact counts and positions.
```

</details>



<details><summary>Deep Agents</summary>


```txt wrap expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Based on the text fetched directly from the Gutenberg URL and analyzed using filesystem search tools, here are the answers to your questions:

**1) Lines containing the substring `Gatsby`**
**258** lines contain the exact substring `Gatsby`.

**2) First line containing `Daisy`**
Line **181** is the first line in the file that contains the exact substring `Daisy`.
*(For context, the line reads: "Buchanans. Daisy was my second cousin once removed, and I’d known Tom")*

**3) Two-sentence neutral synopsis**
*The Great Gatsby* follows the mysterious millionaire Jay Gatsby and his obsessive pursuit to reunite with his former lover, Daisy Buchanan, in 1920s Long Island. The story is narrated by Nick Carraway, who observes the tragic consequences of Gatsby's relentless ambition and the shallow materialism of the era's wealthy elite.

***

**How counts were computed:**
When fetching the document from the URL, the file was too large for the standard output and was automatically saved to the local filesystem by the system (`/large_tool_results/x246ax2x`). I then used the `grep` tool to search the saved file for the exact literal substrings `Gatsby` and `Daisy`. The `grep` tool returned every matching line along with its 1-based line number. I manually counted the exact number of lines returned for `Gatsby` (which totaled 258) and identified the first line number returned for `Daisy` (which was 181). I also verified there were no uppercase variations (`GATSBY` or `DAISY`) that would have been missed. No errors were encountered during this process.
```

</details>


对比两种输出可以发现，LangChain 智能体给出了回答，但结果只是估计。这个示例没有为它提供完成该问题所需的工具；还可能遇到提示词过长的错误。

相比之下，Deep Agents 中的智能体可以：

1. **制定计划**：使用内置的 [`write_todos`](https://docs.langchain.com/oss/python/deepagents/harness#task-planning) 工具拆解研究任务。
2. **加载文件**：调用 `fetch_text_from_url` 工具收集资料。
3. **管理上下文**：使用文件系统工具，例如 [`grep`](https://docs.langchain.com/oss/python/deepagents/harness#virtual-filesystem-access) 和 [`read_file`](https://docs.langchain.com/oss/python/deepagents/harness#virtual-filesystem-access)。
4. **创建子智能体**：按需将复杂子任务委派给具备专长的子智能体。

要让 LangChain 智能体实现类似效果，你需要自行实现更多功能，并可按需进行定制。

## 追踪智能体调用 {#trace-agent-calls}

> [!NOTE]
>
> 在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，发送追踪记录前须先[创建智能体](https://docs.langchain.com/langsmith/create-an-agent.md)，只需创建一次。用[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)选择其标识符和环境。如果集成需要 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

用 LangChain 构建的多数实用智能体都会多次调用 LLM。随着智能体变得复杂，你需要弄清它的内部执行过程。可以使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 查看这些细节。

注册 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 账号，并设置以下环境变量以开始记录调用：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_AGENT_ID="<your-agent-id>"
export LANGSMITH_AGENT_ENVIRONMENT="local"
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

设置后，重新运行脚本，再到 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 查看每次智能体调用的执行过程。

> [!TIP]
>
> 要进一步了解如何用 LangSmith 追踪智能体，请参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/trace-with-langchain.md)。
>
> 也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 下一步 {#next-steps}

现在，你创建的智能体可以：

* **理解上下文**并记住对话。
* **按需使用工具**。
* **提供结构化响应**，保持格式一致。
* **通过上下文处理用户专属信息**。
* **在多次交互间维护对话状态**。
* **制定计划、开展研究并综合信息**（仅 Deep Agents）。

继续阅读：

* **LangChain 智能体**：[添加和管理记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md#manage-short-term-memory)、[部署到生产环境](https://docs.langchain.com/oss/python/langgraph/deploy.md)
* **Deep Agents**：[定制选项](https://docs.langchain.com/oss/python/deepagents/customization.md)、[持久化记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)、[部署到生产环境](https://docs.langchain.com/oss/python/langgraph/deploy.md)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/quickstart.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
