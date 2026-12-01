---
title: "ChatGoogleGenerativeAI integration"
titleZh: "ChatGoogleGenerativeAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatGoogleGenerativeAI 对话模型。"
integration:
  name: ChatGoogleGenerativeAI
  pypi: langchain-google-genai
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatGoogleGenerativeAI 集成

通过 **Gemini Developer API** 或 **Gemini Enterprise Agent Platform** 可以访问 Google 的生成式 AI 模型，包括 Gemini 系列。Gemini Developer API 可通过 API 密钥快速配置，适合个人开发者。Gemini Enterprise Agent Platform 提供企业功能，并与 Google Cloud Platform 集成。

有关最新模型、模型 ID、功能和上下文窗口等信息，请参阅 [Google AI 文档](https://ai.google.dev/gemini-api/docs)。

> [!NOTE]
>
> **Gemini Enterprise Agent Platform 整合与兼容性**
>
> 从 `langchain-google-genai` 4.0.0 起，此软件包改用统一的 [`google-genai`](https://googleapis.github.io/python-genai/) SDK，取代旧版 [`google-ai-generativelanguage`](https://googleapis.dev/python/generativelanguage/latest/) SDK。
>
> 迁移后，可以通过 Gemini Developer API 或 Gemini Enterprise Agent Platform 上的 Gemini API 使用 Gemini 模型。它取代了 `langchain-google-vertexai` 中的部分类型，例如 `ChatVertexAI`。
>
> 请阅读[完整公告和迁移指南](https://github.com/langchain-ai/langchain-google/discussions/1422)。


> [!TIP]
>
> **API 参考**
>
> 有关全部功能和配置选项，请参阅 [`ChatGoogleGenerativeAI`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI) 的 API 参考。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/google_generative_ai) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatGoogleGenerativeAI`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI) | [`langchain-google-genai`](https://reference.langchain.com/python/langchain-google-genai) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-google-genai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-google-genai?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ |

## 配置 {#setup}

要访问 Google AI 模型，需要创建 Google 帐号、获取 Google AI API 密钥，并安装 `langchain-google-genai` 集成包。

### 安装 {#installation}

```python
pip install -U langchain-google-genai
```

### 凭据 {#credentials}

此集成支持两种后端：**Gemini Developer API** 和 **Gemini Enterprise Agent Platform**。系统会根据配置自动选择后端。

#### 选择后端 {#backend-selection}

按以下顺序选择后端：

1. 如果设置了 `GOOGLE_GENAI_USE_VERTEXAI` 环境变量，则使用该值。
2. 如果提供了 `credentials` 参数，则使用 Gemini Enterprise Agent Platform。
3. 如果提供了 `project` 参数，则使用 Gemini Enterprise Agent Platform。
4. 否则，使用 Gemini Developer API。

也可以显式设置 `vertexai=True` 或 `vertexai=False`，覆盖自动检测结果。


<details>
<summary>Gemini Developer API</summary>

**使用 API 密钥快速配置**

建议个人开发者或新用户采用此方法。

前往 [Google AI Studio](https://ai.google.dev/gemini-api/docs/api-key) 生成 API 密钥：

```python
import getpass
import os

if "GOOGLE_API_KEY" not in os.environ:
    os.environ["GOOGLE_API_KEY"] = getpass.getpass("Enter your Google AI API key: ")
```

此集成优先检查 `GOOGLE_API_KEY`，找不到时再查找 `GEMINI_API_KEY`。

</details>



<details>
<summary>Gemini Enterprise Agent Platform：API 密钥</summary>

**使用 API 密钥向 Gemini Enterprise Agent Platform 认证**

可以用 API 密钥认证，简化 Gemini Enterprise Agent Platform 的配置：

```bash
export GEMINI_API_KEY='your-api-key'
export GOOGLE_GENAI_USE_VERTEXAI=true
export GOOGLE_CLOUD_PROJECT='your-project-id'
```

也可以在代码中设置：

```python
from langchain_google_genai import ChatGoogleGenerativeAI

llm = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    api_key="your-api-key", # [!code highlight]
    project="your-project-id", # [!code highlight]
    vertexai=True, # [!code highlight]
)
```

</details>



<details>
<summary>Gemini Enterprise Agent Platform：凭据</summary>

**使用服务帐号或 ADC 访问 Gemini Enterprise Agent Platform**

设置[应用默认凭据（ADC）](https://cloud.google.com/docs/authentication/application-default-credentials)：

```bash
gcloud auth application-default login
```

设置 Google Cloud 项目：

```bash
export GOOGLE_CLOUD_PROJECT='your-project-id'
# Optional: set region (defaults to us-central1)
export GOOGLE_CLOUD_LOCATION='us-central1'
```

也可以使用服务帐号凭据：

```python
from google.oauth2 import service_account
from langchain_google_genai import ChatGoogleGenerativeAI

credentials = service_account.Credentials.from_service_account_file(
    "path/to/service-account.json",
    scopes=["https://www.googleapis.com/auth/cloud-platform"],
)

llm = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    credentials=credentials, # [!code highlight]
    project="your-project-id", # [!code highlight]
)
```

</details>


#### 环境变量 {#environment-variables}

| 变量 | 用途 | 后端 |
|----------|---------|---------|
| `GOOGLE_API_KEY` | API 密钥（首选） | 两者均可（见 `GOOGLE_GENAI_USE_VERTEXAI`） |
| `GEMINI_API_KEY` | API 密钥（备选） | 两者均可（见 `GOOGLE_GENAI_USE_VERTEXAI`） |
| `GOOGLE_GENAI_USE_VERTEXAI` | 是否强制使用 Gemini Enterprise Agent Platform 后端（`true`/`false`） | Gemini Enterprise Agent Platform |
| `GOOGLE_CLOUD_PROJECT` | Google Cloud 项目 ID | Gemini Enterprise Agent Platform |
| `GOOGLE_CLOUD_LOCATION` | Google Cloud 区域（默认值：`us-central1`） | Gemini Enterprise Agent Platform |

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成响应：


<details>
<summary>Gemini Developer API</summary>

```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # other params...
)
```

</details>



<details>
<summary>Gemini Enterprise Agent Platform</summary>

```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    project="your-project-id", # [!code highlight]
    location="us-central1",  # Optional, defaults to us-central1 [!code highlight]
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # other params...
)
```

只要提供 `project` 就会自动选用 Gemini Enterprise Agent Platform 后端，除非显式设置 `vertexai=False`。

</details>


> [!NOTE]
>
> **Gemini 3.0 及更新模型的温度**
>
> 如果未显式设置 `temperature`，且使用 Gemini 3.0 或更新模型，将按 Google GenAI API 的最佳实践把温度设为 `1.0`，而不是通常的默认值 `0.7`。Gemini 3.0 及更新模型使用 `0.7` 时，可能出现无限循环、推理性能下降或复杂任务失败。


全部可用模型参数见 [`ChatGoogleGenerativeAI`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI) 的 API 参考。

### 代理配置 {#proxy-configuration}

如果需要使用代理，请在初始化之前设置这些环境变量：

```bash
export HTTPS_PROXY='http://username:password@proxy_uri:port'
export SSL_CERT_FILE='path/to/cert.pem'  # Optional: custom SSL certificate
```

对于 SOCKS5 代理或更复杂的代理配置，请使用 `client_args` 参数：

```python
model = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    client_args={"proxy": "socks5://user:pass@host:port"},
)
```

### 自定义端点和请求头 {#custom-endpoints-and-headers}

使用 `base_url` 和 `additional_headers` 设置模型级 HTTP 选项，例如让请求通过内部网关：

```python
model = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    base_url="https://your-gemini-gateway.example.com",
    additional_headers={"X-Custom-Header": "value"},
)
```

要为一次请求指定请求头或其他 HTTP 选项，请在调用模型时提供 `http_options`：

```python
token = "..."
messages = [("human", "Hello!")]

