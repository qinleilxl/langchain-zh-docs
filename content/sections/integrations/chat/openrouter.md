---
title: "ChatOpenRouter integration"
titleZh: "ChatOpenRouter 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/openrouter"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatOpenRouter 聊天模型。"
integration:
  name: ChatOpenRouter
  pypi: langchain-openrouter
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatOpenRouter 集成

本文介绍如何使用 OpenRouter [聊天模型](/oss/langchain/models)。OpenRouter 提供统一 API，可通过同一端点访问 OpenAI、Anthropic、Google、Meta 等多家提供商的模型。

> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatOpenRouter`](https://reference.langchain.com/python/langchain-openrouter/chat_models/ChatOpenRouter) 的 API 参考。


完整的可用模型列表见 [OpenRouter 模型页面](https://openrouter.ai/models)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatOpenRouter`](https://reference.langchain.com/python/langchain-openrouter/chat_models/ChatOpenRouter) | [`langchain-openrouter`](https://reference.langchain.com/python/langchain-openrouter) | 测试版 | ❌ | <a href="https://pypi.org/project/langchain-openrouter/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openrouter/month" alt="月下载量" class="rounded" /></a> | <a href="https://pypi.org/project/langchain-openrouter/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-openrouter?style=flat-square&label=%20&color=orange" alt="PyPI - 最新版本" class="rounded" /></a> |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## 配置 {#setup}

要通过 OpenRouter 访问模型，请创建 [OpenRouter 账号](https://openrouter.ai/)、获取 API 密钥，并安装 `langchain-openrouter` 集成包。

### 安装 {#installation}

LangChain OpenRouter 集成由 `langchain-openrouter` 软件包提供：

```bash pip
pip install -U langchain-openrouter
```
```bash uv
uv add langchain-openrouter
```

### 凭据 {#credentials}

前往 [OpenRouter 密钥页面](https://openrouter.ai/settings/keys) 注册并生成 API 密钥，然后设置 `OPENROUTER_API_KEY` 环境变量：

```python
import getpass
import os

if not os.getenv("OPENROUTER_API_KEY"):
    os.environ["OPENROUTER_API_KEY"] = getpass.getpass("Enter your OpenRouter API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_openrouter import ChatOpenRouter

model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    temperature=0,
    max_tokens=1024,
    max_retries=2,
    # other params...
)
```

---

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
ai_msg.content
```

```text
"J'adore la programmation."
```

---

## 流式输出 {#streaming}

```python
stream = model.stream_events("Write a short poem about the sea.", version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

也支持异步流式输出：

```python
stream = await model.astream_events("Write a short poem about the sea.", version="v3")
async for token in stream.text:
    print(token, end="", flush=True)
```

---

## 工具调用 {#tool-calling}

OpenRouter 使用兼容 OpenAI 的工具调用格式。您可以描述工具及其参数，让模型返回 JSON 对象，指明调用哪个工具并提供相应输入。

### 绑定工具 {#bind-tools}

通过 `ChatOpenRouter.bind_tools`，可以将 Pydantic 类、字典形式的模式、LangChain 工具或函数作为工具传给模型。底层会将它们转换为 OpenAI 工具模式，并在每次调用模型时传入。

```python
from pydantic import BaseModel, Field


class GetWeather(BaseModel):
    """Get the current weather in a given location"""

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


model_with_tools = model.bind_tools([GetWeather])
```

```python
ai_msg = model_with_tools.invoke(
    "what is the weather like in San Francisco",
)
ai_msg
```

```text
AIMessage(content='', response_metadata={'finish_reason': 'tool_calls'}, tool_calls=[{'name': 'GetWeather', 'args': {'location': 'San Francisco, CA'}, 'id': 'call_abc123', 'type': 'tool_call'}], usage_metadata={'input_tokens': 68, 'output_tokens': 17, 'total_tokens': 85})
```

### 工具调用结果 {#tool-calls}

AIMessage 具有 `tool_calls` 属性，以与模型提供商无关的标准格式保存工具调用。

```python
ai_msg.tool_calls
```

```text
[{'name': 'GetWeather',
  'args': {'location': 'San Francisco, CA'},
  'id': 'call_abc123',
  'type': 'tool_call'}]
```

### 严格模式 {#strict-mode}

传入 `strict=True`，确保模型输出严格符合工具定义提供的 JSON Schema：

```python
model_with_tools = model.bind_tools([GetWeather], strict=True)
```

有关如何绑定工具及读取工具调用输出，请参阅[工具调用](/oss/langchain/tools)文档。

---

## 结构化输出 {#structured-output}

`ChatOpenRouter` 可通过 [`with_structured_output`](/oss/langchain/models#structured-output) 生成结构化输出。支持 `function_calling`（默认）和 `json_schema` 两种方法。


<details>
<summary>单次模型调用</summary>


使用 `with_structured_output` 生成结构化模型回复。指定 `method="json_schema"` 可使用基于 JSON Schema 的结构化输出；否则默认使用函数调用。

```python
from langchain_openrouter import ChatOpenRouter
from pydantic import BaseModel, Field

model = ChatOpenRouter(model="openai/gpt-6.1-sol")

class Movie(BaseModel):
    """A movie with details."""
    title: str = Field(description="The title of the movie")
    year: int = Field(description="The year the movie was released")
    director: str = Field(description="The director of the movie")
    rating: float = Field(description="The movie's rating out of 10")

structured_model = model.with_structured_output(Movie, method="json_schema")  # [!code highlight]
response = structured_model.invoke("Provide details about the movie Inception")
response
```

```python
Movie(title='Inception', year=2010, director='Christopher Nolan', rating=8.8)
```


</details>



<details>
<summary>智能体响应格式</summary>


配置 `response_format` 时使用 [`ProviderStrategy`](/oss/langchain/structured-output)，使智能体生成最终回复时输出结构化数据。

```python
from langchain.agents import create_agent
from langchain.agents.structured_output import ProviderStrategy
from pydantic import BaseModel

class Weather(BaseModel):
    temperature: float
    condition: str

def weather_tool(location: str) -> str:
    """Get the weather at a location."""
    return "Sunny and 75 degrees F."

agent = create_agent(
    model="openrouter:openai/gpt-6.1-sol",
    tools=[weather_tool],
    response_format=ProviderStrategy(Weather),  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "What's the weather in SF?"}]
})

result["structured_response"]
```

```python
Weather(temperature=75.0, condition='Sunny')
```


</details>


使用 `function_calling` 或 `json_schema` 方法时，可传入 `strict=True` 以严格遵守模式。`json_mode` 不支持 `strict` 参数。

```python
structured_model = model.with_structured_output(Movie, method="json_schema", strict=True)
```

---

## 推理输出 {#reasoning-output}

对于支持推理的模型（例如 `anthropic/claude-sonnet-4.5` 和 `deepseek/deepseek-r1`），可以通过 `reasoning` 参数启用推理令牌。详情见 [OpenRouter 推理文档](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)：

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    max_tokens=16384,
    reasoning={"effort": "high", "summary": "auto"},
)

ai_msg = model.invoke("What is the square root of 529?")

# Access reasoning content via content_blocks
for block in ai_msg.content_blocks:
    if block["type"] == "reasoning":
        print(block["reasoning"])
```

有关内容块的更多说明，见[标准内容块](/oss/langchain/messages#standard-content-blocks)指南。

`reasoning` 字典支持两个键：

- `effort`：控制推理令牌预算。可选值为 `"xhigh"`、`"high"`、`"medium"`、`"low"`、`"minimal"`、`"none"`。
- `summary`：控制回复中推理摘要的详略程度。可选值为 `"auto"`、`"concise"`、`"detailed"`。

`usage_metadata` 中包含推理令牌用量：

```python
print(ai_msg.usage_metadata)
# {'input_tokens': ..., 'output_tokens': ..., 'total_tokens': ...,
#  'output_token_details': {'reasoning': ...}}
```

> [!NOTE]
>
> 推理强度与令牌预算的对应关系因模型而异。例如，Google Gemini 将强度映射为内部的 `thinkingLevel`，而不是具体令牌预算。详情见 [OpenRouter 推理文档](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)。


---

## 多模态输入 {#multimodal-inputs}

对于具备相应能力的模型，OpenRouter 支持[多模态输入](/oss/langchain/messages#multimodal)。可用的模态取决于所选模型，详情见 [OpenRouter 模型页面](https://openrouter.ai/models)。

### 支持的输入方式 {#supported-input-methods}

| 方式 | 图像 | 音频 | 视频 | PDF |
|--------|:-----:|:-----:|:-----:|:---:|
| HTTP/HTTPS URL | ✅ | ❌ | ✅ | ✅ |
| Base64 内联数据 | ✅ | ✅ | ✅ | ✅ |

> [!NOTE]
>
> 并非所有模型都支持全部模态。各模型的支持情况见 [OpenRouter 模型页面](https://openrouter.ai/models)。


### 图像输入 {#image-input}

使用内容为列表的 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)，可同时传入图像和文本。

```python URL
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="openai/gpt-4o")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this image."},
        {
            "type": "image",
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Gfp-wisconsin-madison-the-nature-boardwalk.jpg/2560px-Gfp-wisconsin-madison-the-nature-boardwalk.jpg",
        },
    ]
)
response = model.invoke([message])
```

```python Base64 encoded
import base64
import httpx
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="openai/gpt-4o")

