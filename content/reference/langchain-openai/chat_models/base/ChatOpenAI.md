---
source: https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI
title: ChatOpenAI
kind: class
descriptionZh: OpenAI 聊天模型接口及其初始化、调用、流式输出和缓存配置。
status: translated
qualifiedName: langchain_openai.chat_models.base.ChatOpenAI
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L2928
licenseSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE
---

OpenAI 聊天模型 API 的接口。


### API 适用范围


`ChatOpenAI` 只针对 [OpenAI 官方 API 规范](https://github.com/openai/openai-openapi)。第三方提供商新增的非标准响应字段（例如 `reasoning_content` 和 `reasoning_details`）不会被提取或保留。如果将 `base_url` 指向 OpenRouter、vLLM 或 DeepSeek 等提供商，请使用相应的 LangChain 专用软件包，例如 `ChatDeepSeek` 或 `ChatOpenRouter`。


### 安装与配置


安装 `langchain-openai`，并设置环境变量 `OPENAI_API_KEY`。


```bash
pip install -U langchain-openai

# or using uv
uv add langchain-openai
```


```bash
export OPENAI_API_KEY="your-api-key"
```


### 主要初始化参数：生成


| 参数 | 类型 | 说明 |
| ------------------- | ------------- | ----------------------------------------------------------------------------------------------------------- |
| `model` | `str` | 要使用的 OpenAI 模型名称。 |
| `temperature` | `float` | 采样温度。 |
| `max_tokens` | `int \| None` | 最多生成的 token 数。 |
| `logprobs` | `bool \| None` | 是否返回对数概率。 |
| `stream_options` | `dict` | 配置流式输出，例如是否返回 token 用量（`{"include_usage": True}`）。 |
| `use_responses_api` | `bool \| None` | 是否使用 Responses API。 |

支持的全部初始化参数及说明见下文。


### 主要初始化参数：客户端


| 参数 | 类型 | 说明 |
| -------------- | ------------------------------------------ | ----------------------------------------------------------------------------------- |
| `timeout` | `float \| Tuple[float, float] \| Any \| None` | 请求超时设置。 |
| `max_retries` | `int \| None` | 最大重试次数。 |
| `api_key` | `str \| None` | OpenAI API 密钥。未传入时，从环境变量 `OPENAI_API_KEY` 读取。 |
| `base_url` | `str \| None` | API 请求的基础 URL。仅在使用代理或服务模拟器时指定。默认先读取环境变量 `OPENAI_API_BASE`，再由底层 SDK 客户端读取 `OPENAI_BASE_URL`。 |
| `organization` | `str \| None` | OpenAI 组织 ID。未传入时，从环境变量 `OPENAI_ORG_ID` 读取。 |

支持的全部初始化参数及说明见下文。


### 创建实例


通过所需参数创建模型实例。例如：


```python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    model="...",
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # api_key="...",
    # base_url="...",
    # organization="...",
    # other params...
)
```

所有可用参数见下文。


#### 原样转发参数

每次调用模型时，未明确支持的参数都会原样传给 [`openai.OpenAI.chat.completions.create(...)`](https://platform.openai.com/docs/api-reference/chat/create)。例如：


```python
from langchain_openai import ChatOpenAI
import openai

ChatOpenAI(..., frequency_penalty=0.2).invoke(...)

# Results in underlying API call of:

openai.OpenAI(..).chat.completions.create(..., frequency_penalty=0.2)

# Which is also equivalent to:

ChatOpenAI(...).invoke(..., frequency_penalty=0.2)
```


### 调用模型


使用模型生成响应：


```python
messages = [
    (
        "system",
        "You are a helpful translator. Translate the user sentence to French.",
    ),
    ("human", "I love programming."),
]
model.invoke(messages)
```

返回一条 `AIMessage`：


```python
AIMessage(
    content="J'adore la programmation.",
    response_metadata={
        "token_usage": {
            "completion_tokens": 5,
            "prompt_tokens": 31,
            "total_tokens": 36,
        },
        "model_name": "gpt-4.1-mini",
        "system_fingerprint": "fp_43dfabdef1",
        "finish_reason": "stop",
        "logprobs": None,
    },
    id="run-012cffe2-5d3d-424d-83b5-51c6d4a593d1-0",
    usage_metadata={"input_tokens": 31, "output_tokens": 5, "total_tokens": 36},
)
```


### 流式输出


以流式方式获取模型响应：


```python
for chunk in model.stream(messages):
    print(chunk.text, end="")
```

返回一系列各自包含部分内容的 `AIMessageChunk`：


```python
AIMessageChunk(content="", id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0")
AIMessageChunk(content="J", id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0")
AIMessageChunk(content="'adore", id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0")
AIMessageChunk(content=" la", id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0")
AIMessageChunk(
    content=" programmation", id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0"
)
AIMessageChunk(content=".", id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0")
AIMessageChunk(
    content="",
    response_metadata={"finish_reason": "stop"},
    id="run-9e1517e3-12bf-48f2-bb1b-2e824f7cd7b0",
)
```

拼接这些片段即可得到完整消息：


```python
stream = model.stream(messages)
full = next(stream)
for chunk in stream:
    full += chunk
```


```python
full = AIMessageChunk(
    content="J'adore la programmation.",
    response_metadata={"finish_reason": "stop"},
    id="run-bf917526-7f58-4683-84f7-36a6b671d140",
)
```


### 异步调用


`invoke`、`stream` 和 `batch` 也有对应的异步方法：


```python
# Invoke
await model.ainvoke(messages)

# Stream
async for chunk in (await model.astream(messages))

# Batch
await model.abatch([messages])
```

返回一条 `AIMessage`：


```python
AIMessage(
    content="J'adore la programmation.",
    response_metadata={
        "token_usage": {
            "completion_tokens": 5,
            "prompt_tokens": 31,
            "total_tokens": 36,
        },
        "model_name": "gpt-4.1-mini",
        "system_fingerprint": "fp_43dfabdef1",
        "finish_reason": "stop",
        "logprobs": None,
    },
    id="run-012cffe2-5d3d-424d-83b5-51c6d4a593d1-0",
    usage_metadata={
        "input_tokens": 31,
        "output_tokens": 5,
        "total_tokens": 36,
    },
)
```

批量调用返回 `list[AIMessage]`。


### 工具调用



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

model_with_tools = model.bind_tools(
    [GetWeather, GetPopulation]
    # strict = True  # Enforce tool args schema is respected
)
ai_msg = model_with_tools.invoke(
    "Which city is hotter today and which is bigger: LA or NY?"
)
ai_msg.tool_calls
```


```python
[
    {
        "name": "GetWeather",
        "args": {"location": "Los Angeles, CA"},
        "id": "call_6XswGD5Pqk8Tt5atYr7tfenU",
    },
    {
        "name": "GetWeather",
        "args": {"location": "New York, NY"},
        "id": "call_ZVL15vA8Y7kXqOy3dtmQgeCi",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "Los Angeles, CA"},
        "id": "call_49CFW8zqC9W7mh7hbMLSIrXw",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "New York, NY"},
        "id": "call_6ghfKxV264jEfe1mRIkS3PE7",
    },
]
```


#### 并行工具调用

[`openai >= 1.32`](https://pypi.org/project/openai/) 支持 `parallel_tool_calls` 参数，默认值为 `True`。将其设为 `False` 即可禁用并行工具调用：


```python
ai_msg = model_with_tools.invoke(
    "What is the weather in LA and NY?", parallel_tool_calls=False
)
ai_msg.tool_calls
```


```python
[
    {
        "name": "GetWeather",
        "args": {"location": "Los Angeles, CA"},
        "id": "call_4OoY0ZR99iEvC7fevsH8Uhtz",
    }
]
```

与其他运行时参数一样，可以通过 `model.bind(parallel_tool_calls=False)` 将其绑定到模型，也可以在创建实例时通过 `model_kwargs` 设置。

详见 `bind_tools`。


### 在对话进行中添加工具



```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="gpt-6-astra", use_responses_api=True)
model.invoke(
    [
        HumanMessage("What time is it?"),
        SystemMessage(
            [
                {
                    "type": "additional_tools",
                    "role": "developer",
                    "tools": [
                        {
                            "type": "function",
                            "name": "get_time",
                            "description": "Get the current time.",
                            "parameters": {
                                "type": "object",
                                "properties": {},
                            },
                        }
                    ],
                }
            ]
        ),
    ]
)
```


### 内置的服务器端工具


可以使用 OpenAI Responses API 支持的[内置工具](https://platform.openai.com/docs/guides/tools?api-mode=responses)。有关详情，请参阅 [LangChain 文档](https://docs.langchain.com/oss/python/integrations/chat/openai#responses-api)。


```python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="...", output_version="responses/v1")