response = model.invoke(
    messages,
    http_options={
        "headers": {
            "Authorization": f"Bearer {token}",
        }
    },
)
```

异步调用也支持相同的调用时选项：

```python
response = await model.ainvoke(
    messages,
    http_options={"headers": {"Authorization": f"Bearer {token}"}},
)
```

每次请求的 `http_options` 可以是字典或 `google.genai.types.HttpOptions` 对象。请求头字典会与模型级 `additional_headers` 合并，请求级的值优先。模型级的 `timeout` 和 `max_retries` 设置会保留，除非在 `http_options` 中显式覆盖 `timeout` 或 `retry_options`。

```python
from google.genai.types import HttpOptions

response = model.invoke(
    messages,
    http_options=HttpOptions(
        headers={"Authorization": f"Bearer {token}"},
    ),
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
ai_msg = model.invoke(messages)
ai_msg
```

```plaintext Gemini 3
AIMessage(content=[{'type': 'text', 'text': "J'adore la programmation.", 'extras': {'signature': 'EpoWCpc...'}}], additional_kwargs={}, response_metadata={'prompt_feedback': {'block_reason': 0, 'safety_ratings': []}, 'finish_reason': 'STOP', 'model_name': 'gemini-4-hydrogen', 'safety_ratings': [], 'model_provider': 'google_genai'}, id='lc_run--fb732b64-1ab4-4a28-b93b-dcfb2a164a3d-0', usage_metadata={'input_tokens': 21, 'output_tokens': 779, 'total_tokens': 800, 'input_token_details': {'cache_read': 0}, 'output_token_details': {'reasoning': 772}})
```

```plaintext Gemini 2.5
AIMessage(content="J'adore la programmation.", additional_kwargs={}, response_metadata={'prompt_feedback': {'block_reason': 0, 'safety_ratings': []}, 'finish_reason': 'STOP', 'model_name': 'gemini-2.5-flash', 'safety_ratings': []}, id='run-3b28d4b8-8a62-4e6c-ad4e-b53e6e825749-0', usage_metadata={'input_tokens': 20, 'output_tokens': 7, 'total_tokens': 27, 'input_token_details': {'cache_read': 0}})
```

> [!NOTE]
>
> **消息内容的形式**
>
> Gemini 3 系列模型使用内容块列表来保留[思考签名](#thought-signatures)。请用 `.text` 取得字符串内容：
>
> ```python
> response.content  # -> [{"type": "text", "text": "Hello!", "extras": {"signature": "EpQFCp..."}}]
> response.text     # -> "Hello!"
> ```
>
> Gemini 2.5 及更早的模型则在 `.content` 中返回普通字符串。


## 多模态用法 {#multimodal-usage}

Gemini 模型接受多模态输入（文本、图像、音频、视频和 PDF），部分模型还可以生成多模态输出。

### 受支持的输入方式 {#supported-input-methods}

| 方式 | [图像](#image-input) | [视频](#video-input) | [音频](#audio-input) | [PDF](#pdf-input) |
|--------|:-----:|:-----:|:-----:|:---:|
| [文件上传](#file-upload)（Files API） | ✅ | ✅ | ✅ | ✅ |
| 内联 Base64 数据 | ✅ | ✅ | ✅ | ✅ |
| HTTP/HTTPS URL* | ✅ | ✅ | ✅ | ✅ |
| GCS URI（`gs://...`） | ✅ | ✅ | ✅ | ✅ |

\* 视频输入对 YouTube URL 的支持目前处于预览阶段。

### 文件上传 {#file-upload}

可将文件上传到 Google 的服务器，再通过 URI 引用。此方式适用于 PDF、图像、视频和音频文件。

```python
import time
from google import genai
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()
model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

# Upload file to Google's servers
myfile = client.files.upload(file="/path/to/your/file.pdf")
while myfile.state.name == "PROCESSING":
    time.sleep(2)
    myfile = client.files.get(name=myfile.name)

# Reference by file_id in FileContentBlock
message = HumanMessage(
    content=[
        {"type": "text", "text": "What is in the document?"},
        {
            "type": "file",
            "file_id": myfile.uri,  # or myfile.name
            "mime_type": "application/pdf",
        },
    ]
)
response = model.invoke([message])
```

上传后，可以使用下文各种媒体类型示例中的 `file_id` 写法引用该文件。

### 图像输入 {#image-input}

使用采用列表内容格式的 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage) 同时提供图像和文本。

