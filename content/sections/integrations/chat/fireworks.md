---
title: "ChatFireworks integration"
titleZh: "ChatFireworks 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/fireworks"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatFireworks 聊天模型。"
integration:
  name: ChatFireworks
  pypi: langchain-fireworks
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatFireworks 集成

本文介绍如何使用 Fireworks AI [聊天模型](/oss/langchain/models)。Fireworks 提供的所有模型见 [Fireworks 文档](https://fireworks.ai/models)。

> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatFireworks`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks) 的 API 参考。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatFireworks`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks) | [`langchain-fireworks`](https://reference.langchain.com/python/langchain-fireworks) | 测试版 | ✅ [(npm)](/oss/javascript/integrations/chat/fireworks) | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-fireworks?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-fireworks?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |

> [!NOTE]
>
> 图像输入需要具备视觉能力的模型，例如 Kimi K3。Fireworks 托管的模型并非都支持多模态输入。


## 配置 {#setup}

要访问 Fireworks 模型，请创建 Fireworks 账号、获取 API 密钥，并安装 `langchain-fireworks` 集成包。

### 凭据 {#credentials}

前往 [fireworks.ai](https://app.fireworks.ai/login) 注册并生成 API 密钥，然后设置 `FIREWORKS_API_KEY` 环境变量：

```python
import getpass
import os

if "FIREWORKS_API_KEY" not in os.environ:
    os.environ["FIREWORKS_API_KEY"] = getpass.getpass("Enter your Fireworks API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain Fireworks 集成由 `langchain-fireworks` 软件包提供：

```bash
pip install -qU langchain-fireworks
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_fireworks import ChatFireworks

llm = ChatFireworks(
    model="accounts/fireworks/models/kimi-k2-instruct-0905",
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
AIMessage(content="J'adore la programmation.", additional_kwargs={}, response_metadata={'token_usage': {'prompt_tokens': 31, 'total_tokens': 41, 'completion_tokens': 10}, 'system_fingerprint': '', 'finish_reason': 'stop', 'logprobs': None, 'model_provider': 'fireworks', 'model_name': 'accounts/fireworks/models/kimi-k2-instruct-0905'}, id='lc_run--a2bdeca3-6394-4c80-97ad-2fc8db9f54bb-0', usage_metadata={'input_tokens': 31, 'output_tokens': 10, 'total_tokens': 41})
```

```python
print(ai_msg.content)
```

```text
J'adore la programmation.
```

## 推理强度 {#reasoning-effort}

部分 Fireworks 托管模型支持标准参数 [`reasoning_effort`](/oss/langchain/models#reasoning)，用来控制模型的推理强度。`ChatFireworks` 将它原样作为 `reasoning_effort` 请求字段转发。可选值因模型而异；可在创建模型实例时设置，也可在单次调用时指定：

```python
from langchain_fireworks import ChatFireworks

model = ChatFireworks(model="accounts/fireworks/models/deepseek-v4-pro")
response = model.invoke(
    "Analyze the trade-offs between microservices and monolithic architectures",
    reasoning_effort="high",
)
```

> [!NOTE]
>
> 使用标准参数 `reasoning_effort` 需要 `langchain-fireworks>=1.5.2`。


请查看模型的[能力配置](/oss/langchain/models#model-profiles)，了解它支持哪些推理强度：

```python
model.profile["reasoning_effort_levels"]  # e.g. ['low', 'medium', 'high']
```

## API 参考 {#api-reference}

有关所有功能和配置选项的详细说明，请参阅 [`ChatFireworks`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks) 的 API 参考。
