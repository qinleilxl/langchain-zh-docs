---
source: https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI
title: ChatGoogleGenerativeAI
kind: class
descriptionZh: Google GenAI 的 Gemini 聊天模型接口。
status: translated
qualifiedName: langchain_google_genai.chat_models.ChatGoogleGenerativeAI
version: 4.5.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain-google/blob/b9115a3f63cbb2a9731ff72e9bbc3991bd1cfbdd/libs/genai/langchain_google_genai/chat_models.py#L2229
licenseSource: https://github.com/langchain-ai/langchain-google/blob/b9115a3f63cbb2a9731ff72e9bbc3991bd1cfbdd/libs/genai/LICENSE
---

Google GenAI 聊天模型集成。


## 签名 {#signature}



```python
ChatGoogleGenerativeAI(
    self,
    kwargs: Any = {},
)
```


## 说明和示例 {#description}


**配置：**


### 支持 Vertex AI 平台


自 `langchain-google-genai` 4.0.0 起提供。

`ChatGoogleGenerativeAI` 现支持 **Gemini Developer API** 和 **Vertex AI 平台**两个后端。

**使用 Gemini Developer API（最简单的方式）：**

1. 设置 `GOOGLE_API_KEY` 环境变量（推荐），或者
2. 通过 `api_key` 参数传入 API 密钥。


```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview", api_key="...")
```

**使用 API 密钥连接 Vertex AI 平台：**


```bash
export GEMINI_API_KEY='your-api-key'
export GOOGLE_GENAI_USE_VERTEXAI=true
export GOOGLE_CLOUD_PROJECT='your-project-id'
```


```python
model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")
# Or explicitly:
model = ChatGoogleGenerativeAI(
    model="gemini-3.1-pro-preview",
    api_key="...",
    project="your-project-id",
    vertexai=True,
)
```

**使用凭据连接 Vertex AI：**


```python
model = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash",
    project="your-project-id",
    # Uses Application Default Credentials (ADC)
)
```

**自动选择后端**（当 `vertexai=None` 或未指定时）：

1. 若已设置环境变量 `GOOGLE_GENAI_USE_VERTEXAI`，按该值选择。
2. 若提供 `credentials` 参数，使用 Vertex AI。
3. 若提供 `project` 参数，使用 Vertex AI。
4. 否则使用 Gemini Developer API。

**环境变量：**

| 变量 | 用途 | 后端 |
|----------|---------|---------|
| `GOOGLE_API_KEY` | API 密钥（首选） | 两者（见 `GOOGLE_GENAI_USE_VERTEXAI`） |
| `GEMINI_API_KEY` | API 密钥（备用） | 两者（见 `GOOGLE_GENAI_USE_VERTEXAI`） |
| `GOOGLE_GENAI_USE_VERTEXAI` | 是否强制使用 Vertex AI 后端（`true` 或 `false`） | Vertex AI |
| `GOOGLE_CLOUD_PROJECT` | GCP 项目 ID | Vertex AI |
| `GOOGLE_CLOUD_LOCATION` | GCP 区域（默认：`global`） | Vertex AI |
| `HTTPS_PROXY` | HTTP/HTTPS 代理 URL | 两者 |
| `SSL_CERT_FILE` | 自定义 SSL 证书文件 | 两者 |

为保证向后兼容，先检查 `GOOGLE_API_KEY`。`GEMINI_API_KEY` 是后来加入的，以便名称更贴合 API 的品牌。

**代理配置：**

请在初始化前设置：


```bash
export HTTPS_PROXY='http://username:password@proxy_uri:port'
export SSL_CERT_FILE='path/to/cert.pem'  # Optional: custom SSL certificate
```

如需使用 SOCKS5 代理或进行高级代理配置，请使用 `client_args` 参数：


```python
model = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash",
    client_args={"proxy": "socks5://user:pass@host:port"},
)
```


### 创建实例



```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")
model.invoke("Write me a ballad about LangChain")
```


### 调用模型



```python
messages = [
    ("system", "Translate the user sentence to French."),
    ("human", "I love programming."),
]
model.invoke(messages)
```