```python Image URL
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the image at the URL."},
        {
            "type": "image",
            "url": "https://picsum.photos/seed/picsum/200/300",
        },
    ]
)
response = model.invoke([message])
```

```python Chat Completions image_url format
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the image at the URL."},
        {"type": "image_url", "image_url": "https://picsum.photos/seed/picsum/200/300"},
    ]
)
response = model.invoke([message])
```

```python Base64 encoded
import base64
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

image_bytes = open("path/to/your/image.jpg", "rb").read()
image_base64 = base64.b64encode(image_bytes).decode("utf-8")
mime_type = "image/jpeg"

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the local image."},
        {
            "type": "image",
            "base64": image_base64,
            "mime_type": mime_type,
        },
    ]
)
response = model.invoke([message])
```

```python Uploaded file
import time
from google import genai
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()
model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

# Upload and wait for processing
myfile = client.files.upload(file="/path/to/image.jpg")
while myfile.state.name == "PROCESSING":
    time.sleep(2)
    myfile = client.files.get(name=myfile.name)

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this image."},
        {
            "type": "file",
            "file_id": myfile.uri,
            "mime_type": "image/jpeg",
        },
    ]
)
response = model.invoke([message])
```

其他受支持的图像格式：

- Google Cloud Storage URI（`gs://...`）。请确保服务帐号有权访问。

### PDF 输入 {#pdf-input}

同时提供 PDF 文件和文本作为输入。

```python URL
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the document in a sentence."},
        {
            "type": "image_url",  # (PDFs are treated as images)
            "image_url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        },
    ]
)
response = model.invoke([message])
```

```python Base64 encoded
import base64
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

pdf_bytes = open("path/to/your/document.pdf", "rb").read()
pdf_base64 = base64.b64encode(pdf_bytes).decode("utf-8")
mime_type = "application/pdf"

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the document in a sentence."},
        {
            "type": "file",
            "base64": pdf_base64,
            "mime_type": mime_type,
        },
    ]
)
response = model.invoke([message])
```

```python Uploaded file
import time
from google import genai
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()
model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

# Upload and wait for processing
myfile = client.files.upload(file="/path/to/document.pdf")
while myfile.state.name == "PROCESSING":
    time.sleep(2)
    myfile = client.files.get(name=myfile.name)

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the document in a sentence."},
        {
            "type": "file",
            "file_id": myfile.uri,
            "mime_type": "application/pdf",
        },
    ]
)
response = model.invoke([message])
```

### 音频输入 {#audio-input}

同时提供音频文件和文本作为输入。

```python URL
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this audio in a sentence."},
        {
            "type": "image_url",
            "image_url": "https://example.com/audio.mp3",
        },
    ]
)
response = model.invoke([message])
```

```python Base64 encoded
import base64
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

audio_bytes = open("path/to/your/audio.mp3", "rb").read()
audio_base64 = base64.b64encode(audio_bytes).decode("utf-8")
mime_type = "audio/mpeg"

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this audio in a sentence."},
        {
            "type": "audio",
            "base64": audio_base64,
            "mime_type": mime_type,
        },
    ]
)
response = model.invoke([message])
```