tool = {"type": "web_search"}
model_with_tools = model.bind_tools([tool])

response = model_with_tools.invoke("What was a positive news story from today?")
response.content
```


```python
[
    {
        "type": "text",
        "text": "Today, a heartwarming story emerged from ...",
        "annotations": [
            {
                "end_index": 778,
                "start_index": 682,
                "title": "Title of story",
                "type": "url_citation",
                "url": "<url of story>",
            }
        ],
    }
]
```


#### `langchain-openai` 0.3.9 中新增



#### `langchain-openai` 0.3.26 中新增：更新的 `AIMessage` 格式

使用 Responses API 时，[从 `langchain-openai` 0.3.26 起](https://pypi.org/project/langchain-openai/#history)可选择新版 `AIMessage` 格式。设置 `ChatOpenAI(..., output_version="responses/v1")` 后，推理摘要、内置工具调用和其他响应项会放入消息的 `content` 字段，而不是 `additional_kwargs`。新应用建议使用该格式。


### 管理对话状态


OpenAI 的 Responses API 支持管理[对话状态](https://platform.openai.com/docs/guides/conversation-state?api-mode=responses)。传入先前消息的响应 ID，即可继续该对话。


```python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    model="...",
    use_responses_api=True,
    output_version="responses/v1",
)
response = model.invoke("Hi, I'm Bob.")
response.text
```


```txt
"Hi Bob! How can I assist you today?"
```


```python
second_response = model.invoke(
    "What is my name?",
    previous_response_id=response.response_metadata["id"],
)
second_response.text
```


```txt
"Your name is Bob. How can I help you today, Bob?"
```


#### `langchain-openai` 0.3.9 中新增



#### `langchain-openai` 0.3.26 中新增


也可以在创建 `ChatOpenAI` 实例时指定 `use_previous_response_id`。这样，请求正文会略去截至最近一次响应的输入消息，并把 `previous_response_id` 设为该响应的 ID。


```python
model = ChatOpenAI(model="...", use_previous_response_id=True)
```


#### 兼容 OpenAI 的端点


一些兼容 OpenAI 的提供商或代理可能不支持转发请求历史中的推理块。如果同时使用推理模型和 Responses API 时遇到请求格式错误，优先使用 `use_previous_response_id=True`，由服务器保留对话状态。


### 推理输出


OpenAI 的 Responses API 支持[推理模型](https://platform.openai.com/docs/guides/reasoning?api-mode=responses)，这些模型会提供内部推理过程的摘要。


```python
from langchain_openai import ChatOpenAI

