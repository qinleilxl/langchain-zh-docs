---
title: "ChatHuggingFace integration"
titleZh: "ChatHuggingFace 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/huggingface"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatHuggingFace 聊天模型。"
integration:
  name: ChatHuggingFace
  pypi: langchain-huggingface
  featured: true
  stream: false
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatHuggingFace 集成

本文介绍如何使用 `langchain_huggingface` 中的[聊天模型](/oss/langchain/models)。`ChatHuggingFace` 的所有功能和配置请参阅 [API 参考](https://reference.langchain.com/python/langchain-huggingface/chat_models/huggingface/ChatHuggingFace)。受支持的模型见 [Hugging Face 模型列表](https://huggingface.co/models)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatHuggingFace`](https://reference.langchain.com/python/langchain-huggingface/chat_models/huggingface/ChatHuggingFace) | [`langchain-huggingface`](https://reference.langchain.com/python/langchain-huggingface) | ❌ | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain_huggingface?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain_huggingface?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ |

## 配置 {#setup}

要访问 Hugging Face 模型，请创建 Hugging Face 账号、获取 API 密钥，并安装 `langchain-huggingface` 集成包。

### 凭据 {#credentials}

生成一个 [Hugging Face 访问令牌](https://huggingface.co/docs/hub/security-tokens)，并保存为 `HUGGINGFACEHUB_API_TOKEN` 环境变量。

```python
import getpass
import os

if not os.getenv("HUGGINGFACEHUB_API_TOKEN"):
    os.environ["HUGGINGFACEHUB_API_TOKEN"] = getpass.getpass("Enter your token: ")
```

### 安装 {#installation}

LangChain Hugging Face 集成由 `langchain-huggingface` 软件包提供：

```bash
pip install -qU langchain-huggingface
```

如果希望用 `HuggingFacePipeline` 在本地运行模型，还需安装 `transformers`。量化示例还需要 `bitsandbytes` 和 `accelerate`。

## 实例化 {#instantiation}

可以用两种方式实例化 `ChatHuggingFace` 模型：使用 `HuggingFaceEndpoint` 或 `HuggingFacePipeline`。

### 使用 `HuggingFaceEndpoint` {#huggingfaceendpoint}

```python
from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint

llm = HuggingFaceEndpoint(
    repo_id="deepseek-ai/DeepSeek-R1-0528",
    task="text-generation",
    max_new_tokens=512,
    do_sample=False,
    repetition_penalty=1.03,
    provider="auto",  # let Hugging Face choose the best provider for you
)

chat_model = ChatHuggingFace(llm=llm)
```

接下来借助[推理提供商](https://huggingface.co/docs/inference-providers)，在指定的第三方提供商处运行模型。

```python
llm = HuggingFaceEndpoint(
    repo_id="deepseek-ai/DeepSeek-R1-0528",
    task="text-generation",
    provider="hyperbolic",  # set your provider here
    # provider="nebius",
    # provider="together",
)

chat_model = ChatHuggingFace(llm=llm)
```

### 使用 `HuggingFacePipeline` {#huggingfacepipeline}

```python
from langchain_huggingface import ChatHuggingFace, HuggingFacePipeline

llm = HuggingFacePipeline.from_model_id(
    model_id="HuggingFaceH4/zephyr-7b-beta",
    task="text-generation",
    pipeline_kwargs=dict(
        max_new_tokens=512,
        do_sample=False,
        repetition_penalty=1.03,
    ),
)

chat_model = ChatHuggingFace(llm=llm)
```

### 实例化量化模型 {#instantiating-with-quantization}

如需运行模型的量化版本，可按以下方式指定 `bitsandbytes` 量化配置：

```python
from transformers import BitsAndBytesConfig

quantization_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype="float16",
    bnb_4bit_use_double_quant=True,
)
```

然后在 `model_kwargs` 中将配置传给 `HuggingFacePipeline`：

```python
llm = HuggingFacePipeline.from_model_id(
    model_id="HuggingFaceH4/zephyr-7b-beta",
    task="text-generation",
    pipeline_kwargs=dict(
        max_new_tokens=512,
        do_sample=False,
        repetition_penalty=1.03,
        return_full_text=False,
    ),
    model_kwargs={"quantization_config": quantization_config},
)

chat_model = ChatHuggingFace(llm=llm)
```

## 调用 {#invocation}

```python
from langchain.messages import (
    HumanMessage,
    SystemMessage,
)

messages = [
    SystemMessage(content="You're a helpful assistant"),
    HumanMessage(
        content="What happens when an unstoppable force meets an immovable object?"
    ),
]

ai_msg = chat_model.invoke(messages)
```

```python
print(ai_msg.content)
```

```text
According to the popular phrase and hypothetical scenario, when an unstoppable force meets an immovable object, a paradoxical situation arises as both forces are seemingly contradictory. On one hand, an unstoppable force is an entity that cannot be stopped or prevented from moving forward, while on the other hand, an immovable object is something that cannot be moved or displaced from its position.
```

## API 参考 {#api-reference}

有关 `ChatHuggingFace` 所有功能和配置的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-huggingface/chat_models/huggingface/ChatHuggingFace)。
