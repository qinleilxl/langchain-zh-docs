---
title: "ChatCrusoe integration"
titleZh: "ChatCrusoe 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/crusoe"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatCrusoe 聊天模型。"
integration:
  name: ChatCrusoe
  pypi: langchain-crusoe
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: false
---

# ChatCrusoe 集成

本文介绍如何使用 Crusoe AI [聊天模型](/oss/langchain/models)。ChatCrusoe 的所有功能和配置请参阅 [Crusoe 托管推理文档](https://docs.crusoecloud.com/managed-inference/overview)。

[Crusoe AI](https://www.crusoe.ai/) 通过 Crusoe Intelligence Foundry 为[主流开源模型](https://docs.crusoecloud.com/managed-inference/overview)提供高性能托管推理。该平台使用其专有 MemoryAlloy™ 技术降低延迟、提高吞吐量。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| [ChatCrusoe](https://docs.crusoecloud.com/managed-inference/overview) | [langchain-crusoe](https://pypi.org/project/langchain-crusoe/) | 测试版 | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-crusoe?style=flat-square&label=%20&color=blue) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-crusoe?style=flat-square&label=%20&color=orange) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming#llm-tokens) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ |

## 配置 {#setup}

要访问 Crusoe 模型，请创建 Crusoe Cloud 账号、获取推理 API 密钥，并安装 `langchain-crusoe` 集成包。

### 凭据 {#credentials}

前往 [Crusoe Cloud 控制台](https://console.crusoecloud.com/) 注册。打开 **Security（安全）**选项卡，选择 **Inference API Key（推理 API 密钥）**生成密钥，然后设置 `CRUSOE_API_KEY` 环境变量：

```python
import getpass
import os

if "CRUSOE_API_KEY" not in os.environ:
    os.environ["CRUSOE_API_KEY"] = getpass.getpass("Enter your Crusoe API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain 的 Crusoe 集成由 `langchain-crusoe` 软件包提供：

```bash pip
pip install -qU langchain-crusoe
```
```bash uv
uv add langchain-crusoe
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_crusoe import ChatCrusoe

llm = ChatCrusoe(
    model="meta-llama/Llama-3.3-70B-Instruct",
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # api_key="...",  # if not set via CRUSOE_API_KEY env var
    # other params...
)
```

### 可用模型 {#available-models}

Crusoe 通过 Intelligence Foundry 托管主流开源模型。要了解目前可用的模型，请查看[完整列表](https://docs.crusoecloud.com/managed-inference/overview)。

| 模型 | 提供商 | 上下文长度 |
| :--- | :--- | :---: |
| `meta-llama/Llama-3.3-70B-Instruct` | Meta | 128k |
| `openai/gpt-oss-120b` | OpenAI | 128k |
| `deepseek-ai/DeepSeek-V3-0324` | DeepSeek | 160k |
| `deepseek-ai/DeepSeek-R1-0528` | DeepSeek | 160k |
| `deepseek-ai/DeepSeek-V3.1` | DeepSeek | 160k |
| `Qwen/Qwen3-235B-A22B` | Qwen | 131k |
| `google/gemma-3-12b-it` | Google | 128k |
| `moonshotai/Kimi-K2-Thinking` | Moonshot AI | 131k |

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
AIMessage(content="J'adore la programmation.", response_metadata={'token_usage': {'completion_tokens': 9, 'prompt_tokens': 35, 'total_tokens': 44}, 'model_name': 'meta-llama/Llama-3.3-70B-Instruct', 'system_fingerprint': None, 'finish_reason': 'stop', 'logprobs': None}, id='run-...', usage_metadata={'input_tokens': 35, 'output_tokens': 9, 'total_tokens': 44})
```

```python
print(ai_msg.content)
```

```text
J'adore la programmation.
```

## 串联调用 {#chaining}

可以像下面这样把模型和提示模板[串联起来](/oss/langchain/overview)：

```python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a helpful assistant that translates {input_language} to {output_language}.",
        ),
        ("human", "{input}"),
    ]
)

chain = prompt | llm
chain.invoke(
    {
        "input_language": "English",
        "output_language": "German",
        "input": "I love programming.",
    }
)
```

```text
AIMessage(content='Ich liebe Programmieren.', response_metadata={...}, id='run-...')
```

## 流式输出 {#streaming}

```python
stream = llm.stream_events(messages, version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

## 工具调用 {#tool-calling}

```python
from pydantic import BaseModel, Field

class GetWeather(BaseModel):
    """Get the current weather in a given location."""
    location: str = Field(description="City and state, e.g. San Francisco, CA")

llm_with_tools = llm.bind_tools([GetWeather])
ai_msg = llm_with_tools.invoke("What's the weather like in San Francisco?")
print(ai_msg.tool_calls)
```

## 结构化输出 {#structured-output}

```python
from pydantic import BaseModel, Field
from typing import Optional

class Joke(BaseModel):
    """Joke to tell user."""
    setup: str = Field(description="The setup of the joke")
    punchline: str = Field(description="The punchline to the joke")
    rating: Optional[int] = Field(description="How funny the joke is, from 1 to 10")

structured_llm = llm.with_structured_output(Joke)
structured_llm.invoke("Tell me a joke about cats")
```

```text
Joke(setup='Why was the cat sitting on the computer?', punchline='To keep an eye on the mouse!', rating=7)
```

## API 参考 {#api-reference}

有关 ChatCrusoe 所有功能和配置的详细文档，请参阅 [Crusoe 托管推理文档](https://docs.crusoecloud.com/managed-inference/overview)。