reasoning = {
    "effort": "medium",  # 'low', 'medium', or 'high'
    "summary": "auto",  # 'detailed', 'auto', or None
}

model = ChatOpenAI(
    model="...", reasoning=reasoning, output_version="responses/v1"
)
response = model.invoke("What is 3^3?")

# Response text
print(f"Output: {response.text}")

# Reasoning summaries
for block in response.content:
    if block["type"] == "reasoning":
        for summary in block["summary"]:
            print(summary["text"])
```


```txt
Output: 3³ = 27
Reasoning: The user wants to know...
```


#### `langchain-openai` 0.3.26 中新增：更新的 `AIMessage` 格式

使用 Responses API 时，[从 `langchain-openai` 0.3.26 起](https://pypi.org/project/langchain-openai/#history)可选择新版 `AIMessage` 格式。设置 `ChatOpenAI(..., output_version="responses/v1")` 后，推理摘要、内置工具调用和其他响应项会放入消息的 `content` 字段，而不是 `additional_kwargs`。新应用建议使用该格式。


#### 排查非 OpenAI 后端的问题

使用 `base_url` 指向非 OpenAI 端点时，请求对推理历史的处理方式可能不同。如果智能体在工具调用之后无法继续执行，可以使用 `ChatOpenAI(..., use_responses_api=True, use_previous_response_id=True)`。


### 结构化输出



```python
from pydantic import BaseModel, Field

