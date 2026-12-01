---
title: "ChatTogether integration"
titleZh: "ChatTogether 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/together"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatTogether 聊天模型。"
integration:
  name: ChatTogether
  pypi: langchain-together
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatTogether 集成

本文介绍如何使用 Together AI [聊天模型](/oss/langchain/models)。`ChatTogether` 的所有功能与配置请参阅 [API 参考](https://reference.langchain.com/python/langchain-together/chat_models/ChatTogether)。

[Together AI](https://www.together.ai/) 提供 API，可查询 [50 多个主流开源模型](https://docs.together.ai/docs/serverless-models)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/togetherai) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatTogether`](https://reference.langchain.com/python/langchain-together/chat_models/ChatTogether) | [`langchain-together`](https://reference.langchain.com/python/langchain-together) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-together?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-together?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming#llm-tokens) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ |

## 配置 {#setup}

要访问 Together 模型，请创建 Together 账号、获取 API 密钥，并安装 `langchain-together` 集成包。

### 凭据 {#credentials}

前往 [Together 网站](https://api.together.ai) 注册并生成 API 密钥，然后设置 `TOGETHER_API_KEY` 环境变量：

```python
import getpass
import os

if "TOGETHER_API_KEY" not in os.environ:
    os.environ["TOGETHER_API_KEY"] = getpass.getpass("Enter your Together API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain 的 Together 集成由 `langchain-together` 软件包提供：

```python
pip install -qU langchain-together
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_together import ChatTogether

llm = ChatTogether(
    model="meta-llama/Llama-3-70b-chat-hf",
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
AIMessage(content="J'adore la programmation.", response_metadata={'token_usage': {'completion_tokens': 9, 'prompt_tokens': 35, 'total_tokens': 44}, 'model_name': 'meta-llama/Llama-3-70b-chat-hf', 'system_fingerprint': None, 'finish_reason': 'stop', 'logprobs': None}, id='run-eabcbe33-cdd8-45b8-ab0b-f90b6e7dfad8-0', usage_metadata={'input_tokens': 35, 'output_tokens': 9, 'total_tokens': 44})
```

```python
print(ai_msg.content)
```

```text
J'adore la programmation.
```

---

## API 参考 {#api-reference}

有关 `ChatTogether` 所有功能和配置的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-together/chat_models/ChatTogether)。