```python Uploaded file
import time
from google import genai
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()
model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

# Upload and wait for processing
myfile = client.files.upload(file="/path/to/audio.mp3")
while myfile.state.name == "PROCESSING":
    time.sleep(2)
    myfile = client.files.get(name=myfile.name)

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this audio in a sentence."},
        {
            "type": "file",
            "file_id": myfile.uri,
            "mime_type": "audio/mpeg",
        },
    ]
)
response = model.invoke([message])
```

### 视频输入 {#video-input}

同时提供视频文件和文本作为输入。

```python Base64 encoded
import base64
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

video_bytes = open("path/to/your/video.mp4", "rb").read()
video_base64 = base64.b64encode(video_bytes).decode("utf-8")
mime_type = "video/mp4"

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe what's in this video in a sentence."},
        {
            "type": "video",
            "base64": video_base64,
            "mime_type": mime_type,
        },
    ]
)
response = model.invoke([message])
```

```python Uploaded file
import time
from google import genai
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()
model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

# Upload and wait for processing
myfile = client.files.upload(file="/path/to/video.mp4")
while myfile.state.name == "PROCESSING":
    time.sleep(2)
    myfile = client.files.get(name=myfile.name)

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize the video in 3 sentences."},
        {
            "type": "file",
            "file_id": myfile.uri,
            "mime_type": "video/mp4",
        },
    ]
)
response = model.invoke([message])
```

```python YouTube URL
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize the video in 3 sentences."},
        {
            "type": "video",
            "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "mime_type": "video/mp4",
        },
    ]
)
response = model.invoke([message])
```

> [!NOTE]
>
> **YouTube 视频输入（预览）**
>
> - 仅支持公开视频，不支持私享视频或不公开列出的视频。
> - 免费层级：每天最多处理 8 小时的 YouTube 视频。


#### 智能体式视频理解 {#agentic-video-understanding}

[智能体式视频理解](https://ai.google.dev/gemini-api/docs/video-understanding#agentic-video-understanding)能让模型在视频中主动查找与提示词相关的内容。

> [!NOTE]
>
> 智能体式视频理解要求安装 `langchain-google-genai>=4.4.0`。


```python
from langchain.chat_models import init_chat_model

model = init_chat_model("google_genai:gemini-4-hydrogen")

message = {
    "role": "user",
    "content": [
        {
            "type": "video",
            "url": "https://www.youtube.com/watch?v=GbzEDgcuGJU",
            "mime_type": "video/mp4",
            "media_processing": "AGENTIC",
        },
        {"type": "text", "text": "What is deepagents in one sentence?"},
    ],
}
response = model.invoke([message])
print(response.text)
```

内联视频数据和通过 Files API 上传的视频也支持智能体式处理。

### 图像生成 {#image-generation}

部分模型可同时生成文本和图像。详情请参阅 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/image-generation)。

```python
import base64
from IPython.display import Image, display
from langchain.messages import AIMessage
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-2.5-flash-image") # [!code highlight]

response = model.invoke("Generate a photorealistic image of a cuddly cat wearing a hat.")

def _get_image_base64(response: AIMessage) -> None:
    image_block = next(
        block
        for block in response.content
        if isinstance(block, dict) and block.get("image_url")
    )
    return image_block["image_url"].get("url").split(",")[-1]

image_base64 = _get_image_base64(response)
display(Image(data=base64.b64decode(image_base64), width=300))
```

使用 `image_config` 控制图像尺寸和质量，详情见 [`genai.types.ImageConfig`](https://googleapis.github.io/python-genai/genai.html#genai.types.ImageConfig)。可以在实例化时设置（适用于所有调用），也可以按次调用覆盖：

```python
from langchain_google_genai import ChatGoogleGenerativeAI

# Set at instantiation (applies to all calls)
model = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash-image",
    image_config={"aspect_ratio": "16:9"}, # [!code highlight]
)

# Or override per call
response = model.invoke(
    "Generate a photorealistic image of a cuddly cat wearing a hat.",
    image_config={"aspect_ratio": "1:1"}, # [!code highlight]
)
```

默认情况下，图像生成模型可能同时返回文本和图像，例如“好的，这是……的图像”。

可设置 `response_modalities` 参数，要求模型仅返回图像：

```python Instantiation
from langchain_google_genai import ChatGoogleGenerativeAI, Modality

model = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash-image",
    response_modalities=[Modality.IMAGE],  # [!code highlight]
)

# All invocations will return only images
response = model.invoke("Generate a photorealistic image of a cuddly cat wearing a hat.")
```

```python Invocation
from langchain_google_genai import ChatGoogleGenerativeAI, Modality

model = ChatGoogleGenerativeAI(model="gemini-2.5-flash-image")

# Only this invocation will return images; others may return text+images
response = model.invoke(
    "Generate a photorealistic image of a cuddly cat wearing a hat.",
    response_modalities=[Modality.IMAGE], # [!code highlight]
)
```

### 音频生成 {#audio-generation}

部分模型可以生成音频文件。详情请参阅 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/speech-generation)。