class Joke(BaseModel):
    '''Joke to tell user.'''

    setup: str = Field(description="The setup of the joke")
    punchline: str = Field(description="The punchline to the joke")
    rating: int | None = Field(
        description="How funny the joke is, from 1 to 10"
    )

structured_model = model.with_structured_output(Joke)
structured_model.invoke("Tell me a joke about cats")
```


```python
Joke(
    setup="Why was the cat sitting on the computer?",
    punchline="To keep an eye on the mouse!",
    rating=None,
)
```

详见 `with_structured_output`。


### JSON 模式



```python
json_model = model.bind(response_format={"type": "json_object"})
ai_msg = json_model.invoke(
    "Return a JSON object with key 'random_ints' and a value of 10 random ints in [0-99]"
)
ai_msg.content
```


```txt
'\\n{\\n  "random_ints": [23, 87, 45, 12, 78, 34, 56, 90, 11, 67]\\n}'
```


### 图片输入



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
"The weather in the image appears to be clear and pleasant. The sky is mostly blue with scattered, light clouds, suggesting a sunny day with minimal cloud cover. There is no indication of rain or strong winds, and the overall scene looks bright and calm. The lush green grass and clear visibility further indicate good weather conditions."
```


### Token 用量



```python
ai_msg = model.invoke(messages)
ai_msg.usage_metadata

```

```txt
{"input_tokens": 28, "output_tokens": 5, "total_tokens": 33}
```

在流式输出时，设置关键字参数 `stream_usage`：


```python
stream = model.stream(messages, stream_usage=True)
full = next(stream)
for chunk in stream:
    full += chunk
full.usage_metadata
```


```txt
{"input_tokens": 28, "output_tokens": 5, "total_tokens": 33}
```


### 对数概率



```python
logprobs_model = model.bind(logprobs=True)
ai_msg = logprobs_model.invoke(messages)
ai_msg.response_metadata["logprobs"]
```


```txt
{
    "content": [
        {
            "token": "J",
            "bytes": [74],
            "logprob": -4.9617593e-06,
            "top_logprobs": [],
        },
        {
            "token": "'adore",
            "bytes": [39, 97, 100, 111, 114, 101],
            "logprob": -0.25202933,
            "top_logprobs": [],
        },
        {
            "token": " la",
            "bytes": [32, 108, 97],
            "logprob": -0.20141791,
            "top_logprobs": [],
        },
        {
            "token": " programmation",
            "bytes": [
                32,
                112,
                114,
                111,
                103,
                114,
                97,
                109,
                109,
                97,
                116,
                105,
                111,
                110,
            ],
            "logprob": -1.9361265e-07,
            "top_logprobs": [],
        },
        {
            "token": ".",
            "bytes": [46],
            "logprob": -1.2233183e-05,
            "top_logprobs": [],
        },
    ]
}
```


### 响应元数据



```python
ai_msg = model.invoke(messages)
ai_msg.response_metadata
```


```txt
{
    "token_usage": {
        "completion_tokens": 5,
        "prompt_tokens": 28,
        "total_tokens": 33,
    },
    "model_name": "gpt-4.1-mini",
    "system_fingerprint": "fp_319be4768e",
    "finish_reason": "stop",
    "logprobs": None,
}
```


### Flex 处理


