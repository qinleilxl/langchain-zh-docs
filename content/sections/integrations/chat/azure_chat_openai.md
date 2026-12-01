---
title: "AzureChatOpenAI integration"
titleZh: "AzureChatOpenAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/azure_chat_openai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 AzureChatOpenAI 对话模型。"
integration:
  name: AzureChatOpenAI
  pypi: langchain-openai
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# AzureChatOpenAI 集成

Azure OpenAI 的最新模型、费用、上下文窗口及支持的输入类型，详见 [Azure 文档](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models)。LangChain 的完整 Microsoft 集成列表（包括 Azure AI Search、Azure Database for PostgreSQL 和 M365 套件等工具），见 [Microsoft 提供商页面](/oss/integrations/providers/microsoft)。

> [!INFO]
>
> **Azure OpenAI 与 OpenAI**
>
> Azure OpenAI 是指托管在 [Microsoft Azure 平台](https://azure.microsoft.com/en-us/products/ai-services/openai-service)上的 OpenAI 模型。托管在 Azure 上的模型还提供企业功能，包括通过 Entra ID 进行无密钥认证。


> [!INFO]
>
> **建议使用 `ChatOpenAI` 搭配 v1 API**
>
> Azure OpenAI 的 [v1 API](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/api-version-lifecycle?tabs=python) 于 2025 年 8 月正式发布，可使用 [`ChatOpenAI`](/oss/integrations/chat/openai/#using-with-azure-openai) 直接调用 Azure 端点。它不再需要按日期指定 `api-version` 参数，并原生支持 Microsoft Entra ID 认证和自动令牌刷新。
>
> 我们继续支持 [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI)。它现在与直接对接 OpenAI 服务的 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 共用同一个底层实现。
>
> 本页介绍如何完成身份认证并将 Azure OpenAI 对话模型接入 LangChain。


> [!TIP]
>
> **API 参考**
>
> 有关全部功能与配置选项，请查阅 [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI) 的 API 参考。有关可用功能的详情，请参阅 [`ChatOpenAI` 文档](/oss/integrations/chat/openai/)。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI) | [`langchain-openai`](https://reference.langchain.com/python/langchain-openai) | 测试版 | ✅ [(npm)](/oss/javascript/integrations/chat/openai) | <a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openai/month" alt="月下载量" class="rounded" /></a> | <a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-openai?style=flat-square&label=%20&color=orange" alt="PyPI - 最新版本" class="rounded" /></a> |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |

## 配置 {#setup}

要访问 Azure OpenAI 模型，需要[创建 Azure 帐号](https://account.azure.com/signup)，[创建 Azure 部署](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/create-resource)，取得部署名称和端点，并安装 `langchain-openai` 集成包。

### 安装 {#installation}

```bash pip
pip install -U langchain-openai
```
```bash uv
uv add langchain-openai
```

## 凭据 {#credentials}

[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 和 [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI) 都支持使用 **Microsoft Entra ID**（推荐）或 **API 密钥**向 Azure OpenAI 认证。

### Microsoft Entra ID {#microsoft-entra-id}

[Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/managed-identity) 提供无密钥认证和自动令牌刷新。安装 `azure-identity` 包并创建令牌提供器，同一个提供器可用于 `ChatOpenAI` 和 `AzureChatOpenAI`：

```bash
pip install azure-identity
```

```python
from azure.identity import DefaultAzureCredential, get_bearer_token_provider

token_provider = get_bearer_token_provider(
    DefaultAzureCredential(),
    "https://cognitiveservices.azure.com/.default",
)
```

### API 密钥 {#api-key}

请按 [Azure 文档](https://learn.microsoft.com/en-us/azure/ai-services/openai/chatgpt-quickstart?tabs=command-line%2Cpython-new&pivots=programming-language-python)创建部署并生成 API 密钥。设置 `AZURE_OPENAI_API_KEY` 和 `AZURE_OPENAI_ENDPOINT` 环境变量：

```python
import getpass
import os

if "AZURE_OPENAI_API_KEY" not in os.environ:
    os.environ["AZURE_OPENAI_API_KEY"] = getpass.getpass(
        "Enter your AzureOpenAI API key: "
    )
os.environ["AZURE_OPENAI_ENDPOINT"] = "https://YOUR-RESOURCE-NAME.openai.azure.com/"
```

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

### 通过 v1 API 使用 ChatOpenAI {#chatopenai-with-v1-api}

将 `base_url` 设为 Azure 端点，并在末尾添加 `/openai/v1/`。使用 v1 API 时，将 `model` 设为部署名称，即可通过同一接口调用部署在 [Microsoft Foundry](https://learn.microsoft.com/en-us/azure/ai-foundry/) 中的任意模型，包括 OpenAI、Llama、DeepSeek、Mistral 和 Phi 模型。


<details>
<summary>Entra ID（推荐）</summary>

将令牌提供器传给 `api_key`：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",  # your Azure deployment name
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key=token_provider,  # callable that handles token refresh
)
```

</details>


<details>
<summary>API 密钥</summary>

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",  # your Azure deployment name
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key",
)
```

</details>


### AzureChatOpenAI {#azurechatopenai}

使用需要 `api_version` 的传统 Azure OpenAI API 版本时，请使用 [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI)。


<details>
<summary>Entra ID（推荐）</summary>

将令牌提供器传给 `azure_ad_token_provider`：

```python
from langchain_openai import AzureChatOpenAI

llm = AzureChatOpenAI(
    azure_deployment="gpt-6.1-sol",  # or your deployment
    api_version="2025-04-01-preview",  # or your api version
    azure_ad_token_provider=token_provider,
)
```

</details>


<details>
<summary>API 密钥</summary>

从环境中读取 `AZURE_OPENAI_API_KEY` 和 `AZURE_OPENAI_ENDPOINT`：

```python
from langchain_openai import AzureChatOpenAI

llm = AzureChatOpenAI(
    azure_deployment="gpt-6.1-sol",  # or your deployment
    api_version="2025-04-01-preview",  # or your api version
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # other params...
)
```

</details>


## 调用 {#invocation}

```python
messages = [
    (
        "system",
        "You are a helpful assistant that translates English to French. Translate the user sentence.",
    ),
    ("human", "I love programming."),
]
ai_msg = llm.invoke(messages)
print(ai_msg.text)
```

```text
J'adore la programmation.
```

## 工具调用 {#tool-calling}

要将工具绑定到模型，可以使用 Pydantic 类、字典形式的模式、LangChain 工具或函数：

```python
from langchain_openai import ChatOpenAI
from pydantic import BaseModel, Field


class GetWeather(BaseModel):
    """Get the current weather in a given location"""

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


llm = ChatOpenAI(
    model="gpt-6.1-sol",
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key",
)

llm_with_tools = llm.bind_tools([GetWeather])

ai_msg = llm_with_tools.invoke("What is the weather like in San Francisco?")
ai_msg.tool_calls
```

```text
[{'name': 'GetWeather',
  'args': {'location': 'San Francisco, CA'},
  'id': 'call_jUqhd8wzAIzInTJl72Rla8ht',
  'type': 'tool_call'}]
```

有关工具绑定和工具调用输出的更多信息，请参阅[工具调用](/oss/langchain/tools)文档。

## 构建智能体 {#build-an-agent}

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 搭配 Azure OpenAI 和工具来构建智能体：

```python
from langchain.agents import create_agent
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key",
)


def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"


agent = create_agent(
    model=llm,
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

# Stream agent responses
stream = agent.stream_events(
    {"messages": [{"role": "user", "content": "What is the weather in SF?"}]},
    version="v3",
)
for snapshot in stream.values:
    print(snapshot["messages"][-1].text)
```

## 流式用量元数据 {#streaming-usage-metadata}

默认情况下，OpenAI 的 Chat Completions API 不会流式返回令牌用量统计。有关流式选项，请见 [OpenAI API 参考](https://platform.openai.com/docs/api-reference/completions/create#completions-create-stream_options)。

要在流式输出时获取令牌计数，请在初始化或调用时设置 `stream_usage=True`：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key",
    stream_usage=True,  # [!code highlight]
)
```

## Responses API {#responses-api}

Azure OpenAI 支持 [Responses API](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/responses)。它支持有状态对话、内置服务端工具（网页搜索、代码解释器、图像生成、文件搜索和远程 MCP）及结构化推理摘要。设置 `reasoning` 参数时，[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 会自动路由到 Responses API，也可以通过 `use_responses_api=True` 显式启用：

### 不使用内置工具调用 {#invoke-without-built-in-tools}


<details>
<summary>Entra ID（推荐）</summary>

```python
from azure.identity import DefaultAzureCredential, get_bearer_token_provider
from langchain_openai import ChatOpenAI

token_provider = get_bearer_token_provider(
    DefaultAzureCredential(),
    "https://cognitiveservices.azure.com/.default",
)

llm = ChatOpenAI(
    model="gpt-6.1-sol",
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key=token_provider,
    use_responses_api=True,
)

response = llm.invoke("Summarize the bitter lesson.")
print(response.text)
```

</details>


<details>
<summary>API 密钥</summary>

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key",
    use_responses_api=True,
)

response = llm.invoke("Summarize the bitter lesson.")
print(response.text)
```

</details>


### 使用内置工具 {#use-built-in-tools}


<details>
<summary>Entra ID（推荐）</summary>

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",  # your Azure deployment name
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key=token_provider,
    use_responses_api=True,  # [!code highlight]
)

# Bind a built-in server-side tool
llm_with_tools = llm.bind_tools(  # [!code highlight]
    [{"type": "code_interpreter", "container": {"type": "auto"}}]  # [!code highlight]
)  # [!code highlight]

response = llm_with_tools.invoke(
    "Use the code interpreter to compute the 25th Fibonacci number."
)
print(response.text)
```

</details>


<details>
<summary>API 密钥</summary>

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",  # your Azure deployment name
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key",
    use_responses_api=True,  # [!code highlight]
)

# Bind a built-in server-side tool
llm_with_tools = llm.bind_tools(  # [!code highlight]
    [{"type": "code_interpreter", "container": {"type": "auto"}}]  # [!code highlight]
)  # [!code highlight]

response = llm_with_tools.invoke(
    "Use the code interpreter to compute the 25th Fibonacci number."
)
print(response.text)
```

</details>


有关内置工具及其用法，请参阅 [Azure OpenAI Responses API 文档](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/responses)。

## 推理强度和推理摘要 {#reasoning-effort-and-summary}

Azure OpenAI 的[推理模型](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/reasoning)（例如 `o4-mini` 和 `gpt-5`）会先用额外的令牌推理，再给出最终回答。通过 v1 API 使用 `ChatOpenAI` 时，可以设置模型的推理强度，也可以请求推理过程的摘要。

### 推理强度 {#reasoning-effort}

将 `reasoning_effort` 设为 `"low"`、`"medium"` 或 `"high"`。设得越高，模型可用来推理的令牌越多，通常能提高复杂任务的质量，但也会增加延迟：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6.1-sol",  # your Azure reasoning model deployment
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key=token_provider,
    reasoning_effort="medium",
)

response = llm.invoke("Tell me about the bitter lesson.")
print(response.text)
```

> [!NOTE]
>
> 推理模型使用令牌进行内部推理（在 `completion_tokens_details` 中记录为 `reasoning_tokens`）。响应内容不会返回这些令牌，但它们计入输出令牌上限。如果收到空响应，请提高 `max_tokens` 或不设置该参数，为推理和输出都留出空间。


### 推理摘要 {#reasoning-summary}

通过 Responses API 使用推理模型时，可传入 `reasoning` 字典，请求模型的推理过程摘要。设置 `reasoning` 会自动让 `ChatOpenAI` 使用 Responses API：

```python
from langchain_openai import ChatOpenAI

reasoning = {
    "effort": "high",    # 'low', 'medium', or 'high'
    "summary": "auto",   # 'auto', 'concise', or 'detailed'
}

llm = ChatOpenAI(
    model="gpt-6.1-sol",  # your Azure reasoning model deployment
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key=token_provider,
    reasoning=reasoning,
)

response = llm.invoke("What's the optimal strategy to win at poker?")

# Final answer
print(response.text)

# Reasoning summary blocks
for block in response.content_blocks:
    if block["type"] == "reasoning":
        print(block["reasoning"])
```

> [!WARNING]
>
> 系统不支持通过推理摘要参数以外的方式提取原始推理令牌，此类尝试也可能违反 Azure 的可接受使用政策。请使用 `summary` 字段查看模型的推理摘要。


> [!NOTE]
>
> 即便开启了推理摘要，也不保证每个步骤或请求都返回摘要。这是预期行为。


## 指定模型版本（旧版 API） {#specifying-model-version-legacy-api}

> [!NOTE]
>
> 本节仅适用于通过传统 API 版本使用 `AzureChatOpenAI` 的场景。v1 API 不需要 `api_version` 参数。


使用 `AzureChatOpenAI` 时，Azure OpenAI 响应的元数据包含 `model_name` 属性。与 OpenAI 原生响应不同，它不包含在部署上设置的具体模型版本。传入 `model_version` 即可区分不同版本：

```python
from langchain_openai import AzureChatOpenAI

llm = AzureChatOpenAI(
    azure_deployment="gpt-6.1-sol",  # or your deployment
    api_version="2025-04-01-preview",  # or your api version
    model_version="0301",
)
```

---

## API 参考 {#api-reference}

有关全部功能和配置选项，请查阅 [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI) 的 API 参考。