> [!WARNING]
>
> **Gemini Enterprise Agent Platform 上的限制**
>
> 音频生成模型目前在 Gemini Enterprise Agent Platform 上处于有限预览阶段，可能需要加入许可名单。若使用 `vertexai=True` 调用文本转语音模型时遇到 `INVALID_ARGUMENT` 错误，可能需要将 Google Cloud 项目加入许可名单。
>
> 详情请参阅 [Google AI 论坛讨论](https://discuss.ai.google.dev/t/request-allowlist-access-for-audio-output-in-gemini-2-5-pro-flash-tts-vertex-ai/108067)。


```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-2.5-flash-preview-tts") # [!code highlight]

response = model.invoke("Please say The quick brown fox jumps over the lazy dog")

# Base64 encoded binary data of the audio
wav_data = response.additional_kwargs.get("audio")
with open("output.wav", "wb") as f:
    f.write(wav_data)
```

## 工具调用 {#tool-calling}

可以为模型绑定可调用的工具。

```python
from langchain.tools import tool
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI


# Define the tool
@tool(description="Get the current weather in a given location")
def get_weather(location: str) -> str:
    return "It's sunny."


# Initialize and bind (potentially multiple) tools to the model
model_with_tools = ChatGoogleGenerativeAI(model="gemini-4-hydrogen").bind_tools([get_weather])

# Step 1: Model generates tool calls
messages = [HumanMessage("What's the weather in Boston?")]
ai_msg = model_with_tools.invoke(messages)
messages.append(ai_msg)

# Check the tool calls in the response
print(ai_msg.tool_calls)

# Step 2: Execute tools and collect results
for tool_call in ai_msg.tool_calls:
    # Execute the tool with the generated arguments
    tool_result = get_weather.invoke(tool_call)
    messages.append(tool_result)

# Step 3: Pass results back to model for final response
final_response = model_with_tools.invoke(messages)
final_response
```

```text
[{'name': 'get_weather', 'args': {'location': 'Boston'}, 'id': '879b4233-901b-4bbb-af56-3771ca8d3a75', 'type': 'tool_call'}]
```

## 结构化输出 {#structured-output}

让模型按指定结构响应。详情请参阅 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/structured-output)。

```python
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel
from typing import Literal


class Feedback(BaseModel):
    sentiment: Literal["positive", "neutral", "negative"]
    summary: str


model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")
structured_model = model.with_structured_output(
    schema=Feedback.model_json_schema(), method="json_schema"
)

response = structured_model.invoke("The new UI is great!")
response["sentiment"]  # "positive"
response["summary"]  # "The user expresses positive..."
```

流式接收结构化输出时，请合并字典，不要使用 `+=`：

```python
stream = structured_model.stream("The interface is intuitive and beautiful!")
full = next(stream)
for chunk in stream:
    full.update(chunk)  # Merge dictionaries
print(full)  # Complete structured response
# -> {'sentiment': 'positive', 'summary': 'The user praises...'}
```

### 结构化输出方法 {#structured-output-methods}

结构化输出支持两种方法：

- **`method="json_schema"`（默认）**：使用 Gemini 原生结构化输出。它直接约束模型生成过程，不依赖后续处理工具调用，因此可靠性更高，建议采用。
- **`method="function_calling"`**：使用工具调用提取结构化数据。

### 将结构化输出与 Google 搜索结合 {#combining-structured-output-with-google-search}

使用 `with_structured_output(method="function_calling")` 时，不要在同一次调用中传入额外工具（例如 Google 搜索）。

若要在一次调用中同时得到结构化输出**和**搜索事实依据，请使用 `.bind()` 并传入 `response_mime_type` 和 `response_schema`，而不是调用 `with_structured_output`：

```python
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel


class MatchResult(BaseModel):
    winner: str
    final_match_score: str
    scorers: list[str]


llm = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

llm_with_search = llm.bind(
    tools=[{"google_search": {}}],
    response_mime_type="application/json",
    response_schema=MatchResult.model_json_schema(),
)

response = llm_with_search.invoke(
    "Search for details of the latest Euro championship final match."
)
```

这样可以在一次大语言模型调用中，使用 Gemini 的原生 JSON Schema 模式构造输出，同时使用 Google 搜索等工具提供事实依据。

## 追踪令牌用量 {#token-usage-tracking}

从响应元数据中读取令牌用量。

```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

result = model.invoke("Explain the concept of prompt engineering in one sentence.")

print(result.content)
print("\nUsage Metadata:")
print(result.usage_metadata)
```

```python
Prompt engineering is the art and science of crafting effective text prompts to elicit desired and accurate responses from large language models.

Usage Metadata:
{'input_tokens': 10, 'output_tokens': 24, 'total_tokens': 34, 'input_token_details': {'cache_read': 0}}
```

## 选择服务层级 {#choose-a-service-tier}

服务层级决定请求按哪一档价格和性能计费。可用 `flex` 为能容忍较高延迟的工作降低费用，或使用价格较高的 `priority` 降低延迟。省略此参数时，请求使用标准层级。

> [!NOTE]
>
> `service_tier` 要求安装 `langchain-google-genai>=4.4.0`。


可在模型上设置服务层级，也可以逐次请求传入：

```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    service_tier="flex",  # [!code highlight]
)

# Per request, overriding the model-level value
response = model.invoke("Summarize this transcript.", service_tier="priority")
```

允许的值为 `"standard"`、`"flex"` 和 `"priority"`。两个后端使用同样的值，但集成会按各自的要求传送：Gemini Developer API 接收请求正文中的字段，Gemini Enterprise Agent Platform 接收请求头。