image_url = "https://picsum.photos/id/237/200/300"
image_data = base64.b64encode(httpx.get(image_url, follow_redirects=True).content).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this image."},
        { # [!code highlight]
            "type": "image", # [!code highlight]
            "base64": image_data, # [!code highlight]
            "mime_type": "image/jpeg", # [!code highlight]
        }, # [!code highlight]
    ]
)
response = model.invoke([message])
```

### 音频输入 {#audio-input}

可以同时传入音频与文本。音频以 Base64 内联数据的形式传递。

```python
import base64
from pathlib import Path
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="google/gemini-4-hydrogen")

audio_data = base64.b64encode(Path("/path/to/audio.wav").read_bytes()).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Transcribe this audio."},
        { # [!code highlight]
            "type": "audio", # [!code highlight]
            "base64": audio_data, # [!code highlight]
            "mime_type": "audio/wav", # [!code highlight]
        }, # [!code highlight]
    ]
)
response = model.invoke([message])
```

### 视频输入 {#video-input}

视频输入会自动转换为 OpenRouter 的 `video_url` 格式。

```python URL
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="google/gemini-2.5-pro-preview")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this video."},
        {
            "type": "video",
            "url": "https://example.com/video.mp4",
        },
    ]
)
response = model.invoke([message])
```

```python Base64 encoded
import base64
from pathlib import Path
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="google/gemini-2.5-pro-preview")

