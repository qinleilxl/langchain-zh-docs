---
title: "ChatDeepSeek integration"
titleZh: "ChatDeepSeek 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/deepseek"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatDeepSeek 聊天模型。"
integration:
  name: ChatDeepSeek
  pypi: langchain-deepseek
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: false
---

# ChatDeepSeek 集成

本文介绍如何使用 DeepSeek 托管的[聊天模型](/oss/langchain/models)。

> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatDeepSeek`](https://reference.langchain.com/python/langchain-deepseek/chat_models/ChatDeepSeek) 的 API 参考。


> [!TIP]
>
> **DeepSeek 模型是开源的，既可以在本地运行（例如通过 [Ollama](/oss/integrations/chat/ollama)），也可以通过其他推理提供商使用（例如 [Together](/oss/integrations/chat/together)）。**


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/deepseek) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatDeepSeek`](https://reference.langchain.com/python/langchain-deepseek/chat_models/ChatDeepSeek) | [`langchain-deepseek`](https://reference.langchain.com/python/langchain-deepseek) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-deepseek?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-deepseek?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ |

> [!NOTE]
>
> **DeepSeek-R1（`model="deepseek-reasoner"`）不支持工具调用或结构化输出；DeepSeek-V3（`model="deepseek-chat"`）[支持这些功能](https://api-docs.deepseek.com/guides/function_calling)。**
>


## 配置 {#setup}

要访问 DeepSeek 模型，请创建 DeepSeek 账号、获取 API 密钥，并安装 `langchain-deepseek` 集成包。

### 凭据 {#credentials}

前往 [DeepSeek API 密钥页面](https://platform.deepseek.com/api_keys) 注册并生成 API 密钥，然后设置 `DEEPSEEK_API_KEY` 环境变量：

```python
import getpass
import os

if not os.getenv("DEEPSEEK_API_KEY"):
    os.environ["DEEPSEEK_API_KEY"] = getpass.getpass("Enter your DeepSeek API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain DeepSeek 集成由 `langchain-deepseek` 软件包提供：

```python
pip install -qU langchain-deepseek
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_deepseek import ChatDeepSeek

llm = ChatDeepSeek(
    model="deepseek-chat",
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
ai_msg.content
```

---

## API 参考 {#api-reference}

有关 `ChatDeepSeek` 所有功能和配置的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-deepseek/chat_models/ChatDeepSeek)。
