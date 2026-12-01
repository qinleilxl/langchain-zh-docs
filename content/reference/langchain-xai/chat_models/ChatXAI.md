---
source: https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI
title: ChatXAI
kind: class
descriptionZh: xAI 聊天模型接口。
status: translated
qualifiedName: langchain_xai.chat_models.ChatXAI
version: 1.3.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/789c6abdc23dc32d7aa22c9648fc7e2d7a3d6c36/libs/partners/xai/langchain_xai/chat_models.py#L61
licenseSource: https://github.com/langchain-ai/langchain/blob/789c6abdc23dc32d7aa22c9648fc7e2d7a3d6c36/libs/partners/xai/LICENSE
---

xAI 聊天模型 `ChatXAI`。

有关 API 的具体行为和支持的参数，请参阅 [xAI 文档](https://docs.x.ai/docs/api-reference#chat-completions)。


## 签名 {#signature}



```python
ChatXAI()
```


## 说明和示例 {#description}


**配置：**

安装 `langchain-xai`，并设置环境变量 `XAI_API_KEY`。


```bash
pip install -U langchain-xai
export XAI_API_KEY="your-api-key"
```

**主要初始化参数：生成**
- `model`：要使用的模型名称。
- `temperature`：介于 `0` 与 `2` 之间的采样温度。值越高，生成结果越随机；较低的值（例如 `0.2`）让生成结果更集中、更确定。默认：`1`。
- `max_tokens`：最多生成的 token 数。[模型文档](https://docs.x.ai/docs/models#model-pricing)列出了各模型的生成上限。
- `logprobs`：是否返回对数概率。

**主要初始化参数：客户端**
- `timeout`：请求超时设置。
- `max_retries`：最大重试次数。
- `api_key`：xAI API 密钥。未传入时，从环境变量 `XAI_API_KEY` 读取。

**创建实例：**


```python
from langchain_xai import ChatXAI

model = ChatXAI(
    model="grok-4",
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # api_key="...",
    # other params...
)
```

**调用模型：**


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


```python
AIMessage(
    content="J'adore la programmation.",
    response_metadata={
        "token_usage": {
            "completion_tokens": 9,
            "prompt_tokens": 32,
            "total_tokens": 41,
        },
        "model_name": "grok-4",
        "system_fingerprint": None,
        "finish_reason": "stop",
        "logprobs": None,
    },
    id="run-168dceca-3b8b-4283-94e3-4c739dbc1525-0",
    usage_metadata={
        "input_tokens": 32,
        "output_tokens": 9,
        "total_tokens": 41,
    },
)
```

**流式输出：**


```python
for chunk in model.stream(messages):
    print(chunk.text, end="")
```


```python
content='J' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content="'" id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content='ad' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content='ore' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content=' la' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content=' programm' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content='ation' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content='.' id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'
content='' response_metadata={'finish_reason': 'stop', 'model_name': 'grok-4'} id='run-1bc996b5-293f-4114-96a1-e0f755c05eb9'

```

**异步调用：**


```python
await model.ainvoke(messages)

# stream:
# async for chunk in (await model.astream(messages))

# batch:
# await model.abatch([messages])
```


```python
AIMessage(
    content="J'adore la programmation.",
    response_metadata={
        "token_usage": {
            "completion_tokens": 9,
            "prompt_tokens": 32,
            "total_tokens": 41,
        },
        "model_name": "grok-4",
        "system_fingerprint": None,
        "finish_reason": "stop",
        "logprobs": None,
    },
    id="run-09371a11-7f72-4c53-8e7c-9de5c238b34c-0",
    usage_metadata={
        "input_tokens": 32,
        "output_tokens": 9,
        "total_tokens": 41,
    },
)
```

**推理：**

[部分 xAI 模型](https://docs.x.ai/docs/models#model-pricing)支持推理，可以在返回响应时一并提供推理内容。

如果模型提供推理内容，它会放在 `AIMessage` 或 `AIMessageChunk` 的 `additional_kwargs` 字段中。

在支持的模型上，可以通过构造函数的 `extra_body` 参数指定推理强度，控制模型的推理量。可设为 `'low'` 或 `'high'`。


```python
model = ChatXAI(
    model="grok-3-mini",
    extra_body={"reasoning_effort": "high"},
)
```


### 说明

截至 2025 年 7 月 10 日，只有 Grok 3 系列模型（例如 [Grok 3 Mini](https://docs.x.ai/docs/models/grok-3-mini)）会返回 `reasoning_content`。


### 说明

截至 2025 年 7 月 10 日，[Grok 4](https://docs.x.ai/docs/models/grok-4-0709) 不会在 `reasoning_content` 中公开推理内容（初始的 `'Thinking...'` 文本除外），也不能禁用推理或指定 `reasoning_effort`。

**工具调用或函数调用：**


```python
from pydantic import BaseModel, Field

model = ChatXAI(model="grok-4")

class GetWeather(BaseModel):
    '''Get the current weather in a given location'''

    location: str = Field(..., description="The city and state, e.g. San Francisco, CA")

class GetPopulation(BaseModel):
    '''Get the current population in a given location'''

    location: str = Field(..., description="The city and state, e.g. San Francisco, CA")

model_with_tools = model.bind_tools([GetWeather, GetPopulation])
ai_msg = model_with_tools.invoke("Which city is bigger: LA or NY?")
ai_msg.tool_calls
```


```python
[
    {
        "name": "GetPopulation",
        "args": {"location": "NY"},
        "id": "call_m5tstyn2004pre9bfuxvom8x",
        "type": "tool_call",
    },
    {
        "name": "GetPopulation",
        "args": {"location": "LA"},
        "id": "call_0vjgq455gq1av5sp9eb1pw6a",
        "type": "tool_call",
    },
]
```


### 说明

在流式响应中，工具或函数调用信息会在一个片段中完整返回，不会拆到多个片段中。

可以在模型构造函数的 `extra_body` 中设置 `tool_choice`，控制工具选择。例如，要禁用工具或函数调用：


```python
model = ChatXAI(model="grok-4", extra_body={"tool_choice": "none"})
```
要求模型必须调用一个工具或函数时，请将 `tool_choice` 设为 `'required'`：


```python
model = ChatXAI(model="grok-4", extra_body={"tool_choice": "required"})
```

要指定调用某个工具或函数，请将 `tool_choice` 设为对应的名称：


```python
from pydantic import BaseModel, Field

model = ChatXAI(
    model="grok-4",
    extra_body={
        "tool_choice": {"type": "function", "function": {"name": "GetWeather"}}
    },
)

class GetWeather(BaseModel):
    \"\"\"Get the current weather in a given location\"\"\"

    location: str = Field(..., description='The city and state, e.g. San Francisco, CA')

class GetPopulation(BaseModel):
    \"\"\"Get the current population in a given location\"\"\"

    location: str = Field(..., description='The city and state, e.g. San Francisco, CA')

model_with_tools = model.bind_tools([GetWeather, GetPopulation])
ai_msg = model_with_tools.invoke(
    "Which city is bigger: LA or NY?",
)
ai_msg.tool_calls
```

产生的工具调用如下：


```python
[
    {
        "name": "GetWeather",
        "args": {"location": "Los Angeles, CA"},
        "id": "call_81668711",
        "type": "tool_call",
    }
]
```

**并行工具调用或函数调用：**
默认启用并行工具或函数调用，因此可以在一次请求与响应中处理多个函数调用。需要两个或更多工具调用时，响应正文会包含所有工具调用请求。

**结构化输出：**


```python
from typing import Optional

from pydantic import BaseModel, Field

class Joke(BaseModel):
    '''Joke to tell user.'''

    setup: str = Field(description="The setup of the joke")
    punchline: str = Field(description="The punchline to the joke")
    rating: int | None = Field(description="How funny the joke is, from 1 to 10")

structured_model = model.with_structured_output(Joke)
structured_model.invoke("Tell me a joke about cats")
```


```python
Joke(
    setup="Why was the cat sitting on the computer?",
    punchline="To keep an eye on the mouse!",
    rating=7,
)
```

**网络搜索：**

xAI 已弃用 **Live Search**（旧版的 `search_parameters` 选项）。使用兼容 OpenAI 的 Responses API 时，请改用 `bind_tools` 绑定兼容的工具定义。若向 `ChatXAI` 传入 `search_parameters`，会发出 `DeprecationWarning` 并忽略该参数；请求仍然成功，但不执行搜索。

**Token 用量：**


```python
ai_msg = model.invoke(messages)
ai_msg.usage_metadata
```


```python
{"input_tokens": 37, "output_tokens": 6, "total_tokens": 43}
```

**对数概率：**


```python
logprobs_model = model.bind(logprobs=True)
messages = [("human", "Say Hello World! Do not return anything else.")]
ai_msg = logprobs_model.invoke(messages)
ai_msg.response_metadata["logprobs"]
```


```python
{
    "content": None,
    "token_ids": [22557, 3304, 28808, 2],
    "tokens": [" Hello", " World", "!", "</s>"],
    "token_logprobs": [-4.7683716e-06, -5.9604645e-07, 0, -0.057373047],
}
```

**响应元数据：**


```python
ai_msg = model.invoke(messages)
ai_msg.response_metadata
```


```python
{
    "token_usage": {
        "completion_tokens": 4,
        "prompt_tokens": 19,
        "total_tokens": 23,
    },
    "model_name": "grok-4",
    "system_fingerprint": None,
    "finish_reason": "stop",
    "logprobs": None,
}
```


## 继承 {#extends}


- `BaseChatOpenAI`


## 属性 {#properties}


- <span id="member-model_name-0"></span>[`model_name: strModel name to use.`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/model_name)
- <span id="member-xai_api_key-1"></span>[`xai_api_key: SecretStr | NonexAI API key. Automatically read from env variable XAI_API_KEY if not provided.`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/xai_api_key)
- <span id="member-xai_api_base-2"></span>[`xai_api_base: strBase URL path for API requests. Automatically read from env variable XAI_API_BASE if not provided.`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/xai_api_base)
- <span id="member-search_parameters-3"></span>[`search_parameters: dict[str, Any] | NoneDeprecated. Use web search tools instead: ChatXAI(model="...").bind_tools([{"type": "web_search"}])`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/search_parameters)
- <span id="member-openai_api_key-4"></span>[`openai_api_key: SecretStr | None`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/openai_api_key)
- <span id="member-openai_api_base-5"></span>[`openai_api_base: str | None`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/openai_api_base)
- <span id="member-model_config-6"></span>[`model_config`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/model_config)
- <span id="member-lc_secrets-7"></span>[`lc_secrets: dict[str, str]A map of constructor argument names to secret ids. For example, {"xai_api_key": "XAI_API_KEY"}`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/lc_secrets)


## 方法 {#methods}


- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/get_lc_namespace)
- <span id="member-is_lc_serializable-1"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/is_lc_serializable)
- <span id="member-validate_environment-2"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/validate_environment)
- <span id="member-with_structured_output-3"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI/with_structured_output)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/789c6abdc23dc32d7aa22c9648fc7e2d7a3d6c36/libs/partners/xai/langchain_xai/chat_models.py#L61)

## 相关指南 {#related-docs}

- [ChatXAI integration](https://docs.langchain.com/oss/python/integrations/chat/xai)
- [xAI integrations](https://docs.langchain.com/oss/python/integrations/providers/xai)