video_data = base64.b64encode(Path("/path/to/video.mp4").read_bytes()).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this video."},
        { # [!code highlight]
            "type": "video", # [!code highlight]
            "base64": video_data, # [!code highlight]
            "mime_type": "video/mp4", # [!code highlight]
        }, # [!code highlight]
    ]
)
response = model.invoke([message])
```

### PDF 输入 {#pdf-input}

可以同时传入 PDF 文件和文本。

```python URL
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="google/gemini-2.5-pro-preview")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this document."},
        {
            "type": "file",
            "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            "mime_type": "application/pdf",
        },
    ]
)
response = model.invoke([message])
```

```python Base64 encoded
import base64
from pathlib import Path
from langchain_openrouter import ChatOpenRouter
from langchain.messages import HumanMessage

model = ChatOpenRouter(model="google/gemini-2.5-pro-preview")

pdf_data = base64.b64encode(Path("/path/to/document.pdf").read_bytes()).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this document."},
        { # [!code highlight]
            "type": "file", # [!code highlight]
            "base64": pdf_data, # [!code highlight]
            "mime_type": "application/pdf", # [!code highlight]
        }, # [!code highlight]
    ]
)
response = model.invoke([message])
```

---

## 令牌用量元数据 {#token-usage-metadata}

调用后，可在回复的 `usage_metadata` 属性中查看令牌用量：

```python
ai_msg = model.invoke("Tell me a joke.")
ai_msg.usage_metadata
```

```text
{'input_tokens': 12,
 'output_tokens': 25,
 'total_tokens': 37}
