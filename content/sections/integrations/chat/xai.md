---
title: "ChatXAI integration"
titleZh: "ChatXAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/xai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatXAI 聊天模型。"
integration:
  name: ChatXAI
  pypi: langchain-xai
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: false
---

# ChatXAI 集成

> [!WARNING]
>
> 本文介绍 [xAI](https://docs.x.ai/docs/overview) 提供的 Grok 模型。[Groq](https://console.groq.com/docs/overview) 是另一家 AI 硬件和软件公司，详情见 [Groq 提供商文档](/oss/integrations/providers/groq)。


[xAI](https://console.x.ai/) 提供用于与 Grok 模型交互的 API。

> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatXAI`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI) 的 API 参考。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/xai) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatXAI`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI) | [`langchain-xai`](https://reference.langchain.com/python/langchain-xai) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-xai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-xai?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming#llm-tokens) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ |

## 配置 {#setup}

要访问 xAI 模型，请创建 xAI 账号、获取 API 密钥，并安装 `langchain-xai` 集成包。

### 凭据 {#credentials}

前往 [xAI 控制台](https://console.x.ai/) 注册并生成 API 密钥，然后设置 `XAI_API_KEY` 环境变量：

```python
import getpass
import os

if "XAI_API_KEY" not in os.environ:
    os.environ["XAI_API_KEY"] = getpass.getpass("Enter your xAI API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain xAI 集成由 `langchain-xai` 软件包提供：

```python
pip install -qU langchain-xai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_xai import ChatXAI

llm = ChatXAI(
    model="grok-beta",
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # other params...
)
```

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
ai_msg
```

```text
AIMessage(content="J'adore programmer.", additional_kwargs={'refusal': None}, response_metadata={'token_usage': {'completion_tokens': 6, 'prompt_tokens': 30, 'total_tokens': 36, 'completion_tokens_details': None, 'prompt_tokens_details': None}, 'model_name': 'grok-beta', 'system_fingerprint': 'fp_14b89b2dfc', 'finish_reason': 'stop', 'logprobs': None}, id='run-adffb7a3-e48a-4f52-b694-340d85abe5c3-0', usage_metadata={'input_tokens': 30, 'output_tokens': 6, 'total_tokens': 36, 'input_token_details': {}, 'output_token_details': {}})
```

```python
print(ai_msg.content)
```

```text
J'adore programmer.
```

## 工具调用 {#tool-calling}

ChatXAI 的[工具调用](https://docs.x.ai/docs#capabilities) API 可接收对工具和参数的描述。模型会返回 JSON 对象，指定要调用的工具及传入参数。本文中“工具调用”和“函数调用”含义相同。这有助于构建使用工具的调用链或智能体，也可用于获取模型的结构化输出。

### 使用 ChatXAI.bind_tools() {#chatxaibind_tools}

通过 `ChatXAI.bind_tools`，可以将 Pydantic 类、字典形式的模式、LangChain 工具，甚至普通函数作为工具传给模型。底层会将它们转换成 OpenAI 的工具模式，格式如下：

```
{
    "name": "...",
    "description": "...",
    "parameters": {...}  # JSONSchema
}
```

并在每次调用模型时传入。

```python
from pydantic import BaseModel, Field


class GetWeather(BaseModel):
    """Get the current weather in a given location"""

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


llm_with_tools = llm.bind_tools([GetWeather])
```

```python
ai_msg = llm_with_tools.invoke(
    "what is the weather like in San Francisco",
)
ai_msg
```

```text
AIMessage(content='I am retrieving the current weather for San Francisco.', additional_kwargs={'tool_calls': [{'id': '0', 'function': {'arguments': '{"location":"San Francisco, CA"}', 'name': 'GetWeather'}, 'type': 'function'}], 'refusal': None}, response_metadata={'token_usage': {'completion_tokens': 11, 'prompt_tokens': 151, 'total_tokens': 162, 'completion_tokens_details': None, 'prompt_tokens_details': None}, 'model_name': 'grok-beta', 'system_fingerprint': 'fp_14b89b2dfc', 'finish_reason': 'tool_calls', 'logprobs': None}, id='run-73707da7-afec-4a52-bee1-a176b0ab8585-0', tool_calls=[{'name': 'GetWeather', 'args': {'location': 'San Francisco, CA'}, 'id': '0', 'type': 'tool_call'}], usage_metadata={'input_tokens': 151, 'output_tokens': 11, 'total_tokens': 162, 'input_token_details': {}, 'output_token_details': {}})
```

## 网页搜索 {#web-search}

xAI 以前通过构造函数参数 `search_parameters` 配置实时搜索（Live Search），
该参数已弃用。要使用最新网页搜索结果作为 Grok 回复的依据，
请改为绑定 xAI 内置的 `web_search` 工具：

```python
from langchain_xai import ChatXAI

llm = ChatXAI(model="grok-4", temperature=0).bind_tools([{"type": "web_search"}])

response = llm.invoke("Provide me a digest of world news in the last 24 hours.")
response.content
```

参阅 [xAI 工具文档](https://docs.x.ai/developers/tools/overview)，
了解目前提供的内置工具，包括网页搜索和 X 搜索。

## 推理强度 {#reasoning-effort}

[部分 xAI 模型](https://docs.x.ai/docs/models#model-pricing)支持标准参数 [`reasoning_effort`](/oss/langchain/models#reasoning)，用于控制模型的推理强度。可在创建模型实例时设置，也可在单次调用时指定：

```python
from langchain_xai import ChatXAI

model = ChatXAI(model="grok-4.3")
response = model.invoke(
    "Analyze the trade-offs between microservices and monolithic architectures",
    reasoning_effort="high",
)
```

> [!NOTE]
>
> 使用标准参数 `reasoning_effort` 需要 `langchain-xai>=1.3.0`。`ChatXAI` 会在 `extra_body.reasoning_effort` 中发送此参数。


请查看模型的[能力配置](/oss/langchain/models#model-profiles)，了解它支持哪些推理强度：

```python
model.profile["reasoning_effort_levels"]  # e.g. ['low', 'medium', 'high']
```

---

## API 参考 {#api-reference}

有关 `ChatXAI` 所有功能和配置的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-xai)。