```python
AIMessage(
    content=[
        {
            "type": "text",
            "text": "**J'adore la programmation.**\n\nYou can also say:...",
            "extras": {"signature": "Eq0W..."},
        }
    ],
    additional_kwargs={},
    response_metadata={
        "prompt_feedback": {"block_reason": 0, "safety_ratings": []},
        "finish_reason": "STOP",
        "model_name": "gemini-3.1-pro-preview",
        "safety_ratings": [],
        "model_provider": "google_genai",
    },
    id="lc_run--63a04ced-6b63-4cf6-86a1-c32fa565938e-0",
    usage_metadata={
        "input_tokens": 12,
        "output_tokens": 826,
        "total_tokens": 838,
        "input_token_details": {"cache_read": 0},
        "output_token_details": {"reasoning": 777},
    },
)
```


#### `content` 的格式


`content` 的结构可能因所选模型而异。详见[调用文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#invocation)。


### 流式输出



```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.5-flash")

for chunk in model.stream(messages):
    print(chunk)
```


```python
AIMessageChunk(
    content="J",
    response_metadata={"finish_reason": "STOP", "safety_ratings": []},
    id="run-e905f4f4-58cb-4a10-a960-448a2bb649e3",
    usage_metadata={
        "input_tokens": 18,
        "output_tokens": 1,
        "total_tokens": 19,
    },
)
AIMessageChunk(
    content="'adore programmer. \\n",
    response_metadata={
        "finish_reason": "STOP",
        "safety_ratings": [
            {
                "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
            {
                "category": "HARM_CATEGORY_HATE_SPEECH",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
            {
                "category": "HARM_CATEGORY_HARASSMENT",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
            {
                "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
        ],
    },
    id="run-e905f4f4-58cb-4a10-a960-448a2bb649e3",
    usage_metadata={
        "input_tokens": 18,
        "output_tokens": 5,
        "total_tokens": 23,
    },
)
```

若要从流式返回的片段合并出完整的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 消息：


```python
stream = model.stream(messages)
full = next(stream)
for chunk in stream:
    full += chunk
full
```


```python
AIMessageChunk(
    content="J'adore programmer. \\n",
    response_metadata={
        "finish_reason": "STOPSTOP",
        "safety_ratings": [
            {
                "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
            {
                "category": "HARM_CATEGORY_HATE_SPEECH",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
            {
                "category": "HARM_CATEGORY_HARASSMENT",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
            {
                "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
                "probability": "NEGLIGIBLE",
                "blocked": False,
            },
        ],
    },
    id="run-3ce13a42-cd30-4ad7-a684-f1f0b37cdeec",
    usage_metadata={
        "input_tokens": 36,
        "output_tokens": 6,
        "total_tokens": 42,
    },
)
```


#### `content` 的格式


`content` 的结构可能因所选模型而异。详见[调用文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#invocation)。


### 异步调用



```python
await model.ainvoke(messages)

# stream:
async for chunk in (await model.astream(messages))

# batch:
await model.abatch([messages])
```


### 工具调用


详见[工具调用文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#tool-calling)。


```python
from pydantic import BaseModel, Field

class GetWeather(BaseModel):
    '''Get the current weather in a given location'''

    location: str = Field(
        ..., description="The city and state, e.g. San Francisco, CA"
    )

class GetPopulation(BaseModel):
    '''Get the current population in a given location'''

    location: str = Field(
        ..., description="The city and state, e.g. San Francisco, CA"
    )

llm_with_tools = llm.bind_tools([GetWeather, GetPopulation])
ai_msg = llm_with_tools.invoke(
    "Which city is hotter today and which is bigger: LA or NY?"
)
ai_msg.tool_calls
```


```python
[
    {
        "name": "GetWeather",
        "args": {"location": "Los Angeles, CA"},
        "id": "c186c99f-f137-4d52-947f-9e3deabba6f6",
    },
    {
        "name": "GetWeather",
        "args": {"location": "New York City, NY"},
        "id": "cebd4a5d-e800-4fa5-babd-4aa286af4f31",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "Los Angeles, CA"},
        "id": "4f92d897-f5e4-4d34-a3bc-93062c92591e",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "New York City, NY"},
        "id": "634582de-5186-4e4b-968b-f192f0a93678",
    },
]
```


### 结构化输出


详见[结构化输出文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#structured-output)。


```python
from typing import Optional

from pydantic import BaseModel, Field

class Joke(BaseModel):
    '''Joke to tell user.'''

    setup: str = Field(description="The setup of the joke")
    punchline: str = Field(description="The punchline to the joke")
    rating: Optional[int] = Field(
        description="How funny the joke is, from 1 to 10"
    )

# Default method uses json_schema for reliable structured output
structured_model = model.with_structured_output(Joke)
structured_model.invoke("Tell me a joke about cats")

# Alternative: use function_calling method (less reliable)
structured_model_fc = model.with_structured_output(
    Joke, method="function_calling"
)
```


```python
Joke(
    setup="Why are cats so good at video games?",
    punchline="They have nine lives on the internet",
    rating=None,
)
```

有两种结构化输出方式：

* `method='json_schema'`（默认）：使用 Gemini 原生的结构化输出 API。

Google GenAI SDK 会自动转换架构，确保与 Gemini 兼容。具体包括：

- 内联 `$defs` 定义，确保联合类型正常工作。
- 解析嵌套架构中的 `$ref` 引用。
- 保留属性的顺序。
- 支持分块流式传输部分 JSON。

此方式使用 Gemini 的 `response_json_schema` API 参数。详见 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/structured-output)。推荐使用这一方式，因为它直接约束模型生成过程，可靠性更高。

* `method='function_calling'`：通过工具调用提取结构化数据。不如 `json_schema` 可靠，但兼容所有模型。


### 图片输入


详见[图片输入文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#image-input)。


```python
import base64
import httpx
from langchain.messages import HumanMessage

image_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Gfp-wisconsin-madison-the-nature-boardwalk.jpg/2560px-Gfp-wisconsin-madison-the-nature-boardwalk.jpg"
image_data = base64.b64encode(httpx.get(image_url).content).decode("utf-8")
message = HumanMessage(
    content=[
        {"type": "text", "text": "describe the weather in this image"},
        {
            "type": "image_url",
            "image_url": {"url": f"data:image/jpeg;base64,{image_data}"},
        },
    ]
)
ai_msg = model.invoke([message])
ai_msg.content
```


```txt
The weather in this image appears to be sunny and pleasant. The sky is a bright
blue with scattered white clouds, suggesting fair weather. The lush green grass
and trees indicate a warm and possibly slightly breezy day. There are no...
```


### PDF 输入


详见 [PDF 输入文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#pdf-input)。


```python
import base64
from langchain.messages import HumanMessage

pdf_bytes = open("/path/to/your/test.pdf", "rb").read()
pdf_base64 = base64.b64encode(pdf_bytes).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "describe the document in a sentence"},
        {
            "type": "file",
            "source_type": "base64",
            "mime_type": "application/pdf",
            "data": pdf_base64,
        },
    ]
)
ai_msg = model.invoke([message])
```


### 音频输入


详见[音频输入文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#audio-input)。


```python
import base64
from langchain.messages import HumanMessage

audio_bytes = open("/path/to/your/audio.mp3", "rb").read()
audio_base64 = base64.b64encode(audio_bytes).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "summarize this audio in a sentence"},
        {
            "type": "file",
            "source_type": "base64",
            "mime_type": "audio/mp3",
            "data": audio_base64,
        },
    ]
)
ai_msg = model.invoke([message])
```


### 视频输入


详见[视频输入文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#video-input)。


```python
import base64
from langchain.messages import HumanMessage

video_bytes = open("/path/to/your/video.mp4", "rb").read()
video_base64 = base64.b64encode(video_bytes).decode("utf-8")

message = HumanMessage(
    content=[
        {
            "type": "text",
            "text": "describe what's in this video in a sentence",
        },
        {
            "type": "file",
            "source_type": "base64",
            "mime_type": "video/mp4",
            "data": video_base64,
        },
    ]
)
ai_msg = model.invoke([message])
```

也可以直接传入 YouTube URL：


```python
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

message = HumanMessage(
    content=[
        {
            "type": "media",
            "file_uri": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        },
        {"type": "text", "text": "Summarize the video in 3 sentences."},
    ]
)
response = model.invoke([message])
print(response.text)
```

默认对视频输入进行静态处理，以固定速率抽取画面。对 Gemini 3 及更新的模型，可将 `media_processing` 设为 `"AGENTIC"`，让模型自己浏览时间轴，只加载所需帧，从而在处理长视频时减少 token 用量。只要指定了 `media_processing`，就必须提供 `mime_type`：


```python
model = ChatGoogleGenerativeAI(model="gemini-3.7-flash")

message = HumanMessage(
    content=[
        {
            "type": "video",
            "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "mime_type": "video/mp4",
            "media_processing": "AGENTIC",
        },
        {"type": "text", "text": "Summarize the video in 3 sentences."},
    ]
)
response = model.invoke([message])
```

通过 Files API 上传的视频使用 `file_id`，每个视频可单独指定模式，因此同一请求中可以混用不同模式：


```python
from google import genai

client = genai.Client()
lecture = client.files.upload(file="lecture.mp4")
experiment = client.files.upload(file="experiment.mp4")
# Wait for `client.files.get(name=...).state` to reach `ACTIVE` first.

message = HumanMessage(
    content=[
        {
            "type": "video",
            "file_id": lecture.uri,
            "mime_type": lecture.mime_type,
            "media_processing": "AGENTIC",
        },
        {
            "type": "video",
            "file_id": experiment.uri,
            "mime_type": experiment.mime_type,
            "media_processing": "STATIC",
        },
        {"type": "text", "text": "Compare the lecture with the experiment."},
    ]
)
response = model.invoke([message])
```

也可以内联 Base64 编码的数据，但仍受常规请求大小限制：


```python
import base64
from pathlib import Path

message = HumanMessage(
    content=[
        {
            "type": "video",
            "base64": base64.b64encode(Path("clip.mp4").read_bytes()).decode(),
            "mime_type": "video/mp4",
            "media_processing": "AGENTIC",
        },
        {"type": "text", "text": "What happens at 00:11?"},
    ]
)
response = model.invoke([message])
```


### 生成图片


详见[图片生成文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#image-generation)。


### 生成音频


详见[音频生成文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#audio-generation)。


#### Vertex AI 兼容性


在 Vertex AI 上，音频生成（TTS）模型目前处于预览阶段，可能需要加入许可名单。如果使用 TTS 模型并设定 `vertexai=True` 时收到 `INVALID_ARGUMENT` 错误，可能是项目尚未获准访问。

详见 [Google AI 论坛上的相关帖子](https://discuss.ai.google.dev/t/request-allowlist-access-for-audio-output-in-gemini-2-5-pro-flash-tts-vertex-ai/108067)。


### 上传文件


也可以把文件上传到 Google 服务器，然后通过 URI 引用。

支持 PDF、图片、视频和音频文件。


```python
import time
from google import genai
from langchain.messages import HumanMessage

client = genai.Client()

myfile = client.files.upload(file="/path/to/your/sample.pdf")
while myfile.state.name == "PROCESSING":
    time.sleep(2)
    myfile = client.files.get(name=myfile.name)

message = HumanMessage(
    content=[
        {"type": "text", "text": "What is in the document?"},
        {
            "type": "media",
            "file_uri": myfile.uri,
            "mime_type": "application/pdf",
        },
    ]
)
ai_msg = model.invoke([message])
```


### 思考与推理


详见[推理支持文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#thinking-support)。

Gemini 3 及更新的模型使用 [`thinking_level`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/thinking_level) 控制推理深度。可用级别和默认值因模型而异。请在 `model.profile` 中查看 `reasoning_effort_levels` 和 `reasoning_effort_default`。


```python
model = ChatGoogleGenerativeAI(
    model="gemini-3.1-pro-preview",
    thinking_level="low",  # For faster, lower-latency responses
)
```

Gemini 2.5 模型使用 `thinking_budget`（一个整数 token 数）控制推理。支持时可设为 `0` 禁用思考，或设为 `-1` 启用动态思考。

有关推理模型的详情，请查阅 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/thinking)。

要查看推理模型的思考摘要，请设定 `include_thoughts=True`，使响应包含模型的推理摘要。


```python
model = ChatGoogleGenerativeAI(
    model="gemini-3.1-pro-preview",
    include_thoughts=True,
)
ai_msg = model.invoke("How many 'r's are in the word 'strawberry'?")
```


### 思考签名


Gemini 3 及更新的模型会返回*思考签名*，即模型内部推理的加密表示。

在涉及工具调用的多轮对话中，必须将完整的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 传回模型以保留这些签名。将该 `AIMessage` 追加到消息列表即可自动做到这一点。

有关详情和代码示例，请参阅 [LangChain 文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#thought-signatures)。

关于思考签名的更多细节，请参阅 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/thinking)。


### Google 搜索


详见 [Google 搜索文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#google-search)。


```python
model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")
response = model.invoke(
    "When is the next total solar eclipse in US?",
    tools=[{"google_search": {}}],
)
response.content_blocks
```

也可以将工具绑定到模型，以便在多次调用中复用：


```python
model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

model_with_search = model.bind_tools([{"google_search": {}}])
response = model_with_search.invoke(
    "When is the next total solar eclipse in US?"
)

response.content_blocks
```


### Google 地图


详见 [Google 地图文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#google-maps)。


### 执行代码


详见[代码执行文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#code-execution)。


```python
from langchain_google_genai import ChatGoogleGenerativeAI

model = ChatGoogleGenerativeAI(model="gemini-3.1-pro-preview")

model_with_code_interpreter = model.bind_tools([{"code_execution": {}}])
response = model_with_code_interpreter.invoke("Use Python to calculate 3^3.")

response.content_blocks
```


```output
[{'type': 'server_tool_call',
  'name': 'code_interpreter',
  'args': {'code': 'print(3**3)', 'language': <Language.PYTHON: 1>},
  'id': '...'},
 {'type': 'server_tool_result',
  'tool_call_id': '',
  'status': 'success',
  'output': '27\n',
  'extras': {'block_type': 'code_execution_result',
   'outcome': 1}},
 {'type': 'text', 'text': 'The calculation of 3 to the power of 3 is 27.'}]
```


### 操作电脑


详见[电脑操作文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#computer-use)。


#### 预览版模型的限制


电脑操作模型处于预览阶段，可能出现预期之外的行为。

请始终监督自动化任务，避免用于敏感数据或关键操作。安全实践见 [Gemini API 文档](https://ai.google.dev/gemini-api/docs/computer-use)。


### Token 用量

详见 [Token 用量跟踪文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#token-usage-tracking)。


```python
ai_msg = model.invoke(messages)
ai_msg.usage_metadata
```


```python
{"input_tokens": 18, "output_tokens": 5, "total_tokens": 23}
```


### 安全设置


Gemini 模型有一套可覆盖的默认安全设置。如果模型频繁发出“安全警告”，可以尝试调整模型的 `safety_settings` 属性。例如，要对危险内容类别关闭安全拦截，可以按以下方式构造模型：


```python
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    HarmBlockThreshold,
    HarmCategory,
)

llm = ChatGoogleGenerativeAI(
    model="gemini-3.1-pro-preview",
    safety_settings={
        HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
    },
)
```

可用类别和阈值列表见 Google 的[安全设置文档](https://ai.google.dev/gemini-api/docs/safety-settings)。


### 上下文缓存


详见[上下文缓存文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai#context-caching)。

通过上下文缓存可保存和复用 PDF、图片等内容，加快处理速度。[`cached_content`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/cached_content) 参数接受通过 Google Generative AI API 创建的缓存名称。

有关详情，请参阅 Gemini 的[缓存内容文档](https://ai.google.dev/gemini-api/docs/caching?lang=python)。

下面两个示例分别展示如何直接缓存单个文件，以及如何使用 `Part` 缓存多个文件。


#### 缓存单个文件


此示例缓存一个文件，然后向模型提问。


```python
from google import genai
from google.genai import types
import time
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.messages import HumanMessage

client = genai.Client()

# Upload file
file = client.files.upload(file="path/to/your/file")
while file.state.name == "PROCESSING":
    time.sleep(2)
    file = client.files.get(name=file.name)

# Create cache
model = "gemini-3.1-pro-preview"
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


#### 缓存多个文件


此示例用 `Part` 缓存两个文件，然后一起查询它们。


```python
from google import genai
from google.genai.types import CreateCachedContentConfig, Content, Part
import time
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.messages import HumanMessage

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
model = "gemini-3.1-pro-preview"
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


### 响应元数据



```python
ai_msg = model.invoke(messages)
ai_msg.response_metadata
```


```python
{
    "model_name": "gemini-3.1-pro-preview",
    "model_provider": "google_genai",
    "prompt_feedback": {"block_reason": 0, "safety_ratings": []},
    "finish_reason": "STOP",
    "safety_ratings": [
        {
            "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            "probability": "NEGLIGIBLE",
            "blocked": False,
        },
        {
            "category": "HARM_CATEGORY_HATE_SPEECH",
            "probability": "NEGLIGIBLE",
            "blocked": False,
        },
        {
            "category": "HARM_CATEGORY_HARASSMENT",
            "probability": "NEGLIGIBLE",
            "blocked": False,
        },
        {
            "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
            "probability": "NEGLIGIBLE",
            "blocked": False,
        },
    ],
}
```


## 继承 {#extends}


- `_BaseGoogleGenerativeAI`
- `BaseChatModel`


## 构造函数 {#constructors}




```python
__init__(
    self,
    kwargs: Any = {},
) -> None
```

| 名称 | 类型 |
|------|------|
| `kwargs` | `Any` |



## 属性 {#properties}


- <span id="member-client-0"></span>[`client: Client | None`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/client)
- <span id="member-default_metadata-1"></span>[`default_metadata: Sequence[tuple[str, str]] | None`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/default_metadata)
- <span id="member-model_kwargs-2"></span>[`model_kwargs: dict[str, Any]Holds any unexpected initialization parameters.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/model_kwargs)
- <span id="member-streaming-3"></span>[`streaming: bool | NoneWhether to stream responses from the model.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/streaming)
- <span id="member-convert_system_message_to_human-4"></span>[`convert_system_message_to_human: boolWhether to merge any leading SystemMessage into the following HumanMessage. Gemini does not support system messages; any unsupported messages will raise an error.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/convert_system_message_to_human)
- <span id="member-stop-5"></span>[`stop: list[str] | NoneStop sequences for the model.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/stop)
- <span id="member-response_mime_type-6"></span>[`response_mime_type: str | NoneOutput response MIME type of the generated candidate text.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/response_mime_type)
- <span id="member-response_schema-7"></span>[`response_schema: dict[str, Any] | NoneEnforce a schema to the output. The format of the dictionary should follow JSON Schema specification. Schema TransformationThe Google GenAI SDK automatically transforms schemas for Gemini compatibility: Inlines $defs definitions (enables Union types with anyOf) Resolves $ref pointers for nested/recursive schemas Preserves property ordering Supports constraints like minimum/maximum, minItems/maxItems Using Union TypesUnion types in Pydantic models (e.g., field: Union[TypeA, TypeB]) are automatically converted to anyOf schemas and work correctly with the json_schema method. Refer to the Gemini API docs for more details on supported JSON Schema features.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/response_schema)
- <span id="member-reasoning_effort-8"></span>[`reasoning_effort: Literal['minimal', 'low', 'medium', 'high'] | NoneIndicates the thinking level. Possible values (support varies by model): * 'minimal': Lowest available reasoning depth. * 'low': Minimizes latency and cost. * 'medium': Balances latency/cost with reasoning depth. * 'high': Maximizes reasoning depth. Check the model profile's reasoning_effort_levels and reasoning_effort_default fields for model-specific support. If those fields are unavailable, consult the upstream Gemini API docs. Replaces thinking_budgetthinking_budget is deprecated for Gemini 3+ models. If both parameters are provided, this field takes precedence. If left unspecified, the model's default thinking level is used. thinking_level aliasthinking_level -- Gemini's own native name for this setting -- is also accepted as an alias for this field, at both construction and call time. If both thinking_level and reasoning_effort are set, thinking_level wins (Pydantic's alias-resolution precedence). Use reasoning_effort or thinking_level interchangeably to read the value back.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/reasoning_effort)
- <span id="member-thinking_config-9"></span>[`thinking_config: dict[str, Any] | ThinkingConfig | NoneRaw Google GenAI thinking configuration. Accepts the same fields as google.genai.types.ThinkingConfig, including thinking_level, thinking_budget, and include_thoughts. PrecedenceIf thinking_config is provided together with flat thinking arguments, the flat arguments take precedence for matching fields. After merging, thinking_level takes precedence over thinking_budget for Gemini 3+ models.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/thinking_config)
- <span id="member-cached_content-10"></span>[`cached_content: str | NoneThe name of the cached content used as context to serve the prediction. NoteOnly used in explicit caching, where users can have control over caching (e.g. what content to cache) and enjoy guaranteed cost savings. Format: cachedContents/{cachedContent}.`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/cached_content)
- <span id="member-model_config-11"></span>[`model_config`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/model_config)
- <span id="member-thinking_level-12"></span>[`thinking_level: Literal['minimal', 'low', 'medium', 'high'] | NoneAlias for reasoning_effort (Gemini's native name for this setting).`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/thinking_level)
- <span id="member-async_client-13"></span>[`async_client: AnyAsync client for Google GenAI operations..`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/async_client)


## 方法 {#methods}


- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/is_lc_serializable)
- <span id="member-build_extra-1"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/build_extra)
- <span id="member-validate_environment-2"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/validate_environment)
- <span id="member-aclose-3"></span>[`aclose()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/aclose)
- <span id="member-invoke-4"></span>[`invoke()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/invoke)
- <span id="member-get_num_tokens-5"></span>[`get_num_tokens()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/get_num_tokens)
- <span id="member-with_structured_output-6"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/with_structured_output)
- <span id="member-bind_tools-7"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI/bind_tools)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain-google/blob/b9115a3f63cbb2a9731ff72e9bbc3991bd1cfbdd/libs/genai/langchain_google_genai/chat_models.py#L2229)

## 其他成员

- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)

## 继承的成员 {#inherited-members}

### `BaseChatModel`

- <span id="inherited-BaseChatModel-rate_limiter-0"></span>[`rate_limiter`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/rate_limiter)
- <span id="inherited-BaseChatModel-disable_streaming-1"></span>[`disable_streaming`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/disable_streaming)
- <span id="inherited-BaseChatModel-output_version-2"></span>[`output_version`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/output_version)
- <span id="inherited-BaseChatModel-profile-3"></span>[`profile`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/profile)
- <span id="inherited-BaseChatModel-OutputType-4"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/OutputType)
- <span id="inherited-BaseChatModel-ainvoke-0"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/ainvoke)
- <span id="inherited-BaseChatModel-stream-1"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream)
- <span id="inherited-BaseChatModel-astream-2"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream)
- <span id="inherited-BaseChatModel-stream_events-3"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream_events)
- <span id="inherited-BaseChatModel-astream_events-4"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream_events)
- <span id="inherited-BaseChatModel-generate-5"></span>[`generate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate)
- <span id="inherited-BaseChatModel-agenerate-6"></span>[`agenerate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate)
- <span id="inherited-BaseChatModel-generate_prompt-7"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate_prompt)
- <span id="inherited-BaseChatModel-agenerate_prompt-8"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate_prompt)
- <span id="inherited-BaseChatModel-dict-9"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/dict)
- <span id="inherited-BaseChatModel-asdict-10"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/asdict)
- <span id="inherited-BaseChatModel-bind-11"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind)

### `BaseLanguageModel`

- <span id="inherited-BaseLanguageModel-cache-0"></span>[`cache`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/cache)
- <span id="inherited-BaseLanguageModel-verbose-1"></span>[`verbose`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/verbose)
- <span id="inherited-BaseLanguageModel-callbacks-2"></span>[`callbacks`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/callbacks)
- <span id="inherited-BaseLanguageModel-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/tags)
- <span id="inherited-BaseLanguageModel-metadata-4"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/metadata)
- <span id="inherited-BaseLanguageModel-custom_get_token_ids-5"></span>[`custom_get_token_ids`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/custom_get_token_ids)
- <span id="inherited-BaseLanguageModel-InputType-6"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/InputType)
- <span id="inherited-BaseLanguageModel-model_post_init-0"></span>[`model_post_init()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_post_init)
- <span id="inherited-BaseLanguageModel-set_verbose-1"></span>[`set_verbose()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/set_verbose)
- <span id="inherited-BaseLanguageModel-generate_prompt-2"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/generate_prompt)
- <span id="inherited-BaseLanguageModel-agenerate_prompt-3"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/agenerate_prompt)
- <span id="inherited-BaseLanguageModel-get_token_ids-4"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_token_ids)
- <span id="inherited-BaseLanguageModel-get_num_tokens_from_messages-5"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens_from_messages)

### `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

### `Serializable`

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-1"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-2"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-3"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

### `Runnable`

- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-ainvoke-12"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)
- <span id="inherited-Runnable-batch-13"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-14"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-15"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-16"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-stream-17"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- <span id="inherited-Runnable-astream-18"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- <span id="inherited-Runnable-astream_log-19"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-20"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-21"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-22"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-23"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-24"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_config-25"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- <span id="inherited-Runnable-with_listeners-26"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-27"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-28"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-29"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-30"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-31"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-32"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)


## 相关指南 {#related-docs}

- [Bigquery callback handler integration](https://docs.langchain.com/oss/python/integrations/callbacks/google_bigquery)
- [ChatGoogleGenerativeAI 集成](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai)
- [Google Classroom integration](https://docs.langchain.com/oss/python/integrations/document_loaders/google_classroom)
