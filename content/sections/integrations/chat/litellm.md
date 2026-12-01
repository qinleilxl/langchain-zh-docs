---
title: "ChatLiteLLM and ChatLiteLLMRouter integration"
titleZh: "ChatLiteLLM 与 ChatLiteLLMRouter 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/litellm"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatLiteLLM 和 ChatLiteLLMRouter 聊天模型。"
integration:
  name: ChatLiteLLM
  pypi: langchain-litellm
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatLiteLLM 与 ChatLiteLLMRouter 集成

[LiteLLM](https://github.com/BerriAI/litellm) 是一个简化 Anthropic、Azure、Hugging Face、Replicate 等服务调用的库。

本文介绍如何在 LangChain 中使用 LiteLLM I/O 库。

此集成提供两个聊天模型类：

- [ChatLiteLLM](https://reference.langchain.com/python/langchain-litellm/chat_models/litellm/ChatLiteLLM)：LangChain 为 LiteLLM 提供的主要聊天模型封装。
- [ChatLiteLLMRouter](https://reference.langchain.com/python/langchain-litellm/chat_models/litellm_router/ChatLiteLLMRouter)：利用 LiteLLM 路由器实现负载均衡与故障回退的 `ChatLiteLLM` 封装。

软件包还提供 [LiteLLMEmbeddings](https://reference.langchain.com/python/langchain-litellm/embeddings/litellm/LiteLLMEmbeddings)、[LiteLLMEmbeddingsRouter](https://reference.langchain.com/python/langchain-litellm/embeddings/litellm_router/LiteLLMEmbeddingsRouter) 和 [LiteLLMOCRLoader](https://reference.langchain.com/python/langchain-litellm/document_loaders/litellm_ocr/LiteLLMOCRLoader)。详情见[提供商文档](/oss/integrations/providers/litellm)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持| 下载量 | 版本 |
| :---  | :--- | :---: |  :---: | :---: | :---: |
| [ChatLiteLLM](https://reference.langchain.com/python/langchain-litellm/chat_models/litellm/ChatLiteLLM) | [`langchain-litellm`](https://pypi.org/project/langchain-litellm/)| ❌ | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-litellm?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-litellm?style=flat-square&label=%20) |
| [ChatLiteLLMRouter](https://reference.langchain.com/python/langchain-litellm/chat_models/litellm_router/ChatLiteLLMRouter) | [`langchain-litellm`](https://pypi.org/project/langchain-litellm/)| ❌ | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-litellm?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-litellm?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | 图像输入 | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/integrations/chat/litellm#async-and-streaming-functionality) | [原生异步](/oss/integrations/chat/litellm#async-and-streaming-functionality) | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ |

### 配置 {#setup}

使用 `ChatLiteLLM` 和 `ChatLiteLLMRouter` 时，需要安装 `langchain-litellm` 软件包，在 OpenAI、Anthropic、Azure、Replicate、OpenRouter、Hugging Face、Together AI 或 Cohere 中选一个服务并创建账号，再获取 API 密钥并导出为环境变量。

## 凭据 {#credentials}

选择要使用的大语言模型提供商，注册账号并获取其 API 密钥。

### 示例：Anthropic {#example---anthropic}

前往 [Claude 控制台](https://console.anthropic.com) 注册并生成 Claude API 密钥，然后设置 `ANTHROPIC_API_KEY` 环境变量：

### 示例：OpenAI {#example---openai}

前往 [platform.openai.com/api-keys](https://platform.openai.com/api-keys) 注册并生成 OpenAI API 密钥，然后设置 `OPENAI_API_KEY` 环境变量。

```python
## Set ENV variables
import os

os.environ["OPENAI_API_KEY"] = "your-openai-key"
os.environ["ANTHROPIC_API_KEY"] = "your-anthropic-key"
```

### 安装 {#installation}

LangChain 的 LiteLLM 集成由 `langchain-litellm` 软件包提供：

```python
pip install -qU langchain-litellm
```

## 实例化 {#instantiation}

### ChatLiteLLM 模型 {#chatlitellm}

指定 LiteLLM [支持的](https://docs.litellm.ai/docs/providers) `model` 名称，即可实例化 `ChatLiteLLM` 模型。

```python
from langchain_litellm import ChatLiteLLM

llm = ChatLiteLLM(model="gpt-5.4-nano", temperature=0.1)
```

### ChatLiteLLMRouter 路由器 {#chatlitellmrouter}

也可按 [LiteLLM 路由文档](https://docs.litellm.ai/docs/routing)定义模型列表，使用 LiteLLM 的路由功能。

```python
from langchain_litellm import ChatLiteLLMRouter
from litellm import Router

model_list = [
    {
        "model_name": "gpt-6.1-sol",
        "litellm_params": {
            "model": "azure/gpt-6.1-sol",
            "api_key": "<your-api-key>",
            "api_version": "2024-10-21",
            "api_base": "https://<your-endpoint>.openai.azure.com/",
        },
    },
    {
        "model_name": "gpt-6.1-sol",
        "litellm_params": {
            "model": "azure/gpt-6.1-sol",
            "api_key": "<your-api-key>",
            "api_version": "2024-10-21",
            "api_base": "https://<your-endpoint>.openai.azure.com/",
        },
    },
]
litellm_router = Router(model_list=model_list)
llm = ChatLiteLLMRouter(router=litellm_router, model_name="gpt-6.1-sol", temperature=0.1)
```

## 调用 {#invocation}

实例化 `ChatLiteLLM` 或 `ChatLiteLLMRouter` 后，都可通过 LangChain 的 API 使用 ChatModel。

```python
response = await llm.ainvoke(
    "Classify the text into neutral, negative or positive. Text: I think the food was okay. Sentiment:"
)
print(response)
```

```text
content='Neutral' additional_kwargs={} response_metadata={'token_usage': Usage(completion_tokens=2, prompt_tokens=30, total_tokens=32, completion_tokens_details=CompletionTokensDetailsWrapper(accepted_prediction_tokens=0, audio_tokens=0, reasoning_tokens=0, rejected_prediction_tokens=0, text_tokens=None), prompt_tokens_details=PromptTokensDetailsWrapper(audio_tokens=0, cached_tokens=0, text_tokens=None, image_tokens=None)), 'model': 'gpt-3.5-turbo', 'finish_reason': 'stop', 'model_name': 'gpt-3.5-turbo'} id='run-ab6a3b21-eae8-4c27-acb2-add65a38221a-0' usage_metadata={'input_tokens': 30, 'output_tokens': 2, 'total_tokens': 32}
```

## 异步调用与流式输出 {#async-and-streaming-functionality}

`ChatLiteLLM` 和 `ChatLiteLLMRouter` 也支持异步调用与流式输出：

```python
stream = await llm.astream_events("Hello, please explain how antibiotics work", version="v3")
async for token in stream.text:
    print(token, end="")
```

```text
Antibiotics are medications that fight bacterial infections in the body. They work by targeting specific bacteria and either killing them or preventing their growth and reproduction.

There are several different mechanisms by which antibiotics work. Some antibiotics work by disrupting the cell walls of bacteria, causing them to burst and die. Others interfere with the protein synthesis of bacteria, preventing them from growing and reproducing. Some antibiotics target the DNA or RNA of bacteria, disrupting their ability to replicate.

It is important to note that antibiotics only work against bacterial infections and not viral infections. It is also crucial to take antibiotics as prescribed by a healthcare professional and to complete the full course of treatment, even if symptoms improve before the medication is finished. This helps to prevent antibiotic resistance, where bacteria become resistant to the effects of antibiotics.
```

## 高级功能 {#advanced-features}

### Gemini Enterprise Agent Platform 的 Google 搜索溯源 {#gemini-enterprise-agent-platform-grounding-google-search}

Gemini Enterprise Agent Platform 模型（如 `gemini-4-hydrogen`）可使用 Google 搜索作为回复依据。批量调用和流式调用都会通过 `response_metadata` 返回溯源元数据。

> [!NOTE]
>
> 从 `response_metadata` 读取流式溯源元数据需要 `langchain-litellm>=0.11.0`。较早版本中，`ChatLiteLLM` 通过 `additional_kwargs` 返回这类数据，`ChatLiteLLMRouter` 则不在流式调用中返回它。


**配置**

```python
import os
from langchain_litellm import ChatLiteLLM

os.environ["VERTEXAI_PROJECT"] = "your-project-id"
os.environ["VERTEXAI_LOCATION"] = "us-central1"

llm = ChatLiteLLM(model="vertex_ai/gemini-4-hydrogen")
```

**批量调用**

```python
# Invoke with Google Search tool enabled
response = llm.invoke(
    "What is the current stock price of Google?",
    tools=[{"googleSearch": {}}]
)

# Access citations & metadata
provider_fields = response.response_metadata.get("provider_specific_fields")
if provider_fields:
    # Vertex returns a list; the first item contains the grounding info
    print(provider_fields[0])
```

**流式调用**

```python
stream = llm.stream_events(
    "What is the current stock price of Google?",
    version="v3",
    tools=[{"googleSearch": {}}],
)
for token in stream.text:
    print(token, end="", flush=True)
# Metadata is available on the full output message
output = stream.output
if "provider_specific_fields" in output.response_metadata:
    print("\n[Metadata Found]:", output.response_metadata["provider_specific_fields"])
```

### Responses API 用法 {#responses-api}

> [!NOTE]
>
> `use_responses_api` 需要 `langchain-litellm>=0.10.0`。


将 `use_responses_api=True` 设为启用，使 `ChatLiteLLM` 的请求发送到提供商的 [Responses API](https://docs.litellm.ai/docs/response_api)，而非 Chat Completions。LiteLLM 会转换每个请求和回复，因此消息、工具、流式输出和结构化输出仍可照常使用。OpenAI 的网页搜索等内置工具必须使用这条路径：

```python
from langchain_litellm import ChatLiteLLM

llm = ChatLiteLLM(model="openai/gpt-6-astra", use_responses_api=True)
llm_with_tools = llm.bind_tools([{"type": "web_search"}])

response = llm_with_tools.invoke("What was a positive news story from today?")
print(response.text)
```

- 如果 LiteLLM 无法通过 Responses API 调用某模型，会在发出请求前抛出 `ValueError`。
- 此路径会忽略仅适用于 Chat Completions 的参数，例如 `stop`、`n` 和 `seed`。
- 如果 `use_responses_api` 为 `None`（默认值）或 `False`，则由 LiteLLM 自行选择 API。对于 `gpt-5-pro` 等部分模型，它本身就会调用 Responses API。

#### 推理条目 {#reasoning-items}

> [!NOTE]
>
> 保留推理条目需要 `langchain-litellm>=0.11.0`。


Responses API 上的推理模型以[推理条目](https://developers.openai.com/api/docs/guides/reasoning)返回推理信息。将某一轮的条目随下次请求发回，模型即可在工具调用循环中继续推理，无须在每次工具调用后重新开始。条目仅在附带加密内容时才发回。OpenAI 默认在设置 `"store": False` 的无状态请求中返回该内容，也可以通过 `include` 显式请求：

```python
from langchain.messages import HumanMessage
from langchain.tools import tool
from langchain_litellm import ChatLiteLLM


@tool
def get_weather(city: str) -> str:
    """Get the weather for a city."""
    return f"It is sunny in {city}."


llm = ChatLiteLLM(
    model="openai/gpt-6-astra",
    use_responses_api=True,
    model_kwargs={
        "extra_body": {"store": False, "include": ["reasoning.encrypted_content"]}
    },
)
llm_with_tools = llm.bind_tools([get_weather])

messages = [
    HumanMessage(
        "Get the weather for the city that hosted the Summer Olympics four years "
        "before London did."
    )
]
ai_message = llm_with_tools.invoke(messages)
reasoning_items = ai_message.additional_kwargs.get("reasoning_items", [])
print([item["id"] for item in reasoning_items])

messages.append(ai_message)
messages.extend(get_weather.invoke(call) for call in ai_message.tool_calls)
response = llm_with_tools.invoke(messages)
print(response.text)
```

回复通过 `additional_kwargs["reasoning_items"]` 保存推理条目，但只保存含加密内容的条目。若模型回答时没有进行推理，则该轮没有推理条目。每条记录都有一个 `origin` 键，标识生成该条目的请求；保存对话时请保留此键。

只有当前一轮恰好包含一个推理条目，且后续请求使用相同的模型、基础 URL 和凭据时，才会发回该条目。不匹配时不会发回条目，只丢失该轮的推理信息。如果请求可能到达其他端点，例如使用回退、LiteLLM 回复缓存或 `litellm.use_litellm_proxy`，就不会发送或保留推理条目。

如果无法解密条目，OpenAI 会返回 400 `invalid_encrypted_content` 错误。匹配仅覆盖 `ChatLiteLLM` 能读取的设置。因此，如果网关（如 LiteLLM 代理）将请求路由到其他账号，或者 LiteLLM 自己找到凭据（如 OpenAI 工作负载身份），条目仍可能到达无法解密的账号。

某些轮次不会发回推理条目：

- LiteLLM 自行路由到 Responses API 的调用，即未设置 `use_responses_api`，模型名也没有 `responses/` 标记，例如调用 `gpt-5-pro`。此类回复不会保留推理条目。
- 包含多个条目的流式轮次。若 LiteLLM 不以流式方式返回回复，只会保留回复正文前的最后一个条目，以及工具调用前的最后一个条目。因此用 `invoke` 读取同一轮回复时，则可能发回该轮条目。

在 `ChatLiteLLMRouter` 中，只有未设置回退，且组内每项部署都使用同一模型、基础 URL、凭据以及工具和推理设置时，才会发回条目。请将部署模型命名为 `<provider>/responses/<model>`，见[路由器部署](#router-deployments)。对于 LiteLLM 自行路由到 Responses API 的部署，例如 `openai/gpt-5-pro`，无论是否设置 `use_responses_api`，都不保留推理条目。

#### 路由器部署 {#router-deployments}

路由器在每次调用时选择一项部署，因此 `use_responses_api` 无法通过单一模型名称来更改路由。请将每项部署的模型命名为 `<provider>/responses/<model>`，以便将其发送到 Responses API：

```python
from langchain_litellm import ChatLiteLLMRouter
from litellm import Router

model_list = [
    {
        "model_name": "gpt-6-astra",
        "litellm_params": {"model": "openai/responses/gpt-6-astra"},
    },
]
litellm_router = Router(model_list=model_list)
llm = ChatLiteLLMRouter(router=litellm_router, model_name="gpt-6-astra")
llm_with_tools = llm.bind_tools([{"type": "web_search"}])

response = llm_with_tools.invoke("What was a positive news story from today?")
print(response.text)
```

自 `langchain-litellm` 0.11.0 起，`ChatLiteLLMRouter` 上的 `use_responses_api=True` 会检查部署，而不会重新路由。如果 LiteLLM 会将所调用组的每项部署发送到 Responses API，就原样发出调用；否则会在发出任何请求前抛出 `ValueError`，并列出不符合条件的部署。如果调用可能到达组外部署，例如通过回退机制或 `model_group_alias`，也会报错。更早版本在 `ChatLiteLLMRouter` 上使用此标志会抛出 `ValueError`。

---

## API 参考 {#api-reference}

有关 `ChatLiteLLM` 和 `ChatLiteLLMRouter` 所有功能及配置的详细文档，请参阅 [langchain-litellm](https://reference.langchain.com/python/langchain-litellm) 的 API 参考。