必须同时为项目和模型启用该层级。层级不可用时，将返回 `400`，而不会回退到标准层级，避免按你未要求的价格计费：

```python
ClientError: 400 INVALID_ARGUMENT. Flex API is not supported for model: gemini-2.5-flash.
```

更多信息见 Gemini Developer API 的 [Flex](https://ai.google.dev/gemini-api/docs/flex-inference) 和 [Priority](https://ai.google.dev/gemini-api/docs/priority-inference) 指南，以及 Gemini Enterprise Agent Platform 的 [Flex](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/flex-paygo) 和 [Priority](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/priority-paygo) 指南。

## 思考支持 {#thinking-support}

部分 Gemini 模型支持配置思考深度，使用的参数取决于模型版本：

| 模型系列 | 参数 | 值 |
|---|---|---|
| Gemini 3+ | `thinking_level` | `"minimal"`、`"low"`、`"medium"`、`"high"`（Pro 的默认值）、`"xhigh"`（`gemini-4-hydrogen`） |
| Gemini 2.5 | `thinking_budget` | `0`（关闭）、`-1`（动态）或正整数（令牌上限） |

```python
from langchain_google_genai import ChatGoogleGenerativeAI

# Gemini 3+: use thinking_level
llm = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    thinking_level="low",  # [!code highlight]
)

response = llm.invoke("How many O's are in Google?")
```

`thinking_level` 是标准参数 [`reasoning_effort`](/oss/langchain/models#reasoning) 在 Gemini 中的原生名称。实例化或调用时均可互换使用。如果同时设置两者，以 `thinking_level` 为准。可在模型的[能力配置](/oss/langchain/models#model-profiles)中查看支持的级别和默认值：

```python
llm.profile["reasoning_effort_levels"]  # e.g. ['minimal', 'low', 'medium', 'high', 'xhigh']
llm.profile["reasoning_effort_default"]  # e.g. 'medium'
```

> [!NOTE]
>
> 若要使用标准参数 `reasoning_effort`，需要安装 `langchain-google-genai>=4.3.1`。


### Gemini 2.5 模型：`thinking_budget` {#gemini-25-models-thinking_budget}

对于 Gemini 2.5 模型，改用 `thinking_budget`，即整数形式的令牌数：

- 设为 `0` 可关闭思考（仅限支持此设置的模型）。
- 设为 `-1` 可启用动态思考（由模型决定）。
- 设为正整数可限制令牌用量。

```python
from langchain_google_genai import ChatGoogleGenerativeAI

llm = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    thinking_budget=1024,  # [!code highlight]
)
```

> [!WARNING]
>
> 并非所有模型都允许关闭思考。详情请参阅 [Gemini 模型文档](https://ai.google.dev/gemini-api/docs/models)。


### 查看模型的思考内容 {#viewing-model-thoughts}

要查看思考模型的推理内容，请设置 `include_thoughts=True`：

```python
from langchain_google_genai import ChatGoogleGenerativeAI

llm = ChatGoogleGenerativeAI(
    model="gemini-4-hydrogen",
    include_thoughts=True,  # [!code highlight]
)

response = llm.invoke("How many O's are in Google? How did you verify your answer?")
reasoning_tokens = response.usage_metadata["output_token_details"]["reasoning"]

print("Response:", response.content)
print("Reasoning tokens used:", reasoning_tokens)
```
```text
Response: [{'type': 'thinking', 'thinking': '**Analyzing and Cou...'}, {'type': 'text', 'text': 'There a...', 'extras': {'signature': 'EroR...'}}]
Reasoning tokens used: 672
```

关于思考的更多信息，请参阅 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/thinking)。

### 思考签名 {#thought-signatures}

[思考签名](https://ai.google.dev/gemini-api/docs/thinking)是模型推理内容的加密表示。Gemini API 是无状态的，思考签名让 Gemini 可以在多轮对话中保持思考上下文。

> [!NOTE]
>
> 如果未在工具调用响应中传回思考签名，Gemini 3 可能会报 4xx 错误。请升级至 `langchain-google-genai >= 3.1.0`，以确保能正确处理。


签名出现在 `AIMessage` 响应中：
- **文本块**：内容块内的 `extras.signature`。
- **工具调用**：`additional_kwargs["__gemini_function_call_thought_signatures__"]`。

在多轮对话中，将完整的 `AIMessage` 传回模型以保留签名。把 `AIMessage` 追加到消息列表时会自动完成，见上文的[工具调用](#tool-calling)示例。

> [!WARNING]
>
> **请勿手动重建消息。** 如果创建新的 `AIMessage` 而非传入原对象，签名会丢失，API 可能会拒绝请求。


## 内置工具 {#built-in-tools}

Google Gemini 支持多种内置工具，可按常规方式绑定到模型。

### Google 搜索 {#google-search}

详情请参阅 [Gemini 文档](https://ai.google.dev/gemini-api/docs/grounding/search-suggestions)。

```python Bind to model
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

model_with_search = model.bind_tools([{"google_search": {}}]) # [!code highlight]
response = model_with_search.invoke("When is the next total solar eclipse in US?")

response.content_blocks
```

```python Use on invocation
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

response = model.invoke(
    "When is the next total solar eclipse in US?",
    tools=[{"google_search": {}}], # [!code highlight]
)

response.content_blocks
```

```text
[{'type': 'text',
  'text': 'The next total solar eclipse visible in the contiguous United States will occur on...',
  'annotations': [{'type': 'citation',
    'id': 'abc123',
    'url': '<url for source 1>',
    'title': '<source 1 title>',
    'start_index': 0,
    'end_index': 99,
    'cited_text': 'The next total solar eclipse...',
    'extras': {'google_ai_metadata': {'web_search_queries': ['next total solar eclipse in US'],
       'grounding_chunk_index': 0,
       'confidence_scores': []}}},
   ...
```

### Google 地图 {#google-maps}

部分模型支持以 Google 地图作为事实依据。模型可以将 Gemini 的生成能力与 Google 地图中当前的实际位置数据结合，用于开发位置感知应用，提供准确的本地化回答。详情请参阅 [Gemini 文档](https://ai.google.dev/gemini-api/docs/maps-grounding)。

```python Bind to model
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

model_with_maps = model.bind_tools([{"google_maps": {}}]) # [!code highlight]
response = model_with_maps.invoke(
    "What are some good Italian restaurants near the Eiffel Tower in Paris?"
)
```

```python Use on invocation
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

response = model.invoke(
    "What are some good Italian restaurants near the Eiffel Tower in Paris?",
    tools=[{"google_maps": {}}], # [!code highlight]
)
```

响应将包含事实依据的元数据，其中有来自 Google 地图的位置信息。

也可通过 `tool_config` 和 `lat_lng` 提供具体位置作为上下文，适合需要围绕某个地理位置查询的场景。

```python Bind to model
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

# Provide location context (latitude and longitude)
model_with_maps = model.bind_tools(
    [{"google_maps": {}}], # [!code highlight]
    tool_config={
        "retrieval_config": {  # Eiffel Tower
            "lat_lng": { # [!code highlight]
                "latitude": 48.858844, # [!code highlight]
                "longitude": 2.294351, # [!code highlight]
            } # [!code highlight]
        }
    },
)

response = model_with_maps.invoke(
    "What Italian restaurants are within a 5 minute walk from here?"
)
```

```python Use on invocation
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

response = model.invoke(
    "What Italian restaurants are within a 5 minute walk from here?",
    tools=[{"google_maps": {}}], # [!code highlight]
    tool_config={
        "retrieval_config": {  # Eiffel Tower
            "lat_lng": { # [!code highlight]
                "latitude": 48.858844, # [!code highlight]
                "longitude": 2.294351, # [!code highlight]
            } # [!code highlight]
        }
    },
)
```

### URL 上下文 {#url-context}

URL 上下文工具让模型能访问和分析你在提示词中提供的网址内容。它适合用来总结网页、从不同来源提取数据，或回答有关在线内容的问题。详情和限制请参阅 [Gemini 文档](https://ai.google.dev/gemini-api/docs/url-context)。

```python Bind to model
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

model_with_url_context = model.bind_tools([{"url_context": {}}]) # [!code highlight]
response = model_with_url_context.invoke(
    "Summarize the content at https://docs.langchain.com"
)
```

```python Use on invocation
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

response = model.invoke(
    "Summarize the content at https://docs.langchain.com",
    tools=[{"url_context": {}}], # [!code highlight]
)
```

### 代码执行 {#code-execution}

详情请参阅 [Gemini 文档](https://ai.google.dev/gemini-api/docs/code-execution?lang=python)。

```python Bind to model
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

model_with_code_interpreter = model.bind_tools([{"code_execution": {}}]) # [!code highlight]
response = model_with_code_interpreter.invoke("Use Python to calculate 3^3.")

response.content_blocks
```

```python Use on invocation
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

response = model.invoke(
    "Use Python to calculate 3^3.",
    tools=[{"code_execution": {}}], # [!code highlight]
)

response.content_blocks
```

```text
[{'type': 'server_tool_call',
  'name': 'code_interpreter',
  'args': {'code': 'print(3**3)', 'language': <Language.PYTHON: 1>},
  'id': '...'},
 {'type': 'server_tool_result',
  'tool_call_id': '',
  'status': 'success',
  'output': '27\n',
  'extras': {'block_type': 'code_execution_result',
   'outcome': <Outcome.OUTCOME_OK: 1>}},
 {'type': 'text', 'text': 'The calculation of 3 to the power of 3 is 27.'}]
```

### 计算机操作 {#computer-use}

Gemini 2.5 计算机操作模型（`gemini-2.5-computer-use-preview-10-2025`）可以与浏览器环境交互，自动执行点击、输入文字和滚动等网页操作。

> [!WARNING]
>
> **预览模型的限制**
>
> 计算机操作模型处于预览阶段，可能表现异常。请始终监督自动化任务，不要将其用于处理敏感数据或执行关键操作。安全最佳实践见 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/computer-use)。


```python Bind to model
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-2.5-computer-use-preview-10-2025") # [!code highlight]
model_with_computer = model.bind_tools([{"computer_use": {}}]) # [!code highlight]

response = model_with_computer.invoke("Please navigate to example.com")

response.content_blocks
```

```python Use on invocation
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-2.5-computer-use-preview-10-2025") # [!code highlight]

response = model.invoke(
    "Please navigate to example.com",
    tools=[{"computer_use": {}}], # [!code highlight]
)

response.content_blocks
```

```text
[{'type': 'tool_call',
  'id': '08a8b175-16ab-4861-8965-b736d5d4dd7e',
  'name': 'open_web_browser',
  'args': {}}]
```

可以配置运行环境，也可以禁止特定界面操作：

```python Advanced configuration
from langchain_google_genai import ChatGoogleGenerativeAI, Environment

model = ChatGoogleGenerativeAI(model="gemini-2.5-computer-use-preview-10-2025") # [!code highlight]

# Specify the environment (browser is default)
model_with_computer = model.bind_tools(
    [{"computer_use": {"environment": Environment.ENVIRONMENT_BROWSER}}] # [!code highlight]
)

# Exclude specific UI actions
model_with_computer = model.bind_tools(
    [
        {
            "computer_use": {
                "environment": Environment.ENVIRONMENT_BROWSER,
                "excludedPredefinedFunctions": [ # [!code highlight]
                    "drag_and_drop", # [!code highlight]
                    "key_combination", # [!code highlight]
                ], # [!code highlight]
            }
        }
    ]
)

response = model_with_computer.invoke("Search for Python tutorials")
```

模型会返回表示界面操作的函数调用（如 `click_at`、`type_text_at`、`scroll`），其中包含归一化坐标。你需要在浏览器自动化框架中实现这些操作。

## 安全设置 {#safety-settings}

Gemini 模型提供默认的安全设置，也可以覆盖这些设置。如果模型返回许多 `'Safety Warnings'`，可调整模型的 `safety_settings` 属性。例如，要关闭危险内容类别的安全屏蔽，可按以下方式构造大语言模型：

```python
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    HarmBlockThreshold,
    HarmCategory,
)

llm = ChatGoogleGenerativeAI(
        model="gemini-4-hydrogen",
        safety_settings={
        HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
    },
)
```

可用的类别和阈值列表见 Google 的[安全设置指南](https://ai.google.dev/gemini-api/docs/safety-settings)。

## 上下文缓存 {#context-caching}

上下文缓存可存储和复用 PDF、图像等内容。`cached_content` 参数接受通过 Google Generative AI API 创建的缓存名称。


<details>
<summary>单文件示例</summary>


缓存并查询单个文件。

```python
import time
from google import genai
from google.genai import types
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()

# Upload file
file = client.files.upload(file="path/to/your/file")
while file.state.name == "PROCESSING":
    time.sleep(2)
    file = client.files.get(name=file.name)

# Create cache
model = "gemini-4-hydrogen"
cache = client.caches.create(
    model=model,
    config=types.CreateCachedContentConfig(
        display_name="Cached Content",
        system_instruction=(
            "You are an expert content analyzer, and your job is to answer "
            "the user's query based on the file you have access to."
        ),
        contents=[file],
        ttl="300s",
    ),
)

# Query with LangChain
llm = ChatGoogleGenerativeAI(
    model=model,
    cached_content=cache.name,
)
message = HumanMessage(content="Summarize the main points of the content.")
llm.invoke([message])
```


</details>



<details>
<summary>多文件示例</summary>


使用 `Part` 缓存两个文件，并一起查询。

```python
import time
from google import genai
from google.genai.types import CreateCachedContentConfig, Content, Part
from langchain.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI

client = genai.Client()

# Upload files
file_1 = client.files.upload(file="./file1")
while file_1.state.name == "PROCESSING":
    time.sleep(2)
    file_1 = client.files.get(name=file_1.name)

file_2 = client.files.upload(file="./file2")
while file_2.state.name == "PROCESSING":
    time.sleep(2)
    file_2 = client.files.get(name=file_2.name)

# Create cache with multiple files
contents = [
    Content(
        role="user",
        parts=[
            Part.from_uri(file_uri=file_1.uri, mime_type=file_1.mime_type),
            Part.from_uri(file_uri=file_2.uri, mime_type=file_2.mime_type),
        ],
    )
]
model = "gemini-4-hydrogen"
cache = client.caches.create(
    model=model,
    config=CreateCachedContentConfig(
        display_name="Cached Contents",
        system_instruction=(
            "You are an expert content analyzer, and your job is to answer "
            "the user's query based on the files you have access to."
        ),
        contents=contents,
        ttl="300s",
    ),
)

# Query with LangChain
llm = ChatGoogleGenerativeAI(
    model=model,
    cached_content=cache.name,
)
message = HumanMessage(
    content="Provide a summary of the key information across both files."
)
llm.invoke([message])
```


</details>


上下文缓存的更多信息见 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/caching?lang=python)。

## 响应元数据 {#response-metadata}

从模型的响应中读取响应元数据。

```python
from langchain_google_genai import ChatGoogleGenerativeAI

llm = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")

response = llm.invoke("Hello!")
response.response_metadata
```

```text
{'prompt_feedback': {'block_reason': 0, 'safety_ratings': []},
 'finish_reason': 'STOP',
 'model_name': 'gemini-4-hydrogen',
 'safety_ratings': [],
 'model_provider': 'google_genai'}
```

---

## API 参考 {#api-reference}

有关全部功能和配置选项，请查阅 [`ChatGoogleGenerativeAI`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI) 的 API 参考。
