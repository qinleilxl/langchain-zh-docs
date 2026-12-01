---
title: "ChatAnthropic integration"
titleZh: "ChatAnthropic 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/anthropic"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatAnthropic 对话模型。"
integration:
  name: ChatAnthropic
  pypi: langchain-anthropic
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatAnthropic 集成

有关 Anthropic 的最新模型、费用、上下文窗口及支持的输入类型，请参阅 [Claude 文档](https://platform.claude.com/docs/en/about-claude/models/overview)。

> [!TIP]
>
> **API 参考**
>
> 有关全部功能和配置选项，请参阅 [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic) 的 API 参考。


> [!INFO]
>
> **AWS Bedrock 和 Gemini Enterprise Agent Platform**
>
> 还可以通过 AWS Bedrock 和 Gemini Enterprise Agent Platform 使用部分 Anthropic 模型。通过这两项服务使用 Anthropic 模型的方法，见 [`ChatBedrock`](/oss/integrations/chat/bedrock/) 和 [`ChatVertexAI`](/oss/integrations/chat/google_vertex_ai) 集成。
>
> 若要在 AWS Bedrock 上通过与 `ChatAnthropic` 相同的 API 使用 Anthropic 模型，请使用 `langchain-aws` 的 [`ChatAnthropicBedrock`](/oss/integrations/chat/bedrock#chatanthropicbedrock)。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic) | [`langchain-anthropic`](https://reference.langchain.com/python/langchain-anthropic) | 测试版 | ✅ [(npm)](/oss/javascript/integrations/chat/anthropic) | <a href="https://pypi.org/project/langchain-anthropic/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-anthropic/month" alt="月下载量" class="rounded" /></a> | <a href="https://pypi.org/project/langchain-anthropic/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-anthropic?style=flat-square&label=%20&color=orange" alt="PyPI - 最新版本" class="rounded" /></a> |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ |

## 配置 {#setup}

要访问 Anthropic（Claude）模型，需要安装 `langchain-anthropic` 集成包并获取 [Claude](https://platform.claude.com/docs/en/get-started#prerequisites) API 密钥。

### 安装 {#installation}

```bash pip
pip install -U langchain-anthropic
```
```bash uv
uv add langchain-anthropic
```

### 凭据 {#credentials}

前往 [Claude 控制台](https://console.anthropic.com) 注册并生成 Claude API 密钥，然后设置 `ANTHROPIC_API_KEY` 环境变量：

```python
import getpass
import os

if "ANTHROPIC_API_KEY" not in os.environ:
    os.environ["ANTHROPIC_API_KEY"] = getpass.getpass("Enter your Anthropic API key: ")
```

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成对话补全：

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-haiku-4-5-20251001",
    # temperature=,
    # max_tokens=,
    # timeout=,
    # max_retries=,
    # ...
)
```

全部可用的实例化参数见 [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic) 的 API 参考。

> [!NOTE]
>
> **推理区域**
>
> 为满足[数据驻留](https://platform.claude.com/docs/en/build-with-claude/data-residency)要求，可在创建 [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic) 时传入 `inference_geo`，指定模型推理运行的位置。支持的值见 Anthropic 文档。




## 采样参数 {#sampling-parameters}

较新的 Claude 模型不接受非默认的采样参数。在 `claude-opus-5`、`claude-fable-5`、`claude-opus-4-8`、`claude-opus-4-7` 或 `claude-sonnet-5` 上将 `temperature`、`top_p` 或 `top_k` 设为非默认值时，会返回 400 错误：

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-opus-5", temperature=0)
model.invoke("Hello!")
# anthropic.BadRequestError: Error code: 400 -
# {'type': 'error', 'error': {'type': 'invalid_request_error',
#  'message': '`temperature` is deprecated for this model.'}}
```

各模型的支持情况如下：

| 模型 | `temperature` / `top_p` / `top_k` |
| --- | --- |
| `claude-opus-5`、`claude-fable-5`、`claude-opus-4-8`、`claude-opus-4-7`、`claude-sonnet-5` | 拒绝非默认值（400）。请省略参数或仅传入默认值（例如 `temperature=1`）。 |
| `claude-opus-4-6`、`claude-sonnet-4-6`、`claude-haiku-4-5` 及更早的模型 | 接受 |

> [!WARNING]
>
> **要更新模型标识符吗？**
>
> 写成 `ChatAnthropic(model=..., temperature=0)` 的代码升级到上面列出的较新模型后会出错。应移除采样参数，而不是改动它们的值。在这些模型上，可以用提示词调整输出风格。详情见 [Anthropic 迁移指南](https://platform.claude.com/docs/en/about-claude/models/migration-guide)。


## 调用 {#invocation}


<details>
<summary>调用</summary>



```python
messages = [
    (
        "system",
        "You are a helpful translator. Translate the user sentence to French.",
    ),
    (
        "human",
        "I love programming.",
    ),
]
ai_msg = model.invoke(messages)
```


```python
print(ai_msg.text)
```

```text
J'adore la programmation.
```

</details>


<details>
<summary>流式输出</summary>



```python
stream = model.stream_events(messages, version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

```text
J'aime la programmation.
```

要将流中的消息片段合并成完整消息：

```python
stream = model.stream_events(messages, version="v3")
full_message = stream.output
```

```python
AIMessage(content="J'aime la programmation.", id="run-b34faef0-882f-4869-a19c-ed2b856e6361")
```

</details>


<details>
<summary>异步调用</summary>



```python
ai_msg = await model.ainvoke(messages)

# stream
stream = await model.astream_events(messages, version="v3")
async for token in stream.text:
    print(token, end="", flush=True)

# batch
await model.abatch([messages])
```

```python
AIMessage(
    content="J'aime la programmation.",
    response_metadata={
        "id": "msg_01Trik66aiQ9Z1higrD5XFx3",
        "model": "claude-sonnet-4-6",
        "stop_reason": "end_turn",
        "stop_sequence": None,
        "usage": {"input_tokens": 25, "output_tokens": 11},
    },
    id="run-5886ac5f-3c2e-49f5-8a44-b1e92808c929-0",
    usage_metadata={
        "input_tokens": 25,
        "output_tokens": 11,
        "total_tokens": 36,
    },
)
```

</details>


更多受支持的调用方法见[模型指南](/oss/langchain/models#invocation)。


## 内容块 {#content-blocks}

使用工具、[扩展思考](#extended-thinking)等功能时，单条 Anthropic [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 的内容既可能是字符串，也可能是 Anthropic 内容块的列表。

例如，当 Anthropic 模型调用工具时，工具调用会成为消息内容的一部分，也会出现在标准化的 [`AIMessage.tool_calls`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/tool_calls) 中：

```python
from langchain_anthropic import ChatAnthropic
from typing_extensions import Annotated

model = ChatAnthropic(model="claude-haiku-4-5-20251001")


def get_weather(
    location: Annotated[str, ..., "Location as city and state."]
) -> str:
    """Get the weather at a location."""
    return "It's sunny."


model_with_tools = model.bind_tools([get_weather])
response = model_with_tools.invoke("Which city is hotter today: LA or NY?")
response.content
```

```python
[{'text': "I'll help you compare the temperatures of Los Angeles and New York by checking their current weather. I'll retrieve the weather for both cities.",
  'type': 'text'},
 {'id': 'toolu_01CkMaXrgmsNjTso7so94RJq',
  'input': {'location': 'Los Angeles, CA'},
  'name': 'get_weather',
  'type': 'tool_use'},
 {'id': 'toolu_01SKaTBk9wHjsBTw5mrPVSQf',
  'input': {'location': 'New York, NY'},
  'name': 'get_weather',
  'type': 'tool_use'}]
```

可以使用 `content_blocks` 将内容转换为统一适用于不同模型提供商的 LangChain 标准格式。了解更多[内容块](/oss/langchain/messages#standard-content-blocks)相关信息。

```python
response.content_blocks
```

也可以直接读取标准格式的工具调用，
使用 `tool_calls` 属性：

```python
response.tool_calls
```

```python
[{'name': 'GetWeather',
  'args': {'location': 'Los Angeles, CA'},
  'id': 'toolu_01Ddzj5PkuZkrjF4tafzu54A'},
 {'name': 'GetWeather',
  'args': {'location': 'New York, NY'},
  'id': 'toolu_012kz4qHZQqD4qg8sFPeKqpP'}]
```

## 工具 {#tools}

Anthropic 的工具使用功能可定义 Claude 在对话中调用的外部函数，从而动态检索信息、执行计算并与外部系统交互。

有关如何为模型实例绑定工具，请参阅 [`ChatAnthropic.bind_tools`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools)。

> [!NOTE]
>
> 有关 Claude 内置工具（代码执行、网页浏览、Files API 等）的信息，请参阅[内置工具](#built-in-tools)。


```python
from pydantic import BaseModel, Field


class GetWeather(BaseModel):
    '''Get the current weather in a given location'''

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


class GetPopulation(BaseModel):
    '''Get the current population in a given location'''

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


model_with_tools = model.bind_tools([GetWeather, GetPopulation]) # [!code highlight]
ai_msg = model_with_tools.invoke("Which city is hotter today and which is bigger: LA or NY?")
ai_msg.tool_calls
```

```python
[
    {
        "name": "GetWeather",
        "args": {"location": "Los Angeles, CA"},
        "id": "toolu_01KzpPEAgzura7hpBqwHbWdo",
    },
    {
        "name": "GetWeather",
        "args": {"location": "New York, NY"},
        "id": "toolu_01JtgbVGVJbiSwtZk3Uycezx",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "Los Angeles, CA"},
        "id": "toolu_01429aygngesudV9nTbCKGuw",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "New York, NY"},
        "id": "toolu_01JPktyd44tVMeBcPPnFSEJG",
    },
]
```

### 严格工具使用 {#strict-tool-use}

> [!INFO]
>
> 严格工具使用需要安装 `langchain-anthropic>=1.1.0`。支持的模型见 [Claude 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use)。


Anthropic 支持按需开启[工具调用的严格模式校验](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)。它通过约束解码，确保工具名称和参数通过验证且类型正确。

在非严格模式下，Claude 偶尔可能生成无效的工具输入，导致应用出错：

- **类型不匹配**：例如 `passengers: "2"`，而不是 `passengers: 2`。
- **缺少必填字段**：省略函数所需的字段。
- **无效的枚举值**：值不在允许的集合中。
- **不符合模式**：嵌套对象与预期结构不符。

严格工具使用可保证工具调用符合模式：

- 工具输入严格遵循 `input_schema`。
- 保证字段的类型正确，且包含必填字段。
- 无需处理格式有误的输入。
- 使用的工具 `name` 一定来自所提供的工具。

| 使用严格工具模式 | 使用标准工具调用 |
|---------------------|---------------------------|
| 构建对可靠性要求高的智能体工作流 | 简单的单轮工具调用 |
| 参数较多或包含嵌套对象的工具 | 原型设计与试验 |
| 要求特定类型（例如 `int` 而非 `str`）的函数 |  |

要启用严格工具使用，请在调用 [`bind_tools`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools) 时指定 `strict=True`。

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

def get_weather(location: str) -> str:
    """Get the weather at a location."""
    return "It's sunny."

model_with_tools = model.bind_tools([get_weather], strict=True)  # [!code highlight]
```


<details>
<summary>示例：类型安全的预订系统</summary>



假设有一个预订系统，其中 `passengers` 必须是整数：

```python
from langchain_anthropic import ChatAnthropic
from typing import Literal

model = ChatAnthropic(model="claude-sonnet-4-6")

def book_flight(
    destination: str,
    departure_date: str,
    passengers: int, # [!code highlight]
    cabin_class: Literal["economy", "business", "first"]
) -> str:
    """Book a flight to a destination.

    Args:
        destination: The destination city
        departure_date: Date in YYYY-MM-DD format
        passengers: Number of passengers (must be an integer)
        cabin_class: The cabin class for the flight
    """
    return f"Booked {passengers} passengers to {destination}"

model_with_tools = model.bind_tools(
    [book_flight],
    strict=True, # [!code highlight]
    tool_choice="any",
)
response = model_with_tools.invoke("Book 2 passengers to Tokyo, business class, 2025-01-15")

# With strict=True, passengers is guaranteed to be int, not "2" or "two"
print(response.tool_calls[0]["args"]["passengers"])
```

```text
2
```

</details>


严格工具使用对 JSON Schema 有一定限制。详情见 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/structured-outputs#json-schema-limitations)。

工具模式如果使用了不受支持的功能，会返回 400 错误。遇到这种情况，请简化模式或使用标准（非严格）工具调用。

### 输入示例 {#input-examples}

对于复杂工具，可以提供使用示例，帮助 Claude 正确调用。在工具的 `extras` 参数中设置 `input_examples` 即可。

```python
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

@tool(
    extras={ # [!code highlight]
        "input_examples": [ # [!code highlight]
            { # [!code highlight]
                "query": "weather report", # [!code highlight]
                "location": "San Francisco", # [!code highlight]
                "format": "detailed" # [!code highlight]
            }, # [!code highlight]
            { # [!code highlight]
                "query": "temperature", # [!code highlight]
                "location": "New York", # [!code highlight]
                "format": "brief" # [!code highlight]
            } # [!code highlight]
        ] # [!code highlight]
    } # [!code highlight]
)
def search_weather_data(query: str, location: str, format: str = "brief") -> str:
    """Search weather database with specific query and format preferences.

    Args:
        query: The type of weather information to retrieve
        location: City or region to search
        format: Output format, either 'brief' or 'detailed'
    """
    return f"{format.title()} {query} for {location}: Data found"

model = ChatAnthropic(model="claude-sonnet-4-6")
model_with_tools = model.bind_tools([search_weather_data])

response = model_with_tools.invoke(
    "Get me a detailed weather report for Seattle"
)
```

`extras` 参数还支持以下选项：
- `defer_loading`（布尔值）：在[工具搜索](#tool-search)或[对话中途更改工具](#change-tools-mid-conversation)时按需加载工具。
- `cache_control`（字典）：为工具启用[提示词缓存](#caching-tools)。
- `eager_input_streaming`（布尔值）：为该工具启用[细粒度工具流式传输](#fine-grained-tool-streaming)。

### 细粒度工具流式传输 {#fine-grained-tool-streaming}

Anthropic 支持[细粒度工具流式传输](https://platform.claude.com/docs/en/agents-and-tools/tool-use/fine-grained-tool-streaming)，可降低携带大型参数的工具调用的流式传输延迟。

细粒度流式传输会在参数数据可用时立即发送，而不是完整缓冲参数后再传送。对于大型工具参数，这可将初始延迟从 15 秒缩短到约 3 秒。

> [!WARNING]
>
> 细粒度流式传输可能返回无效或不完整的 JSON 输入，尤其是在响应完成前达到 `max_tokens` 时。请对不完整的 JSON 数据实现相应的错误处理。


如果要对某个工具逐步流式传输参数，请在该工具上设置 `extras={"eager_input_streaming": True}`。这个值会随工具定义传给 Anthropic API。

```python
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

model = ChatAnthropic(model="claude-sonnet-4-6")

@tool(extras={"eager_input_streaming": True})
def write_document(title: str, content: str) -> str:
    """Write a document with the given title and content."""
    return f"Document '{title}' written successfully"

model_with_tools = model.bind_tools([write_document])

# Stream tool calls with reduced latency
for chunk in model_with_tools.stream(
    "Write a detailed technical document about the benefits of streaming APIs"
):
    print(chunk.content)
```

流式数据会以 `input_json_delta` 块的形式出现在 `chunk.content` 中。可累积这些块以构建完整的工具参数：

```python
import json

from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

model = ChatAnthropic(model="claude-sonnet-4-6")

@tool(extras={"eager_input_streaming": True})
def write_document(title: str, content: str) -> str:
    """Write a document with the given title and content."""
    return f"Document '{title}' written successfully"

model_with_tools = model.bind_tools([write_document])

accumulated_json = ""

for chunk in model_with_tools.stream("Write a document about AI"):
    for block in chunk.content:
        if isinstance(block, dict) and block.get("type") == "input_json_delta":
            accumulated_json += block.get("partial_json", "")
            try:
                # Try to parse accumulated JSON
                parsed = json.loads(accumulated_json)
                print(f"Complete args: {parsed}")
            except json.JSONDecodeError:
                # JSON is still incomplete, continue accumulating
                pass
```

```text
Complete args: {'title': 'Artificial Intelligence: An Overview', 'content': '# Artificial Intelligence: An Overview...
```

### 程序化工具调用 {#programmatic-tool-calling}

> [!INFO]
>
> 程序化工具调用需要安装 `langchain-anthropic>=1.3.0`。支持的模型见 [Claude 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling)。


可以配置从 Claude 的[代码执行](#code-execution)环境调用工具，以降低涉及大量数据处理或多工具工作流的延迟和令牌消耗。

详情见 Claude 的[程序化工具调用指南](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling)。使用此功能时：

- 将内置的[代码执行](#code-execution)工具加入工具集。
- 在要程序化调用的工具上设置 `extras={"allowed_callers": ["code_execution_20250825"]}`。

下面是使用 [`create_agent`](/oss/langchain/agents) 的完整示例。

> [!TIP]
>
> 可在初始化时指定 `reuse_last_container`，自动复用前一次模型响应中的代码执行容器。


```python
from langchain.agents import create_agent
from langchain.tools import tool
from langchain_anthropic import ChatAnthropic


@tool(extras={"allowed_callers": ["code_execution_20250825"]}) # [!code highlight]
def get_weather(location: str) -> str:
    """Get the weather at a location."""
    return "It's sunny."

tools = [
    {"type": "code_execution_20250825", "name": "code_execution"}, # [!code highlight]
    get_weather,
]

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    reuse_last_container=True,  # [!code highlight]
)

agent = create_agent(model, tools=tools)

input_query = {
    "role": "user",
    "content": "What's the weather in Boston?",
}

result = agent.invoke({"messages": [input_query]})
```

## 多模态 {#multimodal}

Claude 支持以内容块形式输入图像和 PDF，既支持 Anthropic 原生格式（见[视觉](https://platform.claude.com/docs/en/build-with-claude/vision)和 [PDF 支持](https://platform.claude.com/docs/en/build-with-claude/pdf-support)文档），也支持 LangChain [标准格式](/oss/langchain/messages#multimodal)。

### 受支持的输入方式 {#supported-input-methods}

| 方式 | 图像 | PDF |
|--------|:-----:|:---:|
| 内联 Base64 数据 | ✅ | ✅ |
| HTTP/HTTPS URL | ✅ | ✅ |
| [Files API](https://platform.claude.com/docs/en/build-with-claude/files) | ✅ | ✅ |

> [!TIP]
>
> 也可使用 Files API 将文件上传到容器，供 Claude 内置的代码执行工具使用。详情见[代码执行](#code-execution)一节。


### 图像输入 {#image-input}

使用采用列表内容格式的 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage) 同时提供图像和文本。

```python URL
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage

model = ChatAnthropic(model="claude-sonnet-4-6")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the image at the URL."},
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
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage

model = ChatAnthropic(model="claude-sonnet-4-6")

image_url = "https://picsum.photos/id/237/200/300"
image_data = base64.b64encode(httpx.get(image_url, follow_redirects=True).content).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe the image."},
        { # [!code highlight]
            "type": "image", # [!code highlight]
            "base64": image_data, # [!code highlight]
            "mime_type": "image/jpeg", # [!code highlight]
        }, # [!code highlight]
    ]
)
response = model.invoke([message])
```

```python Files API
import anthropic
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage

client = anthropic.Anthropic()
file = client.beta.files.upload(
    file=("image.png", open("/path/to/image.png", "rb"), "image/png"),
)

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    betas=["files-api-2025-04-14"], # [!code highlight]
)

message = HumanMessage(
    content=[
        {"type": "text", "text": "Describe this image."},
        {
            "type": "image",
            "file_id": file.id, # [!code highlight]
        },
    ]
)
response = model.invoke([message])
```

### PDF 输入 {#pdf-input}

同时提供 PDF 文件和文本作为输入。

```python URL
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage

model = ChatAnthropic(model="claude-sonnet-4-6")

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
import httpx
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage

model = ChatAnthropic(model="claude-sonnet-4-6")

pdf_url = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
pdf_data = base64.b64encode(httpx.get(pdf_url).content).decode("utf-8")

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this document."},
        {
            "type": "file",
            "base64": pdf_data, # [!code highlight]
            "mime_type": "application/pdf", # [!code highlight]
        },
    ]
)
response = model.invoke([message])
```

```python Files API
import anthropic
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage

client = anthropic.Anthropic()
file = client.beta.files.upload(
    file=("document.pdf", open("/path/to/document.pdf", "rb"), "application/pdf"),
)

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    betas=["files-api-2025-04-14"], # [!code highlight]
)

message = HumanMessage(
    content=[
        {"type": "text", "text": "Summarize this document."},
        {
            "type": "file",
            "file_id": file.id, # [!code highlight]
        },
    ]
)
response = model.invoke([message])
```

## 扩展思考 {#extended-thinking}

部分 Claude 模型支持[扩展思考](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)，可输出形成最终答复的逐步推理过程。

兼容的模型见 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/extended-thinking#supported-models)。

若要启用扩展思考，请在初始化 [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic) 时指定 `thinking` 参数。需要时也可在调用时传入此参数。

使用 Claude Sonnet 及更早的模型时，需要指定令牌预算。对于 Claude Opus 4.6 及更新模型，可以使用自适应思考来自动确定预算。

```python With token budget
import json
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    max_tokens=5000,
    thinking={"type": "enabled", "budget_tokens": 2000}, # [!code highlight]
)

response = model.invoke("What is the cube root of 50.653?")
print(json.dumps(response.content_blocks, indent=2))
```

```python Adaptive (Opus 4.6+)
import json
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-opus-4-8",
    max_tokens=5000,
    thinking={"type": "adaptive"}, # [!code highlight]
)

response = model.invoke("What is the cube root of 50.653?")
print(json.dumps(response.content_blocks, indent=2))
```

```python Invocation param
import json
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

response = model.invoke(
    "What is the cube root of 50.653?",
    max_tokens=5000,
    thinking={"type": "enabled", "budget_tokens": 2000} # [!code highlight]
)
print(json.dumps(response.content_blocks, indent=2))
```

```json
[
  {
    "type": "reasoning",
    "reasoning": "To find the cube root of 50.653, I need to find the value of $x$ such that $x^3 = 50.653$.\n\nI can try to estimate this first. \n$3^3 = 27$\n$4^3 = 64$\n\nSo the cube root of 50.653 will be somewhere between 3 and 4, but closer to 4.\n\nLet me try to compute this more precisely. I can use the cube root function:\n\ncube root of 50.653 = 50.653^(1/3)\n\nLet me calculate this:\n50.653^(1/3) \u2248 3.6998\n\nLet me verify:\n3.6998^3 \u2248 50.6533\n\nThat's very close to 50.653, so I'm confident that the cube root of 50.653 is approximately 3.6998.\n\nActually, let me compute this more precisely:\n50.653^(1/3) \u2248 3.69981\n\nLet me verify once more:\n3.69981^3 \u2248 50.652998\n\nThat's extremely close to 50.653, so I'll say that the cube root of 50.653 is approximately 3.69981.",
    "extras": {"signature": "ErUBCkYIBxgCIkB0UjV..."}
  },
  {
    "type": "text",
    "text": "The cube root of 50.653 is approximately 3.6998.\n\nTo verify: 3.6998\u00b3 = 50.6530, which is very close to our original number.",
  }
]
```

> [!WARNING]
>
> Claude Messages API 对 Claude Sonnet 3.7 和 Claude 4 模型采用不同的思考处理方式。
>
> 详情请参阅 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/extended-thinking#differences-in-thinking-across-model-versions)。


## 推理强度 {#effort}

部分 Claude 模型支持[推理强度](https://platform.claude.com/docs/en/build-with-claude/effort)功能，可控制 Claude 在响应时使用的令牌数，以平衡响应质量、延迟和成本。

> [!INFO]
>
> **支持的模型**
>
> Claude Opus 4.6 和 Claude Opus 4.5 已正式支持推理强度。`max` 级别仅由 Claude Opus 4.6 支持，`xhigh` 级别由 Claude Opus 4.7 支持。Anthropic 可能随时增改支持的模型，请以 [Claude 推理强度文档](https://platform.claude.com/docs/en/build-with-claude/effort)为准。


```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-opus-4-5-20251101",
    effort="medium",  # Options: "max", "xhigh", "high", "medium", "low" [!code highlight]
)

response = model.invoke("Analyze the trade-offs between microservices and monolithic architectures")
```

> [!NOTE]
>
> 将 `effort` 设为 `"high"` 和完全省略该参数的行为相同。


无论是在实例化还是调用时，`effort` 都是标准参数 [`reasoning_effort`](/oss/langchain/models#reasoning) 的别名。如果同时设置两者，以 `effort` 为准。

> [!NOTE]
>
> `reasoning_effort` 要求安装 `langchain-anthropic>=1.5.3`。


```python
model = ChatAnthropic(model="claude-opus-4-6")
response = model.invoke(
    "Analyze the trade-offs between microservices and monolithic architectures",
    reasoning_effort="high",
)
```

何时使用不同强度级别以及哪些模型支持该功能，请参阅 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/effort)。

## 任务预算 {#task-budgets}

Claude Opus 4.7 及更新模型支持[任务预算](https://platform.claude.com/docs/en/build-with-claude/task-budgets)。它为智能体循环（思考、工具调用、工具结果和最终输出）提供参考令牌目标。模型看到不断减少的剩余预算，据此安排任务优先级并适时收尾。与 `max_tokens` 不同，任务预算不是硬性上限。

> [!INFO]
>
> 任务预算需要安装 `langchain-anthropic>=1.4.1`，目前处于测试阶段。


```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-opus-4-8",
    output_config={  # [!code highlight]
        "effort": "high",  # [!code highlight]
        "task_budget": {"type": "tokens", "total": 128_000},  # [!code highlight]
    },  # [!code highlight]
)
```

## 引用 {#citations}

Anthropic 的[引用](https://platform.claude.com/docs/en/build-with-claude/citations)功能，让 Claude 可以根据用户提供的来源文档为回答引证。

查询中包含启用了 `"citations": {"enabled": True}` 的[文档](https://platform.claude.com/docs/en/build-with-claude/citations#document-types)或 `search_result` 内容块时，Claude 可能会在响应中生成引用。

### 简单示例 {#simple-example}

本例传入一份[纯文本文档](https://platform.claude.com/docs/en/build-with-claude/citations#plain-text-documents)。Claude 会在后台[自动切分](https://platform.claude.com/docs/en/build-with-claude/citations#plain-text-documents)输入文本，切成句子供生成引用时使用。

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-haiku-4-5-20251001")

messages = [
    {
        "role": "user",
        "content": [
            {
                "type": "document",
                "source": {
                    "type": "text",
                    "media_type": "text/plain",
                    "data": "The grass is green. The sky is blue.",
                },
                "title": "My Document",
                "context": "This is a trustworthy document.",
                "citations": {"enabled": True},
            },
            {"type": "text", "text": "What color is the grass and sky?"},
        ],
    }
]
response = model.invoke(messages)
response.content
```

```python
[{'text': 'Based on the document, ', 'type': 'text'},
 {'text': 'the grass is green',
  'type': 'text',
  'citations': [{'type': 'char_location',
    'cited_text': 'The grass is green. ',
    'document_index': 0,
    'document_title': 'My Document',
    'start_char_index': 0,
    'end_char_index': 20}]},
 {'text': ', and ', 'type': 'text'},
 {'text': 'the sky is blue',
  'type': 'text',
  'citations': [{'type': 'char_location',
    'cited_text': 'The sky is blue.',
    'document_index': 0,
    'document_title': 'My Document',
    'start_char_index': 20,
    'end_char_index': 36}]},
 {'text': '.', 'type': 'text'}]
```

### 在工具结果中使用（智能体式 RAG） {#in-tool-results-agentic-rag}

Claude 支持 [search_result](https://platform.claude.com/docs/en/build-with-claude/search-results) 内容块，可表示从知识库或其他自定义来源查询到的、能够引用的结果。这些块既可以像上面的示例那样直接传给 Claude，也可以放在工具结果中。这样，Claude 就可以依据工具调用结果为回答添加引用。

要在回复工具调用时传入搜索结果，请定义一个工具，返回由 `search_result` 内容块组成的列表，使用 Anthropic 原生格式。例如：

```python
def retrieval_tool(query: str) -> list[dict]:
    """Access my knowledge base."""

    # Run a search (e.g., with a LangChain vector store)
    results = vector_store.similarity_search(query=query, k=2)

    # Package results into search_result blocks
    return [
        {
            "type": "search_result",
            # Customize fields as desired, using document metadata or otherwise
            "title": "My Document Title",
            "source": "Source description or provenance",
            "citations": {"enabled": True},
            "content": [{"type": "text", "text": doc.page_content}],
        }
        for doc in results
    ]
```


<details>
<summary>使用 LangGraph 的端到端示例</summary>

这是一个端到端示例：先把示例文档写入 LangChain [向量存储](/oss/integrations/vectorstores/)，再为 Claude 提供一个能查询这些文档的工具。

此处的工具接收搜索查询和一个 `category` 字符串字面量，也可以使用任何有效的工具签名。

此示例需要安装 `langchain-openai` 和 `numpy`：

```bash
pip install langchain-openai numpy
```

```python
from typing import Literal

from langchain.chat_models import init_chat_model
from langchain.embeddings import init_embeddings
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langgraph.checkpoint.memory import InMemorySaver
from langchain.agents import create_agent


# Set up vector store
# Ensure you set your OPENAI_API_KEY environment variable
embeddings = init_embeddings("openai:text-embedding-3-small")
vector_store = InMemoryVectorStore(embeddings)

document_1 = Document(
    id="1",
    page_content=(
        "To request vacation days, submit a leave request form through the "
        "HR portal. Approval will be sent by email."
    ),
    metadata={
        "category": "HR Policy",
        "doc_title": "Leave Policy",
        "provenance": "Leave Policy - page 1",
    },
)
document_2 = Document(
    id="2",
    page_content="Managers will review vacation requests within 3 business days.",
    metadata={
        "category": "HR Policy",
        "doc_title": "Leave Policy",
        "provenance": "Leave Policy - page 2",
    },
)
document_3 = Document(
    id="3",
    page_content=(
        "Employees with over 6 months tenure are eligible for 20 paid vacation days "
        "per year."
    ),
    metadata={
        "category": "Benefits Policy",
        "doc_title": "Benefits Guide 2025",
        "provenance": "Benefits Policy - page 1",
    },
)

documents = [document_1, document_2, document_3]
vector_store.add_documents(documents=documents)


# Define tool
async def retrieval_tool(
    query: str, category: Literal["HR Policy", "Benefits Policy"]
) -> list[dict]:
    """Access my knowledge base."""

    def _filter_function(doc: Document) -> bool:
        return doc.metadata.get("category") == category

    results = vector_store.similarity_search(
        query=query, k=2, filter=_filter_function
    )

    return [
        {
            "type": "search_result",
            "title": doc.metadata["doc_title"],
            "source": doc.metadata["provenance"],
            "citations": {"enabled": True},
            "content": [{"type": "text", "text": doc.page_content}],
        }
        for doc in results
    ]



# Create agent
model = init_chat_model("claude-haiku-4-5-20251001")

checkpointer = InMemorySaver()
agent = create_agent(model, [retrieval_tool], checkpointer=checkpointer)


# Invoke on a query
config = {"configurable": {"thread_id": "session_1"}}

input_message = {
    "role": "user",
    "content": "How do I request vacation days?",
}
stream = await agent.astream_events(
    {"messages": [input_message]},
    config,
    version="v3",
)
async for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

</details>


### 与文本切分器搭配使用 {#using-with-text-splitters}

Anthropic 也允许使用[自定义文档](https://platform.claude.com/docs/en/build-with-claude/citations#custom-content-documents)类型自行指定切分结果。LangChain [文本切分器](/oss/integrations/splitters/)可用于生成有意义的分块。下例切分 LangChain 的 `README.md`（一份 Markdown 文档），并将其作为上下文传给 Claude：

此示例需要安装 [`langchain-text-splitters`](https://reference.langchain.com/python/langchain-text-splitters)：

```bash
pip install langchain-text-splitters
```

```python expandable
import requests
from langchain_anthropic import ChatAnthropic
from langchain_text_splitters import MarkdownTextSplitter


def format_to_anthropic_documents(documents: list[str]):
    return {
        "type": "document",
        "source": {
            "type": "content",
            "content": [{"type": "text", "text": document} for document in documents],
        },
        "citations": {"enabled": True},
    }


# Pull readme
get_response = requests.get(
    "https://raw.githubusercontent.com/langchain-ai/langchain/master/README.md"
)
readme = get_response.text

# Split into chunks
splitter = MarkdownTextSplitter(
    chunk_overlap=0,
    chunk_size=50,
)
documents = splitter.split_text(readme)

# Construct message
message = {
    "role": "user",
    "content": [
        format_to_anthropic_documents(documents),
        {"type": "text", "text": "Give me a link to LangChain's tutorials."},
    ],
}

# Query model
model = ChatAnthropic(model="claude-haiku-4-5-20251001")
response = model.invoke([message])
```

## 提示词缓存 {#prompt-caching}

Anthropic 支持[缓存](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)提示词中的元素，包括消息、工具定义、工具结果、图像和文档。这样可以复用大型文档、指令、[少样本文档](/langsmith/create-few-shot-evaluators)和其他数据，降低延迟和成本。

直接调用模型时，可通过两种方式开启提示词缓存：

- **[自动缓存](#automatic-caching)**：在调用时传入 `cache_control`（`model.invoke(..., cache_control=...)`）。这是提供商在 API 层实现的缓存：Anthropic API 会将缓存断点设在最后一个可缓存的内容块上，并随对话增长向后移动断点。
- **[显式缓存断点](#explicit-cache-breakpoints)**：直接在单个内容块上设置 `cache_control`，精确控制要缓存的内容。

> [!WARNING]
>
> 只有部分 Claude 模型支持提示词缓存。详情见 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#supported-models)。


> [!NOTE]
>
> 对于 LangChain 智能体，如果希望 LangChain 优化稳定的系统提示词和工具内容，建议使用 [`AnthropicPromptCachingMiddleware`](/oss/integrations/middleware/anthropic#prompt-caching)。此中间件是 LangChain 智能体运行框架中的优化，与下文直接对应 Anthropic API 行为的调用级 `cache_control` 不同。


### 自动缓存 {#automatic-caching}

> [!INFO]
>
> 自动缓存要求安装 `langchain-anthropic>=1.4.0`。


调用时传入 `cache_control`，会自动缓存到最后一个可缓存块为止的全部内容，并包含该块。后续使用相同前缀的请求会自动复用已缓存的内容。缓存断点随对话增长向后移动，无需自行管理每个 `cache_control` 标记。

```python
from langchain_anthropic import ChatAnthropic
import requests

model = ChatAnthropic(model="claude-sonnet-4-5")

# Pull LangChain readme
get_response = requests.get(
    "https://raw.githubusercontent.com/langchain-ai/langchain/b476fdb54aa6e6f5f0b24a68c2f4a94e43b369f9/README.md"
)
readme = get_response.text

messages = [
    {
        "role": "system",
        "content": [
            {
                "type": "text",
                "text": "You are a technology expert.",
            },
            {
                "type": "text",
                "text": f"{readme}"
            },
        ],
    },
    {
        "role": "user",
        "content": "What's LangChain, according to its README?",
    },
]

response = model.invoke(
    messages,
    cache_control={"type": "ephemeral"},  # [!code highlight]
)

usage = response.usage_metadata["input_token_details"]
print(f"Usage:\n{usage}")

```

要缓存 1 小时，请指定 `ttl` 字段：

```python
response = model.invoke(
    messages,
    cache_control={"type": "ephemeral", "ttl": "1h"},  # [!code highlight]
)
```

### 显式缓存断点 {#explicit-cache-breakpoints}

要进行细粒度控制，可用 `cache_control` 标记单个内容块。适合需要分别缓存更新频率不同的部分时使用。

#### 消息 {#messages}

```python expandable
import requests
from langchain_anthropic import ChatAnthropic


model = ChatAnthropic(model="claude-sonnet-4-5")

# Pull LangChain readme
get_response = requests.get(
    "https://raw.githubusercontent.com/langchain-ai/langchain/b476fdb54aa6e6f5f0b24a68c2f4a94e43b369f9/README.md"
)
readme = get_response.text

messages = [
    {
        "role": "system",
        "content": [
            {
                "type": "text",
                "text": "You are a technology expert.",
            },
            {
                "type": "text",
                "text": f"{readme}",
                "cache_control": {"type": "ephemeral"},  # [!code highlight]
            },
        ],
    },
    {
        "role": "user",
        "content": "What's LangChain, according to its README?",
    },
]

response_1 = model.invoke(messages)
response_2 = model.invoke(messages)

usage_1 = response_1.usage_metadata["input_token_details"]
usage_2 = response_2.usage_metadata["input_token_details"]

print(f"First invocation:\n{usage_1}")
print(f"\nSecond:\n{usage_2}")
```

```python
First invocation:
{'cache_read': 0, 'cache_creation': 0, 'ephemeral_5m_input_tokens': 1569, 'ephemeral_1h_input_tokens': 0}

Second:
{'cache_read': 1569, 'cache_creation': 0, 'ephemeral_5m_input_tokens': 0, 'ephemeral_1h_input_tokens': 0}
```

> [!TIP]
>
> **缓存 1 小时**
>
> 默认缓存寿命为 5 分钟。若要延长，请在 `cache_control` 字段中指定 `"ttl": "1h"`。写入 1 小时缓存的费用为基础输入令牌价格的 2 倍，写入 5 分钟缓存则为 1.25 倍。
>
>
> <details>
> <summary>示例</summary>
>
>
>
> ```python
> model = ChatAnthropic(model="claude-sonnet-4-6")
>
> messages = [
>     {
>         "role": "user",
>         "content": [
>             {
>                 "type": "text",
>                 "text": f"{long_text}",
>                 "cache_control": {"type": "ephemeral", "ttl": "1h"}, # [!code highlight]
>             },
>         ],
>     }
> ]
> ```
>
> 缓存令牌计数的详细信息会记录在响应的 [`usage_metadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata) 中的 [`InputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/InputTokenDetails) 上：
>
> ```python
> response = model.invoke(messages)
> response.usage_metadata
> ```
> ```json
> {
>     "input_tokens": 1500,
>     "output_tokens": 200,
>     "total_tokens": 1700,
>     "input_token_details": {
>         "cache_read": 0,
>         "cache_creation": 1000,
>         "ephemeral_1h_input_tokens": 750,
>         "ephemeral_5m_input_tokens": 250,
>     }
> }
> ```
>
> </details>
>
>


#### 缓存工具 {#caching-tools}

```python expandable
import requests

from langchain_anthropic import ChatAnthropic
from langchain.tools import tool


# For demonstration purposes, we artificially expand the
# tool description using the LangChain README text.
get_response = requests.get(
    "https://raw.githubusercontent.com/langchain-ai/langchain/master/README.md"
)
readme = get_response.text
description = (
    "Get the weather at a location. "
    f"By the way, check out this readme: {readme}"
)


@tool(description=description, extras={"cache_control": {"type": "ephemeral"}})  # [!code highlight]
def get_weather(location: str) -> str:
    return "It's sunny."


model = ChatAnthropic(model="claude-sonnet-4-6")
model_with_tools = model.bind_tools([get_weather])
query = "What's the weather in San Francisco?"

response_1 = model_with_tools.invoke(query)
response_2 = model_with_tools.invoke(query)

usage_1 = response_1.usage_metadata["input_token_details"]
usage_2 = response_2.usage_metadata["input_token_details"]

print(f"First invocation:\n{usage_1}")
print(f"\nSecond:\n{usage_2}")
```

```python
First invocation:
{'cache_read': 0, 'cache_creation': 1809}

Second:
{'cache_read': 1809, 'cache_creation': 0}
```

#### 对话应用中的增量缓存 {#incremental-caching-in-conversational-applications}

在[多轮对话](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#continuing-a-multi-turn-conversation)中，可使用提示词缓存来保留早先的消息上下文，避免重复处理。

可以通过在最后一条消息中设置 `cache_control` 来启用增量缓存。后续消息会自动复用 Claude 先前缓存的最长前缀。

下面实现一个使用此功能的简单聊天机器人。我们沿用 LangChain 的[聊天机器人教程](/oss/langchain/quickstart)，并添加一个自定义[归约器](/oss/langgraph/graph-api#reducers)，自动为每条用户消息的最后一个内容块添加 `cache_control` 标记：


<details>
<summary>使用增量提示词缓存的聊天机器人</summary>

```python expandable
import requests
from langchain_anthropic import ChatAnthropic
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import START, StateGraph, add_messages
from typing_extensions import Annotated, TypedDict


model = ChatAnthropic(model="claude-sonnet-4-6")

# Pull LangChain readme
get_response = requests.get(
    "https://raw.githubusercontent.com/langchain-ai/langchain/master/README.md"
)
readme = get_response.text


def messages_reducer(left: list, right: list) -> list:
    # Update last user message
    for i in range(len(right) - 1, -1, -1):
        if right[i].type == "human":
            right[i].content[-1]["cache_control"] = {"type": "ephemeral"}
            break

    return add_messages(left, right)


class State(TypedDict):
    messages: Annotated[list, messages_reducer]


workflow = StateGraph(state_schema=State)


# Define the function that calls the model
def call_model(state: State):
    response = model.invoke(state["messages"])
    return {"messages": [response]}


# Define the (single) node in the graph
workflow.add_edge(START, "model")
workflow.add_node("model", call_model)

# Add memory
memory = MemorySaver()
app = workflow.compile(checkpointer=memory)
```

```python
from langchain.messages import HumanMessage

config = {"configurable": {"thread_id": "abc123"}}

query = "Hi! I'm Bob."

input_message = HumanMessage([{"type": "text", "text": query}])
output = app.invoke({"messages": [input_message]}, config)
output["messages"][-1].pretty_print()
print(f"\n{output['messages'][-1].usage_metadata['input_token_details']}")
```

```python
================================== Ai Message ==================================

Hello, Bob! It's nice to meet you. How are you doing today? Is there something I can help you with?

{'cache_read': 0, 'cache_creation': 0, 'ephemeral_5m_input_tokens': 0, 'ephemeral_1h_input_tokens': 0}
```

```python
query = f"Check out this readme: {readme}"

input_message = HumanMessage([{"type": "text", "text": query}])
output = app.invoke({"messages": [input_message]}, config)
output["messages"][-1].pretty_print()
print(f"\n{output['messages'][-1].usage_metadata['input_token_details']}")
```

```text
================================== Ai Message ==================================

I can see you've shared the README from the LangChain GitHub repository. This is the documentation for LangChain, which is a popular framework for building applications powered by Large Language Models (LLMs). Here's a summary of what the README contains:

LangChain is:
- A framework for developing LLM-powered applications
- Helps chain together components and integrations to simplify AI application development
- Provides a standard interface for models, embeddings, vector stores, etc.

Key features/benefits:
- Real-time data augmentation (connect LLMs to diverse data sources)
- Model interoperability (swap models easily as needed)
- Large ecosystem of integrations

The LangChain ecosystem includes:
- LangSmith - For evaluations and observability
- LangGraph - For building complex agents with customizable architecture
- LangSmith - For deployment and scaling of agents

The README also mentions installation instructions (`pip install -U langchain`) and links to various resources including tutorials, how-to guides, conceptual guides, and API references.

Is there anything specific about LangChain you'd like to know more about, Bob?

{'cache_read': 0, 'cache_creation': 1846, 'ephemeral_5m_input_tokens': 1846, 'ephemeral_1h_input_tokens': 0}
```

```python
query = "What was my name again?"

input_message = HumanMessage([{"type": "text", "text": query}])
output = app.invoke({"messages": [input_message]}, config)
output["messages"][-1].pretty_print()
print(f"\n{output['messages'][-1].usage_metadata['input_token_details']}")
```

```text
================================== Ai Message ==================================

Your name is Bob. You introduced yourself at the beginning of our conversation.

{'cache_read': 1846, 'cache_creation': 278, 'ephemeral_5m_input_tokens': 278, 'ephemeral_1h_input_tokens': 0}
```

在 [LangSmith 追踪](https://smith.langchain.com/public/4d0584d8-5f9e-4b91-8704-93ba2ccf416a/r)中切换到“raw output”（原始输出），即可看到发往对话模型的具体消息，包括 `cache_control` 键。

</details>


## 令牌计数 {#token-counting}

在将消息发送给模型前，可以通过 [`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/get_num_tokens_from_messages) 统计令牌数。该方法使用 Anthropic 官方的[令牌计数 API](https://platform.claude.com/docs/en/build-with-claude/token-counting)。


<details>
<summary>统计消息的令牌数</summary>



```python
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage, SystemMessage

model = ChatAnthropic(model="claude-sonnet-4-6")

messages = [
    SystemMessage(content="You are a scientist"),
    HumanMessage(content="Hello, Claude"),
]

token_count = model.get_num_tokens_from_messages(messages)
print(token_count)
```

```text
14
```

</details>


<details>
<summary>统计工具的令牌数</summary>



使用工具时，也可以统计令牌数：

```python
from langchain.tools import tool

@tool(parse_docstring=True)
def get_weather(location: str) -> str:
    """Get the current weather in a given location

    Args:
        location: The city and state, e.g. San Francisco, CA
    """
    return "Sunny"

messages = [
    HumanMessage(content="What's the weather like in San Francisco?"),
]

token_count = model.get_num_tokens_from_messages(messages, tools=[get_weather])
print(token_count)
```

```text
586
```

</details>


## 在对话中途发送系统消息 {#mid-conversation-system-messages}

> [!NOTE]
>
> 在对话中途发送系统消息，要求安装 `langchain-anthropic>=1.7.3`。


受支持的 Claude 模型接受[对话中途发送的系统消息](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages)。其中的指令从发送位置起生效。加入此类消息不会更改前面的轮次，因此也不会使之前轮次的[提示词缓存](#prompt-caching)失效。

开头的 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 始终放在顶层 `system` 字段。后续的 `SystemMessage` 若同时满足以下条件，`ChatAnthropic` 会按它在对话中的原位置发送：

- 模型支持对话中途添加系统消息。支持列表见 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages)。
- 该消息紧跟在用户消息或工具消息之后，且自身是最后一条消息，或后面紧跟一条 AI 消息。

否则，`ChatAnthropic` 会发出警告，并把消息移动到顶层 `system` 字段，使它应用于整个对话。如果开头的系统消息已占据该字段，`ChatAnthropic` 会抛出 `ValueError`。

```python
from langchain.messages import AIMessage, HumanMessage, SystemMessage
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-opus-5-5")

response = model.invoke(
    [
        SystemMessage("You are a travel assistant."),
        HumanMessage("Suggest a day trip from Lisbon."),
        AIMessage("Sintra is a good choice: palaces, gardens, and a short train ride."),
        HumanMessage("How do I get there?"),
        SystemMessage("The user has switched to the mobile app. Keep answers under 50 words."),  # [!code highlight]
    ]
)
```

有关措辞建议和完整的位置规则，请参阅 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages)。

### 在对话中途更改工具 {#change-tools-mid-conversation}

> [!NOTE]
>
> 在对话中途更改工具，要求安装 `langchain-anthropic>=1.7.4`。


对话中途的 `SystemMessage` 也可以使用 Anthropic 的 [`tool_addition` 和 `tool_removal`](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages#mid-conversation-tool-changes) 内容块来添加或移除工具。直接编辑请求中的 `tools` 会让整个对话的提示词缓存失效。这些内容块不改动 `tools`，因此仍可匹配缓存的前缀。

上文的[位置和模型规则](#mid-conversation-system-messages)仍然适用。如果 `ChatAnthropic` 无法按原位置发送消息，它会发出警告并丢弃更改工具的内容块。

`ChatAnthropic` 会添加所需的测试版请求头，无需设置 `betas`。

若要在对话中途添加工具，请先用 `extras={"defer_loading": True}` 绑定该工具，让 Claude 起初看不到它。然后，在 `tool_addition` 块中按名称引用它：

```python
from langchain.messages import HumanMessage, SystemMessage
from langchain.tools import tool
from langchain_anthropic import ChatAnthropic


@tool
def get_time() -> str:
    """Get the current time."""
    return "12:00"


@tool(extras={"defer_loading": True})  # [!code highlight]
def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    return f"It's sunny in {location}."


model = ChatAnthropic(model="claude-opus-5-5")
model_with_tools = model.bind_tools([get_time, get_weather])

response = model_with_tools.invoke(
    [
        HumanMessage("What's the weather in San Francisco?"),
        SystemMessage(
            [
                {  # [!code highlight]
                    "type": "tool_addition",  # [!code highlight]
                    "tool": {"type": "tool_reference", "name": "get_weather"},  # [!code highlight]
                },  # [!code highlight]
            ]
        ),
    ]
)
```

如果在请求中延迟加载了所有工具，API 会拒绝该请求。因此必须至少绑定一个未设置 `defer_loading` 的工具。

要移除工具，请在 `tool_removal` 块中引用它。后续可通过 `tool_addition` 再次提供该工具。

```python
SystemMessage(
    [
        {
            "type": "tool_removal",
            "tool": {"type": "tool_reference", "name": "get_weather"},
        },
    ]
)
```

要添加未提前绑定的工具，可使用 `tool_definition` [内联定义工具](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages#define-tools-in-a-message-beta)。内联定义处于测试阶段，仅适用于 Claude API。

```python
from langchain.messages import HumanMessage, SystemMessage
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-opus-5-5")

response = model.invoke(
    [
        HumanMessage("How many orders did we get yesterday?"),
        SystemMessage(
            [
                {
                    "type": "tool_addition",
                    "tool": {
                        "type": "tool_definition",  # [!code highlight]
                        "definition": {  # [!code highlight]
                            "name": "db_query",
                            "description": "Run a read-only SQL query against the analytics database.",
                            "input_schema": {
                                "type": "object",
                                "properties": {"sql": {"type": "string"}},
                                "required": ["sql"],
                            },
                        },
                    },
                },
            ]
        ),
    ]
)
```

也可以把这些内容块包装在 `non_standard` 块中，这是 `content_blocks` 返回它们的格式。无论使用哪种形式，`ChatAnthropic` 发送的请求相同。

## 上下文管理 {#context-management}

Anthropic 支持上下文管理功能，自动管理模型的上下文窗口，以优化性能和成本。

详情和配置选项请参阅 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/context-editing)。

### 清除工具使用记录 {#clearing-tool-uses}

从上下文中清除工具结果，可在保持对话连贯的同时减少令牌用量。

> [!INFO]
>
> **安装 `langchain-anthropic>=0.3.21` 即可使用上下文管理**
>
> 要在模型调用中启用上下文管理，必须指定测试版请求头 `context-management-2025-06-27`。


```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    betas=["context-management-2025-06-27"], # [!code highlight]
    context_management={"edits": [{"type": "clear_tool_uses_20250919"}]}, # [!code highlight]
)
model_with_tools = model.bind_tools([{"type": "web_search_20260209", "name": "web_search"}])
response = model_with_tools.invoke("Search for recent developments in AI")
```

### 自动压缩 {#automatic-compaction}

Claude Opus 4.6 及更新模型支持[服务端自动压缩](https://platform.claude.com/docs/en/build-with-claude/compaction)，在上下文窗口接近上限时有选择地压缩对话历史。这样无需手动管理上下文，也能支持更长的对话。

> [!INFO]
>
> **自动压缩的要求：**
>
> - Claude Opus 4.6 或更新版本
> - `langchain-anthropic>=1.3.0`
> - 测试版请求头 `compact-2026-01-12`


```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-opus-4-8",
    betas=["compact-2026-01-12"], # [!code highlight]
    max_tokens=4096,
    context_management={ # [!code highlight]
        "edits": [ # [!code highlight]
            { # [!code highlight]
                "type": "compact_20260112", # [!code highlight]
                "trigger": {"type": "input_tokens", "value": 50000}, # [!code highlight]
            } # [!code highlight]
        ] # [!code highlight]
    }, # [!code highlight]
)
```

有关[如何配置触发条件](https://platform.claude.com/docs/en/build-with-claude/compaction#trigger-configuration)，请参阅 Anthropic 文档。

触发压缩事件后，`ChatAnthropic` 会返回表示提示词状态的[压缩块](https://platform.claude.com/docs/en/build-with-claude/compaction#working-with-compaction-blocks)。多轮应用应保留这些块，作为消息历史的一部分传回模型。

## 结构化输出 {#structured-output}

> [!INFO]
>
> 结构化输出要求安装 `langchain-anthropic>=1.1.0`。支持的模型见 [Claude 文档](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)。


Anthropic 支持原生[结构化输出](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)，保证响应符合指定模式。

可以在单次模型调用中使用该功能，也可以为 LangChain [智能体](/oss/langchain/agents)指定[响应格式](/oss/langchain/structured-output)。示例如下。


<details>
<summary>单次模型调用</summary>


使用 [`with_structured_output`](/oss/langchain/models#structured-output) 方法生成结构化模型响应。指定 `method="json_schema"` 启用 Anthropic 的原生结构化输出，否则默认采用函数调用。

```python
from langchain_anthropic import ChatAnthropic
from pydantic import BaseModel, Field

model = ChatAnthropic(model="claude-sonnet-4-6")

class Movie(BaseModel):
    """A movie with details."""
    title: str = Field(description="The title of the movie")
    year: int = Field(description="The year the movie was released")
    director: str = Field(description="The director of the movie")
    rating: float = Field(description="The movie's rating out of 10")

model_with_structure = model.with_structured_output(Movie, method="json_schema")  # [!code highlight]
response = model_with_structure.invoke("Provide details about the movie Inception")
response
```

```python
Movie(title='Inception', year=2010, director='Christopher Nolan', rating=8.8)
```


</details>



<details>
<summary>智能体响应格式</summary>


指定使用 [`ProviderStrategy`](/oss/langchain/structured-output) 的 `response_format`，让 Anthropic 在生成最终响应时使用结构化输出。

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
    model="anthropic:claude-sonnet-4-5",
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


## 内置工具 {#built-in-tools}

Anthropic 支持多种内置的客户端和服务端[工具](/oss/langchain/tools/)。

服务端工具（例如[网页搜索](#web-search)）会传给模型并由 Anthropic 执行。客户端工具（例如 [Bash 工具](#bash-tool)）则要求在应用程序中实现回调执行逻辑，并将结果返回给模型。

两种情况下，都可以在模型实例上使用 [`bind_tools`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools)，让对话模型可以调用工具。

请注意，客户端工具需要你实现执行逻辑。示例见下文的相关章节。

> [!INFO]
>
> **选择中间件还是工具**
>
> 对于客户端工具（例如 [Bash](#bash-tool)、[文本编辑器](#text-editor)和[记忆](#memory-tool)工具），可以选择使用[中间件](/oss/integrations/middleware/anthropic)。其中提供可用于生产的实现，内置执行能力、状态管理和安全策略。
>
> 若需要开箱即用的方案，请使用中间件。若需自定义执行逻辑或直接使用 [`bind_tools`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools)，请使用下文介绍的工具。


> [!NOTE]
>
> **测试版工具**
>
> 将测试版工具绑定到对话模型时，LangChain 会自动为你添加所需的测试版请求头。


### Bash 工具 {#bash-tool}

Claude 支持客户端 [Bash 工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/bash-tool)，用于在持续运行的 Bash 会话中执行 Shell 命令。该工具可用于系统操作、脚本执行和命令行自动化。

> [!NOTE]
>
> **重要：需要自行提供执行环境**
>
> LangChain 负责 API 集成，即发送和接收工具调用。**你需要负责**：
>
> - 设置沙箱计算环境，例如 Docker 或虚拟机。
> - 实现命令执行和输出捕获。
> - 在智能体循环中将结果返回给 Claude。
>
> 实现指南见 [Claude Bash 工具文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/bash-tool)。


> [!INFO]
>
> **要求：**
>
> - Claude 4 系列模型或 Claude Sonnet 3.7



<details>
<summary>Anthropic 类型</summary>

```python expandable
import subprocess

from anthropic.types.beta import BetaToolBash20250124Param  # [!code highlight]
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage, ToolMessage
from langchain.tools import tool

tool_spec = BetaToolBash20250124Param(  # [!code highlight]
    name="bash",  # [!code highlight]
    type="bash_20250124",  # [!code highlight]
)  # [!code highlight]


@tool(extras={"provider_tool_definition": tool_spec})  # [!code highlight]
def bash(*, command: str, restart: bool = False, **kw):
    """Execute a bash command."""
    if restart:
        return "Bash session restarted"
    try:
        result = subprocess.run(
            command,
            shell=True,
            capture_output=True,
            text=True,
            timeout=30,
        )
        return result.stdout + result.stderr
    except Exception as e:
        return f"Error: {e}"


model = ChatAnthropic(model="claude-sonnet-4-6")
model_with_bash = model.bind_tools([bash]) # [!code highlight]

# Initial request
messages = [HumanMessage("List all files in the current directory")]
response = model_with_bash.invoke(messages)
print(response.content_blocks)

# Tool execution loop
while response.tool_calls:
    # Execute each tool call
    tool_messages = []
    for tool_call in response.tool_calls:
        result = bash.invoke(tool_call)
        tool_messages.append(result)

    # Continue conversation with tool results
    messages = [*messages, response, *tool_messages]
    response = model_with_bash.invoke(messages)
    print(response.content_blocks)
```

</details>



<details>
<summary>create_agent</summary>

```python expandable
import subprocess

from anthropic.types.beta import BetaToolBash20250124Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

tool_spec = BetaToolBash20250124Param( # [!code highlight]
    name="bash", # [!code highlight]
    type="bash_20250124", # [!code highlight]
) # [!code highlight]


@tool(extras={"provider_tool_definition": tool_spec}) # [!code highlight]
def bash(*, command: str, restart: bool = False, **kw):
    """Execute a bash command."""
    if restart:
        return "Bash session restarted"
    result = subprocess.run(
        command,
        shell=True,
        capture_output=True,
        text=True,
    )
    return result.stdout + result.stderr


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[bash],  # [!code highlight]
)

result = agent.invoke({"messages": [{"role": "user", "content": "List files"}]})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

bash_tool = { # [!code highlight]
    "type": "bash_20250124", # [!code highlight]
    "name": "bash", # [!code highlight]
} # [!code highlight]

model_with_bash = model.bind_tools([bash_tool]) # [!code highlight]
response = model_with_bash.invoke(
    "List all Python files in the current directory"
)
# You must handle execution of the bash command in response.tool_calls via a tool execution loop
```

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 时，工具执行循环会自动处理。

`response.tool_calls` 会包含 Claude 想执行的 Bash 命令。你需要在自己的环境中运行该命令，并传回结果。

```python
[{'type': 'text',
'text': "I'll list the Python files in the current directory for you."},
{'type': 'tool_call',
'name': 'bash',
'args': {'command': 'ls -la *.py'},
'id': 'toolu_01ABC123...'}]
```

</details>



Bash 工具支持两个参数：
- `command`（必填）：要执行的 Bash 命令。
- `restart`（可选）：设为 `true` 可重启 Bash 会话。

> [!TIP]
>
> 如需开箱即用的实现，可以使用 [`ClaudeBashToolMiddleware`](/oss/integrations/middleware/anthropic#bash-tool)，内置持久会话、Docker 隔离、输出脱敏和启动或关闭命令。


### 代码执行 {#code-execution}

Claude 可以使用服务端[代码执行工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool)，在沙箱环境内执行代码。

> [!INFO]
>
> 安装 `langchain-anthropic>=1.0.3` 即可使用 Anthropic 的 `2025-08-25` 版代码执行工具。
>
> 安装 `langchain-anthropic>=0.3.14` 即可使用旧版 [`2025-05-22`](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#upgrade-to-latest-tool-version)。


> [!NOTE]
>
> 代码沙箱无法访问互联网，因此只能使用环境中预装的软件包。详情见 [Claude 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#networking-and-security)。



<details>
<summary>Anthropic 类型</summary>

```python
from anthropic.types.beta import BetaCodeExecutionTool20250825Param # [!code highlight]
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    # (Optional) Enable the param below to automatically
    # pass back in container IDs from previous response
    reuse_last_container=True,
)

code_tool = BetaCodeExecutionTool20250825Param( # [!code highlight]
    name="code_execution", # [!code highlight]
    type="code_execution_20250825", # [!code highlight]
) # [!code highlight]
model_with_tools = model.bind_tools([code_tool]) # [!code highlight]

response = model_with_tools.invoke(
    "Calculate the mean and standard deviation of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]"
)
```

</details>



<details>
<summary>create_agent</summary>

```python
from anthropic.types.beta import BetaCodeExecutionTool20250825Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic

code_tool = BetaCodeExecutionTool20250825Param( # [!code highlight]
    name="code_execution", # [!code highlight]
    type="code_execution_20250825", # [!code highlight]
) # [!code highlight]

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[code_tool],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Calculate mean and std of [1,2,3,4,5]"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-sonnet-4-6",
)

code_tool = {"type": "code_execution_20250825", "name": "code_execution"} # [!code highlight]
model_with_tools = model.bind_tools([code_tool])

response = model_with_tools.invoke(
    "Calculate the mean and standard deviation of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]"
)
```

</details>



<details>
<summary>与 Files API 搭配使用</summary>

通过 Files API，Claude 可以编写代码来访问文件，以分析数据或执行其他任务。见下例：

```python
import anthropic
from anthropic.types.beta import BetaCodeExecutionTool20250825Param # [!code highlight]
from langchain_anthropic import ChatAnthropic


client = anthropic.Anthropic()
file = client.beta.files.upload(
    file=open("/path/to/sample_data.csv", "rb")
)
file_id = file.id


# Run inference
model = ChatAnthropic(
    model="claude-sonnet-4-6",
)

code_tool = BetaCodeExecutionTool20250825Param( # [!code highlight]
    name="code_execution", # [!code highlight]
    type="code_execution_20250825", # [!code highlight]
) # [!code highlight]
model_with_tools = model.bind_tools([code_tool])

input_message = {
    "role": "user",
    "content": [
        {
            "type": "text",
            "text": "Please plot these data and tell me what you see.",
        },
        {
            "type": "container_upload",
            "file_id": file_id,
        },
    ]
}
response = model_with_tools.invoke([input_message])
```

请注意，Claude 在执行代码时可能会生成文件。可以使用 Files API 访问这些文件：

```python
# Take all file outputs for demonstration purposes
file_ids = []
for block in response.content:
    if block["type"] == "bash_code_execution_tool_result":
        file_ids.extend(
            content["file_id"]
            for content in block.get("content", {}).get("content", [])
            if "file_id" in content
        )

for i, file_id in enumerate(file_ids):
    file_content = client.beta.files.download(file_id)
    file_content.write_to_file(f"/path/to/file_{i}.png")
```

> [!NOTE]
>
> **可用的工具版本：**
>
> - `code_execution_20250522`（旧版）
> - `code_execution_20250825`（推荐）


</details>


### 计算机操作 {#computer-use}

Claude 支持客户端[计算机操作](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)能力，可通过截图、鼠标控制和键盘输入与桌面环境交互。

> [!NOTE]
>
> **重要：需要自行提供执行环境**
>
> LangChain 负责 API 集成，即发送和接收工具调用。**你需要负责**：
> - 设置沙箱计算环境，例如 Linux 虚拟机或 Docker 容器。
> - 提供虚拟显示器，例如 Xvfb。
> - 执行 Claude 的工具调用，例如截图、鼠标点击和键盘输入。
> - 在智能体循环中将结果返回给 Claude。
>
> Anthropic 提供了一个[参考实现](https://github.com/anthropics/anthropic-quickstarts/tree/main/computer-use-demo)，可用于快速入门。


> [!INFO]
>
> **要求：**
>
> - Claude Opus 4.5、Claude 4 或 Claude Sonnet 3.7



<details>
<summary>Anthropic 类型</summary>

```python expandable
import base64
from typing import Literal

from anthropic.types.beta import BetaToolComputerUse20250124Param # [!code highlight]
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage, ToolMessage
from langchain.tools import tool

DISPLAY_WIDTH = 1024
DISPLAY_HEIGHT = 768

tool_spec = BetaToolComputerUse20250124Param( # [!code highlight]
    name="computer", # [!code highlight]
    type="computer_20250124", # [!code highlight]
    display_width_px=DISPLAY_WIDTH, # [!code highlight]
    display_height_px=DISPLAY_HEIGHT, # [!code highlight]
    display_number=1, # [!code highlight]
) # [!code highlight]

@tool(extras={"provider_tool_definition": tool_spec}) # [!code highlight]
def computer(
    *,
    action: Literal[
        "key", "type", "mouse_move", "left_click", "left_click_drag",
        "right_click", "middle_click", "double_click", "screenshot",
        "cursor_position", "scroll"
    ],
    coordinate: list[int] | None = None,
    text: str | None = None,
    **kw
):
    """Control the computer display."""
    if action == "screenshot":
        # Take screenshot and return base64-encoded image
        # Implementation depends on your display setup (e.g., Xvfb, pyautogui)
        return {"type": "image", "data": "base64_screenshot_data..."}
    elif action == "left_click" and coordinate:
        # Execute click at coordinate
        return f"Clicked at {coordinate}"
    elif action == "type" and text:
        # Type text
        return f"Typed: {text}"
    # ... implement other actions
    return f"Executed {action}"

model = ChatAnthropic(model="claude-sonnet-4-6")
model_with_computer = model.bind_tools([computer]) # [!code highlight]

# Initial request
messages = [HumanMessage("Take a screenshot to see what's on the screen")]
response = model_with_computer.invoke(messages)
print(response.content_blocks)

# Tool execution loop
while response.tool_calls:
    tool_messages = []
    for tool_call in response.tool_calls:
        result = computer.invoke(tool_call)
        tool_messages.append(
            ToolMessage(content=str(result), tool_call_id=tool_call["id"])
        )

    messages = [*messages, response, *tool_messages]
    response = model_with_computer.invoke(messages)
    print(response.content_blocks)
```

</details>



<details>
<summary>create_agent</summary>

```python expandable
from typing import Literal

from anthropic.types.beta import BetaToolComputerUse20250124Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

tool_spec = BetaToolComputerUse20250124Param( # [!code highlight]
    name="computer", # [!code highlight]
    type="computer_20250124", # [!code highlight]
    display_width_px=1024, # [!code highlight]
    display_height_px=768, # [!code highlight]
) # [!code highlight]


@tool(extras={"provider_tool_definition": tool_spec}) # [!code highlight]
def computer(
    *,
    action: Literal[
        "key", "type", "mouse_move", "left_click", "left_click_drag",
        "right_click", "middle_click", "double_click", "screenshot",
        "cursor_position", "scroll"
    ],
    coordinate: list[int] | None = None,
    text: str | None = None,
    **kw
):
    """Control the computer display."""
    if action == "screenshot":
        return {"type": "image", "data": "base64_screenshot_data..."}
    elif action == "left_click" and coordinate:
        return f"Clicked at {coordinate}"
    elif action == "type" and text:
        return f"Typed: {text}"
    return f"Executed {action}"


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[computer],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Take a screenshot"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

computer_tool = {
    "type": "computer_20250124",
    "name": "computer",
    "display_width_px": 1024,
    "display_height_px": 768,
    "display_number": 1,
}

model_with_computer = model.bind_tools([computer_tool]) # [!code highlight]
response = model_with_computer.invoke(
    "Take a screenshot to see what's on the screen"
)
# You must handle execution of the computer actions in response.tool_calls via a tool execution loop
```

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 时，工具执行循环会自动处理。

`response.tool_calls` 会包含 Claude 想执行的计算机操作。你需要在自己的环境中执行该操作，并传回结果。

```python
[{'type': 'text',
'text': "I'll take a screenshot to see what's currently on the screen."},
{'type': 'tool_call',
'name': 'computer',
'args': {'action': 'screenshot'},
'id': 'toolu_01RNsqAE7dDZujELtacNeYv9'}]
```

</details>


> [!NOTE]
>
> **可用的工具版本：**
>
> - `computer_20250124`（适用于 Claude 4 和 Claude Sonnet 3.7）
> - `computer_20251124`（适用于 Claude Opus 4.5）


### 远程 MCP {#remote-mcp}

Claude 可以使用服务端 [MCP 连接器工具](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)，向远程 MCP 服务器发起由模型生成的调用。

> [!INFO]
>
> **安装 `langchain-anthropic>=0.3.14` 即可使用远程 MCP**



<details>
<summary>Anthropic 类型</summary>

```python
from anthropic.types.beta import BetaMCPToolsetParam # [!code highlight]
from langchain_anthropic import ChatAnthropic

mcp_servers = [
    {
        "type": "url",
        "url": "https://docs.langchain.com/mcp",
        "name": "LangChain Docs",
    }
]

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    mcp_servers=mcp_servers, # [!code highlight]
)

mcp_tool = BetaMCPToolsetParam( # [!code highlight]
    type="mcp_toolset", # [!code highlight]
    mcp_server_name="LangChain Docs", # [!code highlight]
) # [!code highlight]

response = model.invoke(
    "What are LangChain content blocks?",
    tools=[mcp_tool], # [!code highlight]
)
```

</details>



<details>
<summary>create_agent</summary>

```python
from anthropic.types.beta import BetaMCPToolsetParam # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic

mcp_servers = [
    {
        "type": "url",
        "url": "https://docs.langchain.com/mcp",
        "name": "LangChain Docs",
    }
]

mcp_tool = BetaMCPToolsetParam( # [!code highlight]
    type="mcp_toolset", # [!code highlight]
    mcp_server_name="LangChain Docs", # [!code highlight]
) # [!code highlight]

agent = create_agent(
    model=ChatAnthropic(
        model="claude-sonnet-4-6",
        mcp_servers=mcp_servers,  # [!code highlight]
    ),
    tools=[mcp_tool],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "What are LangChain content blocks?"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

mcp_servers = [
    {
        "type": "url",
        "url": "https://docs.langchain.com/mcp",
        "name": "LangChain Docs",
        # "tool_configuration": {  # optional configuration
        #     "enabled": True,
        #     "allowed_tools": ["ask_question"],
        # },
        # "authorization_token": "PLACEHOLDER",  # optional authorization if needed
    }
]

model = ChatAnthropic(
    model="claude-sonnet-4-6",
    mcp_servers=mcp_servers, # [!code highlight]
)

response = model.invoke(
    "What are LangChain content blocks?",
    tools=[{"type": "mcp_toolset", "mcp_server_name": "LangChain Docs"}], # [!code highlight]
)
response.content_blocks
```

</details>


### 文本编辑器 {#text-editor}

Claude 支持客户端文本编辑器工具，可用于查看和修改本地文本文件。有关详情，请参阅[文本编辑器工具文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool)。


<details>
<summary>Anthropic 类型</summary>

```python expandable
from typing import Literal

from anthropic.types.beta import BetaToolTextEditor20250728Param # [!code highlight]
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage, ToolMessage
from langchain.tools import tool

tool_spec = BetaToolTextEditor20250728Param( # [!code highlight]
    name="str_replace_based_edit_tool", # [!code highlight]
    type="text_editor_20250728", # [!code highlight]
) # [!code highlight]

# Simple in-memory file storage for demonstration
files: dict[str, str] = {
    "/workspace/primes.py": "def is_prime(n):\n    if n < 2\n        return False\n    return True"
}

@tool(extras={"provider_tool_definition": tool_spec}) # [!code highlight]
def str_replace_based_edit_tool(
    *,
    command: Literal["view", "create", "str_replace", "insert", "undo_edit"],
    path: str,
    file_text: str | None = None,
    old_str: str | None = None,
    new_str: str | None = None,
    insert_line: int | None = None,
    view_range: list[int] | None = None,
    **kw
):
    """View and edit text files."""
    if command == "view":
        if path not in files:
            return f"Error: File {path} not found"
        content = files[path]
        if view_range:
            lines = content.splitlines()
            start, end = view_range[0] - 1, view_range[1]
            return "\n".join(lines[start:end])
        return content
    elif command == "create":
        files[path] = file_text or ""
        return f"Created {path}"
    elif command == "str_replace" and old_str is not None:
        if path not in files:
            return f"Error: File {path} not found"
        files[path] = files[path].replace(old_str, new_str or "", 1)
        return f"Replaced in {path}"
    # ... implement other commands
    return f"Executed {command} on {path}"

model = ChatAnthropic(model="claude-sonnet-4-6")
model_with_tools = model.bind_tools([str_replace_based_edit_tool]) # [!code highlight]

# Initial request
messages = [HumanMessage("There's a syntax error in my primes.py file. Can you fix it?")]
response = model_with_tools.invoke(messages)
print(response.content_blocks)

# Tool execution loop
while response.tool_calls:
    tool_messages = []
    for tool_call in response.tool_calls:
        result = str_replace_based_edit_tool.invoke(tool_call)
        tool_messages.append(
            ToolMessage(content=result, tool_call_id=tool_call["id"])
        )

    messages = [*messages, response, *tool_messages]
    response = model_with_tools.invoke(messages)
    print(response.content_blocks)
```

</details>



<details>
<summary>create_agent</summary>

```python expandable
from typing import Literal

from anthropic.types.beta import BetaToolTextEditor20250728Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

# Simple in-memory file storage
files: dict[str, str] = {
    "/workspace/primes.py": "def is_prime(n):\n    if n < 2\n        return False\n    return True"
}

tool_spec = BetaToolTextEditor20250728Param( # [!code highlight]
    name="str_replace_based_edit_tool", # [!code highlight]
    type="text_editor_20250728", # [!code highlight]
) # [!code highlight]


@tool(extras={"provider_tool_definition": tool_spec}) # [!code highlight]
def str_replace_based_edit_tool(
    *,
    command: Literal["view", "create", "str_replace", "insert", "undo_edit"],
    path: str,
    file_text: str | None = None,
    old_str: str | None = None,
    new_str: str | None = None,
    **kw
):
    """View and edit text files."""
    if command == "view":
        return files.get(path, f"Error: File {path} not found")
    elif command == "create":
        files[path] = file_text or ""
        return f"Created {path}"
    elif command == "str_replace" and old_str is not None:
        if path not in files:
            return f"Error: File {path} not found"
        files[path] = files[path].replace(old_str, new_str or "", 1)
        return f"Replaced in {path}"
    return f"Executed {command} on {path}"


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[str_replace_based_edit_tool],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Fix the syntax error in /workspace/primes.py"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

editor_tool = {"type": "text_editor_20250728", "name": "str_replace_based_edit_tool"} # [!code highlight]

model_with_tools = model.bind_tools([editor_tool]) # [!code highlight]

response = model_with_tools.invoke(
    "There's a syntax error in my primes.py file. Can you help me fix it?"
)
# You must handle execution of the text editor commands in response.tool_calls via a tool execution loop
```

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 时，工具执行循环会自动处理。

```python
[{'name': 'str_replace_based_edit_tool',
'args': {'command': 'view', 'path': '/root'},
'id': 'toolu_011BG5RbqnfBYkD8qQonS9k9',
'type': 'tool_call'}]
```

</details>


> [!NOTE]
>
> **可用的工具版本：**
>
> - `text_editor_20250124`（旧版）
> - `text_editor_20250728`（推荐）


> [!TIP]
>
> 如需开箱即用的实现，可以使用 [`StateClaudeTextEditorMiddleware`](/oss/integrations/middleware/anthropic#text-editor) 或 [`FilesystemClaudeTextEditorMiddleware`](/oss/integrations/middleware/anthropic#text-editor)。它们提供 LangGraph 状态集成或文件系统持久化、路径验证等功能。


### 获取网页内容 {#web-fetching}

Claude 可以使用服务端[网页获取工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool)，读取指定网页和 PDF 文档的完整内容，并在回答中引用来源。


<details>
<summary>Anthropic 类型</summary>

```python
from anthropic.types.beta import BetaWebFetchTool20250910Param # [!code highlight]
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-haiku-4-5-20251001")

fetch_tool = BetaWebFetchTool20250910Param( # [!code highlight]
    name="web_fetch", # [!code highlight]
    type="web_fetch_20250910", # [!code highlight]
    max_uses=3, # [!code highlight]
) # [!code highlight]

model_with_tools = model.bind_tools([fetch_tool]) # [!code highlight]

response = model_with_tools.invoke(
    "Please analyze the content at https://docs.langchain.com/"
)
```

</details>



<details>
<summary>create_agent</summary>

```python
from anthropic.types.beta import BetaWebFetchTool20250910Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic

fetch_tool = BetaWebFetchTool20250910Param( # [!code highlight]
    name="web_fetch", # [!code highlight]
    type="web_fetch_20250910", # [!code highlight]
    max_uses=3, # [!code highlight]
) # [!code highlight]

agent = create_agent(
    model=ChatAnthropic(model="claude-haiku-4-5-20251001"),
    tools=[fetch_tool],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Analyze https://docs.langchain.com/"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-haiku-4-5-20251001")

fetch_tool = {"type": "web_fetch_20250910", "name": "web_fetch", "max_uses": 3} # [!code highlight]

model_with_tools = model.bind_tools([fetch_tool]) # [!code highlight]

response = model_with_tools.invoke(
    "Please analyze the content at https://docs.langchain.com/"
)
```

</details>


### 网页搜索 {#web-search}

Claude 可以使用服务端[网页搜索工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)执行搜索，并在回答中引用来源。

> [!INFO]
>
> **安装 `langchain-anthropic>=0.3.13` 即可使用网页搜索工具**



<details>
<summary>Anthropic 类型</summary>

```python
from anthropic.types import WebSearchTool20260209Param # [!code highlight]
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

search_tool = WebSearchTool20260209Param( # [!code highlight]
    name="web_search", # [!code highlight]
    type="web_search_20260209", # [!code highlight]
    max_uses=3, # [!code highlight]
) # [!code highlight]

model_with_tools = model.bind_tools([search_tool]) # [!code highlight]

response = model_with_tools.invoke("How do I update a web app to TypeScript 5.5?")
```

</details>



<details>
<summary>create_agent</summary>

```python
from anthropic.types import WebSearchTool20260209Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic

search_tool = WebSearchTool20260209Param( # [!code highlight]
    name="web_search", # [!code highlight]
    type="web_search_20260209", # [!code highlight]
    max_uses=3, # [!code highlight]
) # [!code highlight]

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[search_tool],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "How do I update a web app to TypeScript 5.5?"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")

search_tool = {"type": "web_search_20260209", "name": "web_search", "max_uses": 3} # [!code highlight]

model_with_tools = model.bind_tools([search_tool]) # [!code highlight]

response = model_with_tools.invoke("How do I update a web app to TypeScript 5.5?")
```

</details>


### 记忆工具 {#memory-tool}

Claude 支持在客户端使用记忆工具，跨对话线程存储和检索上下文。详情见[记忆工具文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool)。

> [!INFO]
>
> **安装 `langchain-anthropic>=0.3.21` 即可使用 Anthropic 的内置记忆工具**



<details>
<summary>Anthropic 类型</summary>

```python expandable
from typing import Literal

from anthropic.types.beta import BetaMemoryTool20250818Param  # [!code highlight]
from langchain_anthropic import ChatAnthropic
from langchain.messages import HumanMessage, ToolMessage
from langchain.tools import tool

tool_spec = BetaMemoryTool20250818Param(  # [!code highlight]
    name="memory",  # [!code highlight]
    type="memory_20250818",  # [!code highlight]
)  # [!code highlight]

# Simple in-memory storage for demonstration purposes
memory_store: dict[str, str] = {
    "/memories/interests": "User enjoys Python programming and hiking"
}


@tool(extras={"provider_tool_definition": tool_spec})  # [!code highlight]
def memory(
    *,
    command: Literal["view", "create", "str_replace", "insert", "delete", "rename"],
    path: str,
    content: str | None = None,
    old_str: str | None = None,
    new_str: str | None = None,
    insert_line: int | None = None,
    new_path: str | None = None,
    **kw,
):
    """Manage persistent memory across conversations."""
    if command == "view":
        if path == "/memories":
            # List all memories
            return "\n".join(memory_store.keys()) or "No memories stored"
        return memory_store.get(path, f"No memory at {path}")
    elif command == "create":
        memory_store[path] = content or ""
        return f"Created memory at {path}"
    elif command == "str_replace" and old_str is not None:
        if path in memory_store:
            memory_store[path] = memory_store[path].replace(old_str, new_str or "", 1)
        return f"Updated {path}"
    elif command == "delete":
        memory_store.pop(path, None)
        return f"Deleted {path}"
    # ... implement other commands
    return f"Executed {command} on {path}"


model = ChatAnthropic(model="claude-sonnet-4-6")
model_with_tools = model.bind_tools([memory]) # [!code highlight]

# Initial request
messages = [HumanMessage("What are my interests?")]
response = model_with_tools.invoke(messages)
print(response.content_blocks)

# Tool execution loop
while response.tool_calls:
    tool_messages = []
    for tool_call in response.tool_calls:
        result = memory.invoke(tool_call)
        tool_messages.append(ToolMessage(content=result, tool_call_id=tool_call["id"]))

    messages = [*messages, response, *tool_messages]
    response = model_with_tools.invoke(messages)
    print(response.content_blocks)
```

```python
[{'type': 'text',
'text': "I'll check my memory to see what information I have about your interests."},
{'type': 'tool_call',
'name': 'memory',
'args': {'command': 'view', 'path': '/memories'},
'id': 'toolu_01XeP9sxx44rcZHFNqXSaKqh'}]
```

</details>



<details>
<summary>create_agent</summary>

```python expandable
from typing import Literal

from anthropic.types.beta import BetaMemoryTool20250818Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

# Simple in-memory storage
memory_store: dict[str, str] = {
    "/memories/interests": "User enjoys Python programming and hiking"
}

tool_spec = BetaMemoryTool20250818Param( # [!code highlight]
    name="memory", # [!code highlight]
    type="memory_20250818", # [!code highlight]
) # [!code highlight]


@tool(extras={"provider_tool_definition": tool_spec}) # [!code highlight]
def memory(
    *,
    command: Literal["view", "create", "str_replace", "insert", "delete", "rename"],
    path: str,
    content: str | None = None,
    old_str: str | None = None,
    new_str: str | None = None,
    **kw
):
    """Manage persistent memory across conversations."""
    if command == "view":
        if path == "/memories":
            return "\n".join(memory_store.keys()) or "No memories stored"
        return memory_store.get(path, f"No memory at {path}")
    elif command == "create":
        memory_store[path] = content or ""
        return f"Created memory at {path}"
    elif command == "str_replace" and old_str is not None:
        if path in memory_store:
            memory_store[path] = memory_store[path].replace(old_str, new_str or "", 1)
        return f"Updated {path}"
    elif command == "delete":
        memory_store.pop(path, None)
        return f"Deleted {path}"
    return f"Executed {command} on {path}"


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[memory],  # [!code highlight]
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "What are my interests?"}]
})

for message in result["messages"]:
    message.pretty_print()
```

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 时，工具执行循环会自动处理。

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-sonnet-4-6",
)
model_with_tools = model.bind_tools([{"type": "memory_20250818", "name": "memory"}]) # [!code highlight]

response = model_with_tools.invoke("What are my interests?")
response.content_blocks
# You must handle execution of the memory commands in response.tool_calls via a tool execution loop
```

```python
[{'type': 'text',
'text': "I'll check my memory to see what information I have about your interests."},
{'type': 'tool_call',
'name': 'memory',
'args': {'command': 'view', 'path': '/memories'},
'id': 'toolu_01XeP9sxx44rcZHFNqXSaKqh'}]
```

</details>


> [!TIP]
>
> 如需开箱即用的实现，可以使用 [`StateClaudeMemoryMiddleware`](/oss/integrations/middleware/anthropic#memory) 或 [`FilesystemClaudeMemoryMiddleware`](/oss/integrations/middleware/anthropic#memory)。它们提供 LangGraph 状态集成或文件系统持久化、自动注入系统提示词等功能。


### 工具搜索 {#tool-search}

Claude 支持服务端[工具搜索](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)，可以动态发现和加载工具。Claude 无需一开始就把所有工具定义放入上下文窗口，而是搜索你的工具目录，只加载所需的工具。

适用于以下情况：

- 系统中有 10 个或更多工具。
- 工具定义消耗了大量令牌。
- 工具数量多，导致选择工具时准确度下降。

工具搜索有两种方式：

- **正则表达式**（`tool_search_tool_regex_20251119`）：Claude 构造正则表达式来搜索工具。
- **BM25**（`tool_search_tool_bm25_20251119`）：Claude 使用自然语言查询来搜索工具。

通过 `extras` 参数，为 LangChain 工具设置 `defer_loading`：


<details>
<summary>Anthropic 类型</summary>

```python expandable
from anthropic.types.beta import BetaToolSearchToolRegex20251119Param # [!code highlight]
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

@tool(extras={"defer_loading": True}) # [!code highlight]
def get_weather(location: str, unit: str = "fahrenheit") -> str:
    """Get the current weather for a location.

    Args:
        location: City name
        unit: Temperature unit (celsius or fahrenheit)
    """
    return f"Weather in {location}: Sunny"

@tool(extras={"defer_loading": True}) # [!code highlight]
def search_files(query: str) -> str:
    """Search through files in the workspace.

    Args:
        query: Search query
    """
    return f"Found files matching '{query}'"

model = ChatAnthropic(model="claude-sonnet-4-6")

tool_search = BetaToolSearchToolRegex20251119Param( # [!code highlight]
    name="tool_search_tool_regex", # [!code highlight]
    type="tool_search_tool_regex_20251119", # [!code highlight]
) # [!code highlight]

model_with_tools = model.bind_tools([
    tool_search, # [!code highlight]
    get_weather,
    search_files,
])
response = model_with_tools.invoke("What's the weather in San Francisco?")
```

</details>



<details>
<summary>create_agent</summary>

```python expandable
from anthropic.types.beta import BetaToolSearchToolRegex20251119Param # [!code highlight]
from langchain.agents import create_agent
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

tool_search = BetaToolSearchToolRegex20251119Param( # [!code highlight]
    name="tool_search_tool_regex", # [!code highlight]
    type="tool_search_tool_regex_20251119", # [!code highlight]
) # [!code highlight]


@tool(extras={"defer_loading": True}) # [!code highlight]
def get_weather(location: str, unit: str = "fahrenheit") -> str:
    """Get the current weather for a location.

    Args:
        location: City name
        unit: Temperature unit (celsius or fahrenheit)
    """
    return f"Weather in {location}: Sunny"


@tool(extras={"defer_loading": True}) # [!code highlight]
def search_files(query: str) -> str:
    """Search through files in the workspace.

    Args:
        query: Search query
    """
    return f"Found files matching '{query}'"


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[
        tool_search,  # [!code highlight]
        get_weather,
        search_files,
    ],
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]
})

for message in result["messages"]:
    message.pretty_print()
```

</details>



<details>
<summary>字典</summary>

```python
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

@tool(extras={"defer_loading": True})  # [!code highlight]
def get_weather(location: str, unit: str = "fahrenheit") -> str:
    """Get the current weather for a location.

    Args:
        location: City name
        unit: Temperature unit (celsius or fahrenheit)
    """
    return f"Weather in {location}: Sunny"

@tool(extras={"defer_loading": True})  # [!code highlight]
def search_files(query: str) -> str:
    """Search through files in the workspace.

    Args:
        query: Search query
    """
    return f"Found files matching '{query}'"

model = ChatAnthropic(model="claude-sonnet-4-6")

model_with_tools = model.bind_tools([
    {"type": "tool_search_tool_regex_20251119", "name": "tool_search_tool_regex"}, # [!code highlight]
    get_weather,
    search_files,
])
response = model_with_tools.invoke("What's the weather in San Francisco?")
```

</details>


```mermaid
sequenceDiagram
    participant User
    participant Model
    participant ToolSearch as Tool Search
    participant Tool as get_weather

    User->>Model: "What's the weather in San Francisco?"
    Model->>ToolSearch: tool_search_tool_regex(pattern="weather")
    ToolSearch-->>Model: tool_references: [get_weather]
    Model->>Tool: get_weather(location="San Francisco")
    Tool-->>Model: Weather result
    Model->>User: Response with weather info
```

**要点：**

- 设置了 `defer_loading: True` 的工具仅在 Claude 搜索到它们时才加载。
- 为获得最佳性能，请让最常用的 3 到 5 个工具直接加载，不启用延迟加载。
- 两种方式都会搜索工具名称、说明、参数名称和参数说明。

更多工具搜索信息，包括如何搭配 MCP 服务器及客户端实现使用，见 [Claude 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)。

若要自行提供一个延迟加载的工具而不通过搜索，可[在对话中途更改工具](#change-tools-mid-conversation)。


## 响应元数据 {#response-metadata}

```python
ai_msg = model.invoke(messages)
ai_msg.response_metadata
```

```python
{
    "id": "msg_013xU6FHEGEq76aP4RgFerVT",
    "model": "claude-sonnet-4-6",
    "stop_reason": "end_turn",
    "stop_sequence": None,
    "usage": {"input_tokens": 25, "output_tokens": 11},
}
```

## 令牌用量元数据 {#token-usage-metadata}

```python
ai_msg = model.invoke(messages)
ai_msg.usage_metadata
```

```python
{"input_tokens": 25, "output_tokens": 11, "total_tokens": 36}
```

流式输出中默认会包含带有令牌用量的
消息片段：

```python
stream = model.stream_events(messages, version="v3")
full_message = stream.output
full_message.usage_metadata
```

```python
{"input_tokens": 25, "output_tokens": 11, "total_tokens": 36}
```

在调用流式方法时或初始化 `ChatAnthropic` 时设置 `stream_usage=False`，即可禁用这些数据。

---

## API 参考 {#api-reference}

有关全部功能和配置选项，请参阅 [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic) 的 API 参考。
