---
title: "ChatMistralAI integration"
titleZh: "ChatMistralAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/mistralai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatMistralAI 聊天模型。"
integration:
  name: ChatMistralAI
  pypi: langchain-mistralai
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: false
---

# ChatMistralAI 集成

本文介绍如何使用 Mistral [聊天模型](/oss/langchain/models)。`ChatMistralAI` 的完整功能和配置请参阅 [API 参考](https://reference.langchain.com/python/langchain-mistralai/chat_models/ChatMistralAI)。该类基于 [Mistral API](https://docs.mistral.ai/api/)。所有受支持的模型见 [Mistral 模型列表](https://docs.mistral.ai/getting-started/models/)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/mistral) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatMistralAI`](https://reference.langchain.com/python/langchain-mistralai/chat_models/ChatMistralAI) | [`langchain-mistralai`](https://reference.langchain.com/python/langchain-mistralai) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain_mistralai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain_mistralai?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ |

## 配置 {#setup}

要使用 `ChatMistralAI` 模型，请创建 Mistral 账号，获取 API 密钥，并安装 `langchain-mistralai` 集成包。

### 凭据 {#credentials}

调用 API 需要有效的 [API 密钥](https://console.mistral.ai/api-keys/)。获取密钥后，将它设为 `MISTRAL_API_KEY` 环境变量：

```python
import getpass
import os

if "MISTRAL_API_KEY" not in os.environ:
    os.environ["MISTRAL_API_KEY"] = getpass.getpass("Enter your Mistral API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain Mistral 集成由 `langchain-mistralai` 软件包提供：

```python
pip install -qU langchain-mistralai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_mistralai import ChatMistralAI

llm = ChatMistralAI(
    model="mistral-large-latest",
    temperature=0,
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
AIMessage(content='Sure, I\'d be happy to help you translate that sentence into French! The English sentence "I love programming" translates to "J\'aime programmer" in French. Let me know if you have any other questions or need further assistance!', response_metadata={'token_usage': {'prompt_tokens': 32, 'total_tokens': 84, 'completion_tokens': 52}, 'model': 'mistral-small', 'finish_reason': 'stop'}, id='run-64bac156-7160-4b68-b67e-4161f63e021f-0', usage_metadata={'input_tokens': 32, 'output_tokens': 52, 'total_tokens': 84})
```

```python
print(ai_msg.content)
```

```text
Sure, I'd be happy to help you translate that sentence into French! The English sentence "I love programming" translates to "J'aime programmer" in French. Let me know if you have any other questions or need further assistance!
```

---

## API 参考 {#api-reference}

所有属性及方法的详细文档请参阅 [API 参考](https://reference.langchain.com/python/langchain-mistralai/chat_models/ChatMistralAI)。