OpenAI 提供多种[服务层级](https://platform.openai.com/docs/guides/flex-processing?api-mode=responses)。`"flex"` 层级的请求成本更低，但响应可能更慢，资源也不保证始终可用。适合模型测试、数据增强或可异步运行等非关键任务。

使用时，将模型的初始化参数设为 `service_tier="flex"`：


```python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="...", service_tier="flex")
```

这项功能仍处于测试阶段，只有部分模型支持。有关详情，请参阅 OpenAI 的 [Flex 处理文档](https://platform.openai.com/docs/guides/flex-processing?api-mode=responses)。


### 兼容 OpenAI 的 API


`ChatOpenAI` 可连接兼容 OpenAI 的 API，例如 [LM Studio](https://lmstudio.ai/)、[vLLM](https://github.com/vllm-project/vllm) 和 [Ollama](https://ollama.com/)。

要传入这些提供商的专用参数，请使用 `extra_body`。


#### LM Studio：使用 TTL 自动卸载模型



```python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    base_url="http://localhost:1234/v1",
    api_key="lm-studio",  # Can be any string
    model="mlx-community/QwQ-32B-4bit",
    temperature=0,
    extra_body={
        "ttl": 300
    },  # Auto-evict model after 5 minutes of inactivity
)
```


#### vLLM：传入自定义参数



```python
model = ChatOpenAI(
    base_url="http://localhost:8000/v1",
    api_key="EMPTY",
    model="meta-llama/Llama-2-7b-chat-hf",
    extra_body={"use_beam_search": True, "best_of": 4},
)
```


#### 模型名称可能让请求改走 Responses API


系统会根据模型名称等信息，在 Chat Completions API（`/v1/chat/completions`）和 Responses API（`/v1/responses`）之间选择，`base_url` 不参与这项判断。

为避免歧义，通常应显式设置 `use_responses_api`，尤其是使用兼容 OpenAI 的提供商时：


```python
model = ChatOpenAI(
    base_url="http://localhost:8000/v1",
    api_key="EMPTY",
    model="codex-7b-instruct",
    use_responses_api=False,
)
```


### `model_kwargs` 与 `extra_body` 的区别


根据 API 参数的类型选择对应的传参方式：

**以下参数使用 `model_kwargs`：**

- 未在类中显式定义的标准 OpenAI API 参数。
- 应展开到请求正文顶层的参数。
- 例如 `max_completion_tokens`、`stream_options`、`modalities` 和 `audio`。


```python
# Standard OpenAI parameters
model = ChatOpenAI(
    model="...",
    model_kwargs={
        "stream_options": {"include_usage": True},
        "max_completion_tokens": 300,
        "modalities": ["text", "audio"],
        "audio": {"voice": "alloy", "format": "wav"},
    },
)
```

**以下参数使用 `extra_body`：**

- 兼容 OpenAI 的提供商（如 vLLM、LM Studio、OpenRouter）专用的自定义参数。
- 必须放在请求 `extra_body` 键下的参数。
- 任何非标准的 OpenAI API 参数。


```python
# Custom provider parameters
model = ChatOpenAI(
    base_url="http://localhost:8000/v1",
    model="custom-model",
    extra_body={
        "use_beam_search": True,  # vLLM parameter
        "best_of": 4,  # vLLM parameter
        "ttl": 300,  # LM Studio parameter
    },
)
```

**主要区别：**

- `model_kwargs`：参数**合并到请求正文顶层**。
- `extra_body`：参数**嵌套在请求的 `extra_body` 键下**。


#### 警告

自定义参数请始终使用 `extra_body`。通过 `model_kwargs` 传入非 OpenAI 参数会导致 API 错误。


### 优化提示词缓存


OpenAI 会自动缓存符合条件的提示词。请求量大且提示词重复的应用，可以在每次调用时传入 `prompt_cache_key`，提高缓存命中率并降低成本：


```python
model = ChatOpenAI(model="...")

response = model.invoke(
    messages,
    prompt_cache_key="example-key-a",  # Routes to same machine for cache hits
)

customer_response = model.invoke(messages, prompt_cache_key="example-key-b")
support_response = model.invoke(messages, prompt_cache_key="example-key-c")

# Dynamic cache keys based on context
cache_key = f"example-key-{dynamic_suffix}"
response = model.invoke(messages, prompt_cache_key=cache_key)
```

默认的 `"implicit"` 模式同时使用 OpenAI 的自动断点和显式断点。`"explicit"` 模式只使用你提供的断点。

对于支持显式缓存断点的模型，可传入请求级缓存选项，并用 `prompt_cache_breakpoint` 标记支持的内容块：


```python
model = ChatOpenAI(model="gpt-5.6-sol")
response = model.invoke(
    [
        {
            "role": "system",
            "content": [
                {
                    "type": "text",
                    "text": "Stable instructions and examples...",
                    "prompt_cache_breakpoint": {"mode": "explicit"},
                }
            ],
        },
        {"role": "user", "content": "Current request"},
    ],
    prompt_cache_key="tenant:acme:support-v1",
    prompt_cache_options={"mode": "explicit", "ttl": "30m"},
)
```

可以像上例那样在每次调用时设置 `prompt_cache_options`，也可以在模型上统一设置：


```python
model = ChatOpenAI(
    model="gpt-5.6-sol",
    prompt_cache_options={"mode": "explicit", "ttl": "30m"},
)
```

`prompt_cache_options["mode"]` 可以是 `"implicit"` 或 `"explicit"`。OpenAI 限制单个请求中可以写入缓存的断点数：在 `"implicit"` 模式下，最新消息上的隐式断点占用一个写入名额，最多可再写入三个显式断点；在 `"explicit"` 模式下，最多可写入四个显式断点。读取缓存时，OpenAI 最多检查最近 50 个断点。

如果模型早于 GPT-5.6 系列且支持旧版提示词缓存保留机制，请传入 `prompt_cache_retention`。当前支持的模型列表和保留规则请参阅 OpenAI 的[提示词缓存文档](https://platform.openai.com/docs/guides/prompt-caching)。


```python
response = model.invoke(messages, prompt_cache_retention="24h")
```

缓存键有助于将提示词前缀相同的请求路由到已有缓存的机器，降低缓存 token 的成本与延迟。可通过 `response.usage_metadata["input_token_details"]["cache_read"]` 获取缓存读取信息。若 OpenAI 响应中含有 `cache_write_tokens`，则可通过 `"cache_creation"` 获取缓存写入信息。对于 `"priority"` 和 `"flex"` 服务层级，这些键会带服务层级前缀，例如 `"priority_cache_read"`。


## 签名 {#signature}



```python
ChatOpenAI()
```


## 继承 {#extends}


- `BaseChatOpenAI`


## 属性 {#properties}


- <span id="member-max_tokens-0"></span>[`max_tokens: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI/max_tokens)
- <span id="member-lc_secrets-1"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI/lc_secrets)
- <span id="member-lc_attributes-2"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI/lc_attributes)


## 方法 {#methods}


- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI/get_lc_namespace)
- <span id="member-is_lc_serializable-1"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI/is_lc_serializable)
- <span id="member-with_structured_output-2"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI/with_structured_output)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L2928)

## 其他成员

- <span id="inherited-BaseChatOpenAI-get_num_tokens_from_messages-4"></span>[`get_num_tokens_from_messages`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_num_tokens_from_messages)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

## 继承的成员 {#inherited-members}

### `BaseChatOpenAI`

- <span id="inherited-BaseChatOpenAI-client-0"></span>[`client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/client)
- <span id="inherited-BaseChatOpenAI-async_client-1"></span>[`async_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/async_client)
- <span id="inherited-BaseChatOpenAI-root_client-2"></span>[`root_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/root_client)
- <span id="inherited-BaseChatOpenAI-root_async_client-3"></span>[`root_async_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/root_async_client)
- <span id="inherited-BaseChatOpenAI-model_name-4"></span>[`model_name: str`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_name)
- <span id="inherited-BaseChatOpenAI-temperature-5"></span>[`temperature: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/temperature)
- <span id="inherited-BaseChatOpenAI-model_kwargs-6"></span>[`model_kwargs: dict[str, Any]`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_kwargs)
- <span id="inherited-BaseChatOpenAI-openai_api_key-7"></span>[`openai_api_key: SecretStr | Callable[[], str] | Callable[[], Awaitable[str]] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_api_key)
- <span id="inherited-BaseChatOpenAI-openai_api_base-8"></span>[`openai_api_base: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_api_base)
- <span id="inherited-BaseChatOpenAI-openai_organization-9"></span>[`openai_organization: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_organization)
- <span id="inherited-BaseChatOpenAI-openai_proxy-10"></span>[`openai_proxy: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_proxy)
- <span id="inherited-BaseChatOpenAI-request_timeout-11"></span>[`request_timeout: float | tuple[float, float] | Any | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/request_timeout)
- <span id="inherited-BaseChatOpenAI-stream_usage-12"></span>[`stream_usage: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stream_usage)
- <span id="inherited-BaseChatOpenAI-max_retries-13"></span>[`max_retries: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/max_retries)
- <span id="inherited-BaseChatOpenAI-presence_penalty-14"></span>[`presence_penalty: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/presence_penalty)
- <span id="inherited-BaseChatOpenAI-frequency_penalty-15"></span>[`frequency_penalty: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/frequency_penalty)
- <span id="inherited-BaseChatOpenAI-seed-16"></span>[`seed: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/seed)
- <span id="inherited-BaseChatOpenAI-logprobs-17"></span>[`logprobs: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/logprobs)
- <span id="inherited-BaseChatOpenAI-top_logprobs-18"></span>[`top_logprobs: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/top_logprobs)
- <span id="inherited-BaseChatOpenAI-logit_bias-19"></span>[`logit_bias: dict[int, int] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/logit_bias)
- <span id="inherited-BaseChatOpenAI-streaming-20"></span>[`streaming: bool`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/streaming)
- <span id="inherited-BaseChatOpenAI-n-21"></span>[`n: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/n)
- <span id="inherited-BaseChatOpenAI-top_p-22"></span>[`top_p: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/top_p)
- <span id="inherited-BaseChatOpenAI-reasoning_effort-23"></span>[`reasoning_effort: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/reasoning_effort)
- <span id="inherited-BaseChatOpenAI-reasoning-24"></span>[`reasoning: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/reasoning)
- <span id="inherited-BaseChatOpenAI-verbosity-25"></span>[`verbosity: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/verbosity)
- <span id="inherited-BaseChatOpenAI-tiktoken_model_name-26"></span>[`tiktoken_model_name: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/tiktoken_model_name)
- <span id="inherited-BaseChatOpenAI-default_headers-27"></span>[`default_headers: Mapping[str, str] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/default_headers)
- <span id="inherited-BaseChatOpenAI-default_query-28"></span>[`default_query: Mapping[str, object] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/default_query)
- <span id="inherited-BaseChatOpenAI-http_client-29"></span>[`http_client: Any | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_client)
- <span id="inherited-BaseChatOpenAI-http_async_client-30"></span>[`http_async_client: Any | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_async_client)
- <span id="inherited-BaseChatOpenAI-http_socket_options-31"></span>[`http_socket_options: Sequence[tuple[int, int, int]] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_socket_options)
- <span id="inherited-BaseChatOpenAI-stream_chunk_timeout-32"></span>[`stream_chunk_timeout: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stream_chunk_timeout)
- <span id="inherited-BaseChatOpenAI-stop-33"></span>[`stop: list[str] | str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stop)
- <span id="inherited-BaseChatOpenAI-extra_body-34"></span>[`extra_body: Mapping[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/extra_body)
- <span id="inherited-BaseChatOpenAI-include_response_headers-35"></span>[`include_response_headers: bool`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/include_response_headers)
- <span id="inherited-BaseChatOpenAI-disabled_params-36"></span>[`disabled_params: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/disabled_params)
- <span id="inherited-BaseChatOpenAI-context_management-37"></span>[`context_management: list[dict[str, Any]] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/context_management)
- <span id="inherited-BaseChatOpenAI-include-38"></span>[`include: list[str] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/include)
- <span id="inherited-BaseChatOpenAI-prompt_cache_options-39"></span>[`prompt_cache_options: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/prompt_cache_options)
- <span id="inherited-BaseChatOpenAI-service_tier-40"></span>[`service_tier: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/service_tier)
- <span id="inherited-BaseChatOpenAI-store-41"></span>[`store: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/store)
- <span id="inherited-BaseChatOpenAI-truncation-42"></span>[`truncation: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/truncation)
- <span id="inherited-BaseChatOpenAI-use_previous_response_id-43"></span>[`use_previous_response_id: bool`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_previous_response_id)
- <span id="inherited-BaseChatOpenAI-use_responses_api-44"></span>[`use_responses_api: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_responses_api)
- <span id="inherited-BaseChatOpenAI-output_version-45"></span>[`output_version: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/output_version)
- <span id="inherited-BaseChatOpenAI-model_config-46"></span>[`model_config`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_config)
- <span id="inherited-BaseChatOpenAI-model-47"></span>[`model: str`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model)
- <span id="inherited-BaseChatOpenAI-build_extra-0"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/build_extra)
- <span id="inherited-BaseChatOpenAI-validate_temperature-1"></span>[`validate_temperature()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/validate_temperature)
- <span id="inherited-BaseChatOpenAI-validate_environment-2"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/validate_environment)
- <span id="inherited-BaseChatOpenAI-get_token_ids-3"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_token_ids)
- <span id="inherited-BaseChatOpenAI-bind_tools-5"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/bind_tools)

### `BaseChatModel`

- <span id="inherited-BaseChatModel-rate_limiter-0"></span>[`rate_limiter`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/rate_limiter)
- <span id="inherited-BaseChatModel-disable_streaming-1"></span>[`disable_streaming`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/disable_streaming)
- <span id="inherited-BaseChatModel-output_version-2"></span>[`output_version`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/output_version)
- <span id="inherited-BaseChatModel-profile-3"></span>[`profile`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/profile)
- <span id="inherited-BaseChatModel-model_config-4"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/model_config)
- <span id="inherited-BaseChatModel-OutputType-5"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/OutputType)
- <span id="inherited-BaseChatModel-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke)
- <span id="inherited-BaseChatModel-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/ainvoke)
- <span id="inherited-BaseChatModel-stream-2"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream)
- <span id="inherited-BaseChatModel-astream-3"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream)
- <span id="inherited-BaseChatModel-stream_events-4"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream_events)
- <span id="inherited-BaseChatModel-astream_events-5"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream_events)
- <span id="inherited-BaseChatModel-generate-6"></span>[`generate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate)
- <span id="inherited-BaseChatModel-agenerate-7"></span>[`agenerate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate)
- <span id="inherited-BaseChatModel-generate_prompt-8"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate_prompt)
- <span id="inherited-BaseChatModel-agenerate_prompt-9"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate_prompt)
- <span id="inherited-BaseChatModel-dict-10"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/dict)
- <span id="inherited-BaseChatModel-asdict-11"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/asdict)
- <span id="inherited-BaseChatModel-bind-12"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind)
- <span id="inherited-BaseChatModel-bind_tools-13"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind_tools)

### `BaseLanguageModel`

- <span id="inherited-BaseLanguageModel-cache-0"></span>[`cache`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/cache)
- <span id="inherited-BaseLanguageModel-verbose-1"></span>[`verbose`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/verbose)
- <span id="inherited-BaseLanguageModel-callbacks-2"></span>[`callbacks`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/callbacks)
- <span id="inherited-BaseLanguageModel-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/tags)
- <span id="inherited-BaseLanguageModel-metadata-4"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/metadata)
- <span id="inherited-BaseLanguageModel-custom_get_token_ids-5"></span>[`custom_get_token_ids`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/custom_get_token_ids)
- <span id="inherited-BaseLanguageModel-model_config-6"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_config)
- <span id="inherited-BaseLanguageModel-InputType-7"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/InputType)
- <span id="inherited-BaseLanguageModel-model_post_init-0"></span>[`model_post_init()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_post_init)
- <span id="inherited-BaseLanguageModel-set_verbose-1"></span>[`set_verbose()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/set_verbose)
- <span id="inherited-BaseLanguageModel-generate_prompt-2"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/generate_prompt)
- <span id="inherited-BaseLanguageModel-agenerate_prompt-3"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/agenerate_prompt)
- <span id="inherited-BaseLanguageModel-get_token_ids-4"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_token_ids)
- <span id="inherited-BaseLanguageModel-get_num_tokens-5"></span>[`get_num_tokens()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens)
- <span id="inherited-BaseLanguageModel-get_num_tokens_from_messages-6"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens_from_messages)

### `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)

### `Serializable`

- <span id="inherited-Serializable-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-1"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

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
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-invoke-12"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)
- <span id="inherited-Runnable-batch-14"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-16"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-stream-18"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- <span id="inherited-Runnable-astream-19"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-23"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-24"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-25"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_config-26"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-29"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-31"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)


## 相关指南 {#related-docs}

- [Build a SQL assistant with on-demand skills](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant)
- [Custom workflow](https://docs.langchain.com/oss/python/langchain/multi-agent/custom-workflow)
- [How to filter experiments in the UI](https://docs.langchain.com/langsmith/filter-experiments-ui)
- [Manage prompts programmatically](https://docs.langchain.com/langsmith/manage-prompts-programmatically)
- [MODEL_AUTHENTICATION](https://docs.langchain.com/oss/python/langchain/errors/MODEL_AUTHENTICATION)
