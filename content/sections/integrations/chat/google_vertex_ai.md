---
title: "ChatVertexAI integration"
titleZh: "ChatVertexAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/google_vertex_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatVertexAI 聊天模型。"
integration:
  name: ChatVertexAI
  pypi: langchain-google-vertexai
  featured: true
  deprecated: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatVertexAI 集成

> [!WARNING]
>
> **已弃用**
>
> 此集成已弃用，将在未来版本中移除。请改用 [`ChatGoogleGenerativeAI`](/oss/integrations/chat/google_generative_ai)。详情见完整的[发行说明和迁移指南](https://github.com/langchain-ai/langchain-google/discussions/1422)。


Gemini Enterprise Agent Platform 提供 Google Cloud 上的所有基础模型，例如 `gemini-3.1-pro-preview` 和 `gemini-4-hydrogen`。最新可用模型的完整列表见 [Gemini Enterprise Agent Platform 文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/google-models)。

> [!INFO]
>
> **Gemini Enterprise Agent Platform 与 Gemini API 的区别**
>
> Gemini Enterprise Agent Platform 集成独立于 [Google Gemini API](/oss/integrations/chat/google_generative_ai/)。本文演示如何通过 Google Cloud Platform（GCP）使用企业版 Gemini。


> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatVertexAI`](https://reference.langchain.com/python/langchain-google-vertexai/chat_models/ChatVertexAI) 的 API 参考。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/google_vertex_ai) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatVertexAI`](https://reference.langchain.com/python/langchain-google-vertexai/chat_models/ChatVertexAI) | [`langchain-google-vertexai`](https://reference.langchain.com/python/langchain-google-vertexai) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-google-vertexai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-google-vertexai?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## 配置 {#setup}

要访问 Gemini Enterprise Agent Platform 模型，请创建 Google Cloud Platform 账号，设置凭据，并安装 `langchain-google-vertexai` 集成包。

### 凭据 {#credentials}

使用此集成需要满足以下任一条件：

- 已为运行环境配置凭据，例如通过 gcloud 或工作负载身份配置。
- 将服务账号 JSON 文件的路径设置为 `GOOGLE_APPLICATION_CREDENTIALS` 环境变量。

代码使用 `google.auth` 库。它先查找上述应用凭据变量，再查找系统级身份验证信息。

更多信息请参阅 `google.auth` 的 [API 参考](https://googleapis.dev/python/google-auth/latest/reference/google.auth.html#module-google.auth)。

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain Gemini Enterprise Agent Platform 集成由 `langchain-google-vertexai` 软件包提供：

```python
pip install -qU langchain-google-vertexai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_google_vertexai import ChatVertexAI

llm = ChatVertexAI(
    model="gemini-4-hydrogen",
    max_tokens=None,
    max_retries=6,
    stop=None,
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
AIMessage(content="J'adore programmer. \n", response_metadata={'is_blocked': False, 'safety_ratings': [{'category': 'HARM_CATEGORY_HATE_SPEECH', 'probability_label': 'NEGLIGIBLE', 'blocked': False}, {'category': 'HARM_CATEGORY_DANGEROUS_CONTENT', 'probability_label': 'NEGLIGIBLE', 'blocked': False}, {'category': 'HARM_CATEGORY_HARASSMENT', 'probability_label': 'NEGLIGIBLE', 'blocked': False}, {'category': 'HARM_CATEGORY_SEXUALLY_EXPLICIT', 'probability_label': 'NEGLIGIBLE', 'blocked': False}], 'usage_metadata': {'prompt_token_count': 20, 'candidates_token_count': 7, 'total_token_count': 27}}, id='run-7032733c-d05c-4f0c-a17a-6c575fdd1ae0-0', usage_metadata={'input_tokens': 20, 'output_tokens': 7, 'total_tokens': 27})
```

```python
print(ai_msg.content)
```

```text
J'adore programmer.
```

## 内置工具 {#built-in-tools}

Gemini 支持一系列在服务端执行的工具。

### Google 搜索 {#google-search}

> [!INFO]
>
> **需要 `langchain-google-vertexai>=2.0.11`**


Gemini 可以执行 Google 搜索，并[根据搜索结果生成有据可查的回复](https://ai.google.dev/gemini-api/docs/grounding)：

```python
from langchain_google_vertexai import ChatVertexAI

llm = ChatVertexAI(model="gemini-4-hydrogen").bind_tools([{"google_search": {}}])

response = llm.invoke("What is today's news?")
```

### 代码执行 {#code-execution}

> [!INFO]
>
> **需要 `langchain-google-vertexai>=2.0.25`**


Gemini 可以[生成并执行 Python 代码](https://ai.google.dev/gemini-api/docs/code-execution)：

```python
from langchain_google_vertexai import ChatVertexAI

llm = ChatVertexAI(model="gemini-4-hydrogen").bind_tools([{"code_execution": {}}])

response = llm.invoke("What is 3^3?")
```

---

## API 参考 {#api-reference}

有关所有功能和配置选项的详细说明，请参阅 [`ChatVertexAI`](https://reference.langchain.com/python/langchain-google-vertexai/chat_models/ChatVertexAI) 的 API 参考。
