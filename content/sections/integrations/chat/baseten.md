---
title: "ChatBaseten integration"
titleZh: "ChatBaseten 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/baseten"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatBaseten 聊天模型。"
integration:
  name: ChatBaseten
  pypi: langchain-baseten
---

# ChatBaseten 集成

本文简要介绍如何使用 `ChatBaseten` [聊天模型](/oss/langchain/models)。

Baseten 提供面向生产应用的推理服务。基于 Baseten Inference Stack 的 API 为主流开源模型或自定义模型提供企业级性能与可靠性。详情见 [Baseten 模型库](https://www.baseten.co/library/)。

## 概览 {#overview}

### 详情 {#details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| `ChatBaseten` | `langchain-baseten` | 测试版 | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-baseten?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-baseten?style=flat-square&label=%20) |

### 功能 {#features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ |

Model APIs 仅支持文本输入。部分专用部署还支持图像或音频输入，具体取决于模型。详情见 [Baseten 模型库](https://www.baseten.co/library/)。

---

## 配置 {#setup}

要访问 Baseten 模型，请创建 Baseten 账号、获取 API 密钥，并安装 `langchain-baseten` 集成包。

前往 [Baseten 网站](https://app.baseten.co) 创建账号并生成 API 密钥，然后设置 `BASETEN_API_KEY` 环境变量：

### 凭据 {#credentials}

```python Set API key icon="key"
import getpass
import os

if "BASETEN_API_KEY" not in os.environ:
    os.environ["BASETEN_API_KEY"] = getpass.getpass("Enter your Baseten API key: ")
```

如需自动追踪模型调用，记录每个执行步骤以便调试和改进，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python Enable tracing icon="flask"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain Baseten 集成由 `langchain-baseten` 软件包提供：

```python pip
pip install -U langchain-baseten
```
```python uv
uv add langchain-baseten
```

---

## 实例化 {#instantiation}

Baseten 提供两种访问聊天模型的方式：

1. **Model APIs（模型 API）**：访问最新、最常用的开源模型。
2. **专用 URL**：访问使用专属资源的特定模型部署。

这两种方式都支持自动规范化端点地址。


```python Initialize with model slug icon="robot"
from langchain_baseten import ChatBaseten

# Option 1: Use Model APIs with model slug
model = ChatBaseten(
    model="moonshotai/Kimi-K2-Instruct-0905",  # Choose from available model slugs: https://docs.baseten.co/development/model-apis/overview#supported-models
    api_key="your-api-key",  # Or set BASETEN_API_KEY env var
)
```

```python Initialize with model URL icon="link"
from langchain_baseten import ChatBaseten

# Option 2: Use dedicated deployments with model url
model = ChatBaseten(
    model_url="https://model-<id>.api.baseten.co/environments/production/predict",
    api_key="your-api-key",  # Or set BASETEN_API_KEY env var
)
```

---

## 调用 {#invocation}

```python Basic invocation icon="player-play"
# Use the chat model
response = model.invoke("Hello, how are you?")
print(response.content)
```

```text
Hello! I'm doing well, thank you for asking! How about you?
```

对于较复杂的对话，也可以使用消息对象：

```python Dictionary format icon="book"
messages = [
    {"role": "system", "content": "You are a poetry expert"},
    {"role": "user", "content": "Write a haiku about spring"},
]
response = model.invoke(messages)
print(response)
```
```text
content='Buds yawn open wide—\na robin stitches the hush\nwith threads of first light.' additional_kwargs={} response_metadata={'token_usage': {'completion_tokens': 26, 'prompt_tokens': 14, 'total_tokens': 40}, 'model_name': 'moonshotai/Kimi-K2-Instruct-0905', 'finish_reason': 'stop', 'model_provider': 'baseten'} id='run--6f7d1db7-daae-4628-a40a-2ab7323e8f15-0'
```


> [!TIP]
>
> 完整指南见[聊天模型的调用方式](/oss/langchain/models#invocation)、[消息类型](/oss/langchain/messages#message-types)和[内容块](/oss/langchain/messages#standard-content-blocks)。