```

如果底层提供商在回复中包含详细的令牌用量分类，集成会自动提供这些信息。提供商未返回某个字段或该字段值为零时，将省略它。

### 推理令牌 {#reasoning-tokens}

`output_token_details.reasoning` 记录模型在内部思维链推理中使用的令牌数。使用推理模型（如 `deepseek/deepseek-r1`、`openai/o3`）或显式开启推理时，会返回此字段：

```python
from langchain_openrouter import ChatOpenRouter

model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    reasoning={"effort": "high"},
)

ai_msg = model.invoke("What is the square root of 529?")
ai_msg.usage_metadata
```

```text
{'input_tokens': 39,
 'output_tokens': 98,
 'total_tokens': 137,
 'output_token_details': {'reasoning': 62}}
```

### 已缓存的输入令牌 {#cached-input-tokens}

`input_token_details.cache_read` 记录从提供商的提示缓存读取的输入令牌数；`input_token_details.cache_creation` 记录首次调用时写入缓存的令牌数。

提示缓存要求在消息内容块中显式设置 `cache_control` 断点。请在要缓存的内容块上设置 `{"cache_control": {"type": "ephemeral"}}`：

```python
from langchain_openrouter import ChatOpenRouter

model = ChatOpenRouter(model="anthropic/claude-sonnet-4.5")

long_system = "You are a helpful assistant. " * 200
messages = [
    ("system", [{"type": "text", "text": long_system, "cache_control": {"type": "ephemeral"}}]),
    ("human", "Say hi."),
]

# First call writes to cache
ai_msg = model.invoke(messages)
ai_msg.usage_metadata
```

```text
{'input_tokens': 1210,
 'output_tokens': 12,
 'total_tokens': 1222,
 'input_token_details': {'cache_creation': 1201}}
```

```python
# Second call reads from cache
ai_msg = model.invoke(messages)
ai_msg.usage_metadata
```

```text
{'input_tokens': 1210,
 'output_tokens': 12,
 'total_tokens': 1222,
 'input_token_details': {'cache_read': 1201}}
```

> [!NOTE]
>
> 如果消息内容块没有 `cache_control`，提供商不会缓存提示，也不会返回这些字段。


流式调用时，从完整输出中读取令牌用量：

```python
stream = model.stream_events("Tell me a joke.", version="v3")
full = stream.output
full.usage_metadata
```

```text
{'input_tokens': 12,
 'output_tokens': 25,
 'total_tokens': 37}
```

---

## 响应元数据 {#response-metadata}

调用后，可从 `response_metadata` 属性读取提供商和模型元数据：

```python
ai_msg = model.invoke("Tell me a joke.")
ai_msg.response_metadata
```

```text
{'model_name': 'anthropic/claude-sonnet-4.5',
 'id': 'gen-1771043112-yLUz3txgvHSjkyCQK8KQ',
 'created': 1771043112,
 'object': 'chat.completion',
 'finish_reason': 'stop',
 'logprobs': None,
 'model_provider': 'openrouter'}
```

如果返回 `native_finish_reason`，它表示底层提供商的原始结束原因，可能与标准化后的 `finish_reason` 不同。

---

## 提供商路由 {#provider-routing}

OpenRouter 上许多模型由多家提供商托管。`openrouter_provider` 参数可控制哪些提供商处理请求，以及如何选择它们。

### 排序和筛选提供商 {#ordering-and-filtering-providers}

使用 `order` 设定提供商的优先顺序。OpenRouter 按顺序尝试每个提供商，某家不可用时就尝试下一家：

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    openrouter_provider={
        "order": ["Anthropic", "Google"],
        "allow_fallbacks": True,  # default; fall back beyond the order list if needed
    },
)
```

使用 `only` 将请求限制在指定提供商。要排除某些提供商，请使用 `ignore`：

```python
# Only use these providers (no fallback to others)
model = ChatOpenRouter(
    model="openai/gpt-4o",
    openrouter_provider={"only": ["OpenAI", "Azure"]},
)

# Use any provider except DeepInfra
model = ChatOpenRouter(
    model="meta-llama/llama-4-maverick",
    openrouter_provider={"ignore": ["DeepInfra"]},
)
```

### 按费用、速度或延迟排序 {#sorting-by-cost-speed-or-latency}

默认情况下，OpenRouter 会在不同提供商之间分配请求，并优先选择成本较低的选项。可用 `sort` 更改优先依据：

