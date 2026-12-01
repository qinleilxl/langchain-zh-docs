---
title: "ChatGroq integration"
titleZh: "ChatGroq 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/groq"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatGroq 聊天模型。"
integration:
  name: ChatGroq
  pypi: langchain-groq
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatGroq 集成

> [!WARNING]
>
> 本文介绍 AI 硬件与软件公司 [Groq](https://console.groq.com/docs/overview)。如果要使用 [xAI](https://docs.x.ai/docs/overview) 提供的 Grok 模型，请参阅 [xAI 提供商文档](/oss/integrations/providers/xai)。


> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatGroq`](https://reference.langchain.com/python/langchain-groq/chat_models/ChatGroq) 的 API 参考。


Groq 的完整模型列表见其[文档](https://console.groq.com/docs/models?utm_source=langchain)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/groq) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatGroq`](https://reference.langchain.com/python/langchain-groq/chat_models/ChatGroq) | [`langchain-groq`](https://reference.langchain.com/python/langchain-groq) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-groq?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-groq?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming#llm-tokens) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |

## 配置 {#setup}

要访问 Groq 模型，请创建 Groq 账号、获取 API 密钥，并安装 `langchain-groq` 集成包。

### 凭据 {#credentials}

前往 [Groq 控制台](https://console.groq.com/login?utm_source=langchain&utm_content=chat_page) 注册并生成 API 密钥，然后设置 `GROQ_API_KEY` 环境变量：

```python
import getpass
import os

if "GROQ_API_KEY" not in os.environ:
    os.environ["GROQ_API_KEY"] = getpass.getpass("Enter your Groq API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain Groq 集成由 `langchain-groq` 软件包提供：

```python
pip install -qU langchain-groq
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全。

> [!NOTE]
>
> **推理格式**
>
> 如果设置 `reasoning_format`，请确保所用模型支持此参数。受支持的模型见 [Groq 文档](https://console.groq.com/docs/reasoning)。
>


```python
from langchain_groq import ChatGroq

llm = ChatGroq(
    model="qwen/qwen3-32b",
    temperature=0,
    max_tokens=None,
    reasoning_format="parsed",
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
AIMessage(content="J'aime la programmation.", additional_kwargs={'reasoning_content': 'Okay, so I need to translate the sentence "I love programming." into French. Let me think about how to approach this. \n\nFirst, I know that "I" in French is "Je." That\'s straightforward. Now, the verb "love" in French is "aime" when referring to oneself. So, "I love" would be "J\'aime." \n\nNext, the word "programming." In French, programming is "la programmation." But wait, in French, when you talk about loving an activity, you often use the definite article. So, it would be "la programmation." \n\nPutting it all together, "I love programming" becomes "J\'aime la programmation." That sounds right. I think that\'s the correct translation. \n\nI should double-check to make sure I\'m not missing anything. Maybe I can think of similar phrases. For example, "I love reading" is "J\'aime lire," but when it\'s a noun, like "I love music," it\'s "J\'aime la musique." So, yes, using "la programmation" makes sense here. \n\nI don\'t think I need to change anything else. The sentence structure in French is Subject-Verb-Object, just like in English, so "J\'aime la programmation" should be correct. \n\nI guess another way to say it could be "J\'adore la programmation," using "adore" instead of "aime," but "aime" is more commonly used in this context. So, sticking with "J\'aime la programmation" is probably the best choice.\n'}, response_metadata={'token_usage': {'completion_tokens': 346, 'prompt_tokens': 23, 'total_tokens': 369, 'completion_time': 1.447541218, 'prompt_time': 0.000983386, 'queue_time': 0.009673684, 'total_time': 1.448524604}, 'model_name': 'deepseek-r1-distill-llama-70b', 'system_fingerprint': 'fp_e98d30d035', 'finish_reason': 'stop', 'logprobs': None}, id='run--5679ae4f-f4e8-4931-bcd5-7304223832c0-0', usage_metadata={'input_tokens': 23, 'output_tokens': 346, 'total_tokens': 369})
```

```python
print(ai_msg.content)
```

```text
J'aime la programmation.
```

## 视觉 {#vision}

Groq 的部分模型具有视觉能力，可以同时接收图像和文本提示。

> [!NOTE]
>
> **具有视觉能力的模型**
>
> - `meta-llama/llama-4-scout-17b-16e-instruct`
> - `meta-llama/llama-4-maverick-17b-128e-instruct`
>
> 最新视觉模型列表见 [Groq 文档](https://console.groq.com/docs/vision)。


```python
from langchain_groq import ChatGroq
from langchain.messages import HumanMessage

llm = ChatGroq(model="meta-llama/llama-4-scout-17b-16e-instruct")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this image in detail."},
        {
            "type": "image_url",
            "image_url": {"url": "https://example.com/image.jpg"},
        },
    ]
)

response = llm.invoke([message])
print(response.content)
```

> [!TIP]
>
> **图像 URL 要求**
>
> Groq 直接从 URL 获取图像，请确保图像 URL 满足以下要求：
> - 可公开访问，无需身份验证。
> - 直接返回图像，不发生重定向。
> - 每次请求的图像大小上限为 20 MB。


---

## API 参考 {#api-reference}

有关 `ChatGroq` 所有功能和配置的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-groq/chat_models/ChatGroq)。