```python
# Prefer the fastest providers (highest tokens/second)
model = ChatOpenRouter(
    model="openai/gpt-4o",
    openrouter_provider={"sort": "throughput"},
)

# Prefer the lowest-latency providers
model = ChatOpenRouter(
    model="openai/gpt-4o",
    openrouter_provider={"sort": "latency"},
)
```

### 数据收集政策 {#data-collection-policy}

如果业务要求提供商不得保存数据或用数据训练模型，请将 `data_collection` 设为 `"deny"`：

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    openrouter_provider={"data_collection": "deny"},
)
```

### 按量化精度筛选 {#filtering-by-quantization}

对于开放权重模型，可将路由限制到特定的精度级别：

```python
model = ChatOpenRouter(
    model="meta-llama/llama-4-maverick",
    openrouter_provider={"quantizations": ["fp16", "bf16"]},
)
```

### 路由参数 {#route-parameter}

`route` 参数控制总体路由行为：

- `"fallback"`：在各提供商之间自动故障切换（默认行为）。
- `"sort"`：按 `openrouter_provider` 中配置的排序策略选择提供商。

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    route="fallback",
)
```

### 组合选项 {#combining-options}

提供商配置选项可以组合使用：

```python
model = ChatOpenRouter(
    model="openai/gpt-4o",
    openrouter_provider={
        "order": ["OpenAI", "Azure"],
        "allow_fallbacks": False,       # strict—only use providers in order
        "require_parameters": True,     # skip providers that don't support all params
        "data_collection": "deny",
    },
)
```

完整的选项列表见 [OpenRouter 提供商路由文档](https://openrouter.ai/docs/guides/routing/provider-selection)。

---

## 应用归属标记 {#app-attribution}

OpenRouter 支持通过 HTTP 请求头标记应用归属。可以用初始化参数或环境变量设置这些请求头：

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    app_url="https://myapp.com",   # or OPENROUTER_APP_URL env var
    app_title="My App",            # or OPENROUTER_APP_TITLE env var
)
```

---

## 可观测性与追踪 {#observability-and-tracing}

OpenRouter 可将请求数据发送到已配置的可观测性目的地。`ChatOpenRouter` 提供两个相关参数：`session_id` 把同一工作流中的请求归为一组，`trace` 为每个请求提供追踪元数据。详情见 [OpenRouter 广播文档](https://openrouter.ai/docs/guides/features/broadcast/overview)。

### 使用 `session_id` 对请求分组 {#grouping-requests-with-session_id}

传入 `session_id`，将多个请求关联到同一工作流，例如一段对话、一次智能体运行、一个批任务或一次 CI 运行等。最多 256 个字符。

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    session_id="workflow-abc-123",   # or OPENROUTER_SESSION_ID env var
)
```

实例化时未显式指定 `session_id` 时会读取 `OPENROUTER_SESSION_ID` 环境变量。这样可在进程中标记所有请求，无需在应用代码中逐层传递此值。

也可以在每次调用时覆盖此值：

```python
model.invoke("Summarize the doc", session_id="workflow-abc-123-step-1")
```

### 使用 `trace` 添加追踪元数据 {#adding-trace-metadata-with-trace}

传入 `trace` 可附加请求级元数据，OpenRouter 会将它转发给广播目的地。可识别的键包括 `trace_id`、`trace_name`、`span_name`、`generation_name` 和 `parent_span_id`，其他键则作为自定义元数据转发。

```python
model = ChatOpenRouter(
    model="anthropic/claude-sonnet-4.5",
    trace={
        "trace_id": "trace-789",
        "span_name": "summarize",
    },
)
```

`session_id` 与 `trace` 相互独立。`session_id` 在 OpenRouter 端将请求归入同一工作流，`trace` 则为单个请求添加标注。

---

## API 参考 {#api-reference}

有关 `ChatOpenRouter` 所有功能和配置的详细文档，请参阅 [`ChatOpenRouter`](https://reference.langchain.com/python/langchain-openrouter/chat_models/ChatOpenRouter) API 参考。

有关 OpenRouter 平台、模型与功能的更多信息，请参阅 [OpenRouter 文档](https://openrouter.ai/docs)。
