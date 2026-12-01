---
source: https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI
title: AzureChatOpenAI
kind: class
descriptionZh: Azure OpenAI 聊天模型接口。
status: translated
qualifiedName: langchain_openai.chat_models.azure.AzureChatOpenAI
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L64
licenseSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE
---

Azure OpenAI 聊天模型集成。


## 签名 {#signature}



```python
AzureChatOpenAI()
```


## 说明和示例 {#description}


**配置：**

按照 Azure 的 [OpenAI 快速入门](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/chatgpt-quickstart?tabs=keyless%2Ctypescript-keyless%2Cpython-new%2Ccommand-line&pivots=programming-language-python)创建 Azure OpenAI 部署。

然后安装 `langchain-openai`，并设置环境变量 `AZURE_OPENAI_API_KEY` 和 `AZURE_OPENAI_ENDPOINT`：


```bash
pip install -U langchain-openai

export AZURE_OPENAI_API_KEY="your-api-key"
export AZURE_OPENAI_ENDPOINT="https://your-endpoint.openai.azure.com/"
```

**主要初始化参数：生成**
- `azure_deployment`：要使用的 Azure OpenAI 部署名称。
- `temperature`：采样温度。
- `max_tokens`：最多生成的 token 数。
- `logprobs`：是否返回对数概率。

**主要初始化参数：客户端**
- `api_version`：要使用的 Azure OpenAI REST API 版本，与底层模型版本不同。[了解各版本的区别](https://learn.microsoft.com/en-us/azure/ai-services/openai/reference#rest-api-versioning)。
- `timeout`：请求超时设置。
- `max_retries`：最大重试次数。
- `organization`：OpenAI 组织 ID。未传入时，从环境变量 `OPENAI_ORG_ID` 读取。
- `model`：底层 OpenAI 模型的名称，用于追踪和 token 计数，不影响生成。
- `model_version`：底层 OpenAI 模型的版本，例如 `'0125'` 或 `'0125-preview'`。用于追踪和 token 计数，不影响生成。

支持的全部初始化参数及说明见参数部分。

**创建实例：**


```python
from langchain_openai import AzureChatOpenAI

model = AzureChatOpenAI(
    azure_deployment="your-deployment",
    api_version="2024-05-01-preview",
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
    # organization="...",
    # model="gpt-35-turbo",
    # model_version="0125",
    # other params...
)
```


### 说明

每次调用模型时，未明确支持的参数都会原样传给 `openai.AzureOpenAI.chat.completions.create(...)` API。

例如：


```python
from langchain_openai import AzureChatOpenAI
import openai

AzureChatOpenAI(..., logprobs=True).invoke(...)

# results in underlying API call of:

openai.AzureOpenAI(..).chat.completions.create(..., logprobs=True)

# which is also equivalent to:

AzureChatOpenAI(...).invoke(..., logprobs=True)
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
    content="J'adore programmer.",
    usage_metadata={
        "input_tokens": 28,
        "output_tokens": 6,
        "total_tokens": 34,
    },
    response_metadata={
        "token_usage": {
            "completion_tokens": 6,
            "prompt_tokens": 28,
            "total_tokens": 34,
        },
        "model_name": "gpt-5.5",
        "system_fingerprint": "fp_7ec89fabc6",
        "prompt_filter_results": [
            {
                "prompt_index": 0,
                "content_filter_results": {
                    "hate": {"filtered": False, "severity": "safe"},
                    "self_harm": {"filtered": False, "severity": "safe"},
                    "sexual": {"filtered": False, "severity": "safe"},
                    "violence": {"filtered": False, "severity": "safe"},
                },
            }
        ],
        "finish_reason": "stop",
        "logprobs": None,
        "content_filter_results": {
            "hate": {"filtered": False, "severity": "safe"},
            "self_harm": {"filtered": False, "severity": "safe"},
            "sexual": {"filtered": False, "severity": "safe"},
            "violence": {"filtered": False, "severity": "safe"},
        },
    },
    id="run-6d7a5282-0de0-4f27-9cc0-82a9db9a3ce9-0",
)
```

**流式输出：**


```python
for chunk in model.stream(messages):
    print(chunk.text, end="")
```


```python
AIMessageChunk(content="", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(content="J", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(content="'", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(content="ad", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(content="ore", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(content=" la", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(
    content=" programm", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f"
)
AIMessageChunk(content="ation", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(content=".", id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f")
AIMessageChunk(
    content="",
    response_metadata={
        "finish_reason": "stop",
        "model_name": "gpt-5.5",
        "system_fingerprint": "fp_811936bd4f",
    },
    id="run-a6f294d3-0700-4f6a-abc2-c6ef1178c37f",
)
```


```python
stream = model.stream(messages)
full = next(stream)
for chunk in stream:
    full += chunk
full
```


```python
AIMessageChunk(
    content="J'adore la programmation.",
    response_metadata={
        "finish_reason": "stop",
        "model_name": "gpt-5.5",
        "system_fingerprint": "fp_811936bd4f",
    },
    id="run-ba60e41c-9258-44b8-8f3a-2f10599643b3",
)
```

**异步调用：**


```python
await model.ainvoke(messages)

# stream:
# async for chunk in (await model.astream(messages))

# batch:
# await model.abatch([messages])
```

**工具调用：**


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

model_with_tools = model.bind_tools([GetWeather, GetPopulation])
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

**结构化输出：**


```python
from typing import Optional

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

详见 `AzureChatOpenAI.with_structured_output()`。

**JSON 模式：**


```python
json_model = model.bind(response_format={"type": "json_object"})
ai_msg = json_model.invoke(
    "Return a JSON object with key 'random_ints' and a value of 10 random ints in [0-99]"
)
ai_msg.content
```


```python
'\\n{\\n  "random_ints": [23, 87, 45, 12, 78, 34, 56, 90, 11, 67]\\n}'
```

**图片输入：**


```python
import base64
import httpx
from langchain_core.messages import HumanMessage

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


```python
"The weather in the image appears to be quite pleasant. The sky is mostly clear"
```

**Token 用量：**


```python
ai_msg = model.invoke(messages)
ai_msg.usage_metadata
```


```python
{"input_tokens": 28, "output_tokens": 5, "total_tokens": 33}
```

**对数概率：**

```python
logprobs_model = model.bind(logprobs=True)
ai_msg = logprobs_model.invoke(messages)
ai_msg.response_metadata["logprobs"]
```


```python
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

**响应元数据**

```python
ai_msg = model.invoke(messages)
ai_msg.response_metadata
```


```python
{
    "token_usage": {
        "completion_tokens": 6,
        "prompt_tokens": 28,
        "total_tokens": 34,
    },
    "model_name": "gpt-35-turbo",
    "system_fingerprint": None,
    "prompt_filter_results": [
        {
            "prompt_index": 0,
            "content_filter_results": {
                "hate": {"filtered": False, "severity": "safe"},
                "self_harm": {"filtered": False, "severity": "safe"},
                "sexual": {"filtered": False, "severity": "safe"},
                "violence": {"filtered": False, "severity": "safe"},
            },
        }
    ],
    "finish_reason": "stop",
    "logprobs": None,
    "content_filter_results": {
        "hate": {"filtered": False, "severity": "safe"},
        "self_harm": {"filtered": False, "severity": "safe"},
        "sexual": {"filtered": False, "severity": "safe"},
        "violence": {"filtered": False, "severity": "safe"},
    },
}
```


## 继承 {#extends}


- `BaseChatOpenAI`


## 属性 {#properties}


- <span id="member-azure_endpoint-0"></span>[`azure_endpoint: str | NoneYour Azure endpoint, including the resource. Automatically inferred from env var AZURE_OPENAI_ENDPOINT if not provided. Example: https://example-resource.azure.openai.com/`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/azure_endpoint)
- <span id="member-deployment_name-1"></span>[`deployment_name: str | NoneA model deployment. If given sets the base client URL to include /deployments/{azure_deployment} NoteThis means you won't be able to use non-deployment endpoints.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/deployment_name)
- <span id="member-openai_api_version-2"></span>[`openai_api_version: str | NoneAutomatically inferred from env var OPENAI_API_VERSION if not provided.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/openai_api_version)
- <span id="member-openai_api_key-3"></span>[`openai_api_key: SecretStr | NoneAutomatically inferred from env var AZURE_OPENAI_API_KEY if not provided.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/openai_api_key)
- <span id="member-azure_ad_token-4"></span>[`azure_ad_token: SecretStr | NoneYour Azure Active Directory token. Automatically inferred from env var AZURE_OPENAI_AD_TOKEN if not provided. For more, see this page.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/azure_ad_token)
- <span id="member-azure_ad_token_provider-5"></span>[`azure_ad_token_provider: Callable[[], str] | NoneA function that returns an Azure Active Directory token. Will be invoked on every sync request. For async requests, will be invoked if azure_ad_async_token_provider is not provided.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/azure_ad_token_provider)
- <span id="member-azure_ad_async_token_provider-6"></span>[`azure_ad_async_token_provider: Callable[[], Awaitable[str]] | NoneA function that returns an Azure Active Directory token. Will be invoked on every async request.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/azure_ad_async_token_provider)
- <span id="member-model_version-7"></span>[`model_version: strThe version of the model (e.g. '0125' for 'gpt-3.5-0125'). Azure OpenAI doesn't return model version with the response by default so it must be manually specified if you want to use this information downstream, e.g. when calculating costs. When you specify the version, it will be appended to the model name in the response. Setting correct version will help you to calculate the cost properly. Model version is not validated, so make sure you set it correctly to get the correct cost.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/model_version)
- <span id="member-openai_api_type-8"></span>[`openai_api_type: str | NoneLegacy, for openai<1.0.0 support.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/openai_api_type)
- <span id="member-validate_base_url-9"></span>[`validate_base_url: boolIf legacy arg openai_api_base is passed in, try to infer if it is a base_url or azure_endpoint and update client params accordingly.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/validate_base_url)
- <span id="member-model_name-10"></span>[`model_name: str | NoneName of the deployed OpenAI model. Distinct from the Azure deployment name, which is set by the Azure user. Used for tracing and token counting. WarningDoes NOT affect completion.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/model_name)
- <span id="member-disabled_params-11"></span>[`disabled_params: dict[str, Any] | NoneParameters of the OpenAI client or chat.completions endpoint that should be disabled for the given model. Should be specified as {"param": None | ['val1', 'val2']} where the key is the parameter and the value is either None, meaning that parameter should never be used, or it's a list of disabled values for the parameter. For example, older models may not support the 'parallel_tool_calls' parameter at all, in which case disabled_params={"parallel_tool_calls: None} can ben passed in. If a parameter is disabled then it will not be used by default in any methods, e.g. in langchain_openai.chat_models.azure.AzureChatOpenAI.with_structured_output. However this does not prevent a user from directly passed in the parameter during invocation. By default, unless model_name="gpt-4o" is specified, then 'parallel_tools_calls' will be disabled.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/disabled_params)
- <span id="member-max_tokens-12"></span>[`max_tokens: int | NoneMaximum number of tokens to generate.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/max_tokens)
- <span id="member-lc_secrets-13"></span>[`lc_secrets: dict[str, str]Get the mapping of secret environment variables.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/lc_secrets)
- <span id="member-lc_attributes-14"></span>[`lc_attributes: dict[str, Any]Get the attributes relevant to tracing.`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/lc_attributes)


## 方法 {#methods}


- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/get_lc_namespace)
- <span id="member-is_lc_serializable-1"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/is_lc_serializable)
- <span id="member-validate_environment-2"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/validate_environment)
- <span id="member-with_structured_output-3"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/with_structured_output)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L64)

## 其他成员

- <span id="inherited-BaseChatOpenAI-temperature-4"></span>[`temperature`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/temperature)
- <span id="inherited-BaseChatModel-generate-6"></span>[`generate`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate)
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)

## 继承的成员 {#inherited-members}

### `BaseChatOpenAI`

- <span id="inherited-BaseChatOpenAI-client-0"></span>[`client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/client)
- <span id="inherited-BaseChatOpenAI-async_client-1"></span>[`async_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/async_client)
- <span id="inherited-BaseChatOpenAI-root_client-2"></span>[`root_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/root_client)
- <span id="inherited-BaseChatOpenAI-root_async_client-3"></span>[`root_async_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/root_async_client)
- <span id="inherited-BaseChatOpenAI-model_kwargs-5"></span>[`model_kwargs: dict[str, Any]`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_kwargs)
- <span id="inherited-BaseChatOpenAI-openai_api_base-6"></span>[`openai_api_base: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_api_base)
- <span id="inherited-BaseChatOpenAI-openai_organization-7"></span>[`openai_organization: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_organization)
- <span id="inherited-BaseChatOpenAI-openai_proxy-8"></span>[`openai_proxy: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_proxy)
- <span id="inherited-BaseChatOpenAI-request_timeout-9"></span>[`request_timeout: float | tuple[float, float] | Any | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/request_timeout)
- <span id="inherited-BaseChatOpenAI-stream_usage-10"></span>[`stream_usage: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stream_usage)
- <span id="inherited-BaseChatOpenAI-max_retries-11"></span>[`max_retries: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/max_retries)
- <span id="inherited-BaseChatOpenAI-presence_penalty-12"></span>[`presence_penalty: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/presence_penalty)
- <span id="inherited-BaseChatOpenAI-frequency_penalty-13"></span>[`frequency_penalty: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/frequency_penalty)
- <span id="inherited-BaseChatOpenAI-seed-14"></span>[`seed: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/seed)
- <span id="inherited-BaseChatOpenAI-logprobs-15"></span>[`logprobs: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/logprobs)
- <span id="inherited-BaseChatOpenAI-top_logprobs-16"></span>[`top_logprobs: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/top_logprobs)
- <span id="inherited-BaseChatOpenAI-logit_bias-17"></span>[`logit_bias: dict[int, int] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/logit_bias)
- <span id="inherited-BaseChatOpenAI-streaming-18"></span>[`streaming: bool`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/streaming)
- <span id="inherited-BaseChatOpenAI-n-19"></span>[`n: int | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/n)
- <span id="inherited-BaseChatOpenAI-top_p-20"></span>[`top_p: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/top_p)
- <span id="inherited-BaseChatOpenAI-reasoning_effort-21"></span>[`reasoning_effort: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/reasoning_effort)
- <span id="inherited-BaseChatOpenAI-reasoning-22"></span>[`reasoning: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/reasoning)
- <span id="inherited-BaseChatOpenAI-verbosity-23"></span>[`verbosity: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/verbosity)
- <span id="inherited-BaseChatOpenAI-tiktoken_model_name-24"></span>[`tiktoken_model_name: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/tiktoken_model_name)
- <span id="inherited-BaseChatOpenAI-default_headers-25"></span>[`default_headers: Mapping[str, str] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/default_headers)
- <span id="inherited-BaseChatOpenAI-default_query-26"></span>[`default_query: Mapping[str, object] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/default_query)
- <span id="inherited-BaseChatOpenAI-http_client-27"></span>[`http_client: Any | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_client)
- <span id="inherited-BaseChatOpenAI-http_async_client-28"></span>[`http_async_client: Any | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_async_client)
- <span id="inherited-BaseChatOpenAI-http_socket_options-29"></span>[`http_socket_options: Sequence[tuple[int, int, int]] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_socket_options)
- <span id="inherited-BaseChatOpenAI-stream_chunk_timeout-30"></span>[`stream_chunk_timeout: float | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stream_chunk_timeout)
- <span id="inherited-BaseChatOpenAI-stop-31"></span>[`stop: list[str] | str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stop)
- <span id="inherited-BaseChatOpenAI-extra_body-32"></span>[`extra_body: Mapping[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/extra_body)
- <span id="inherited-BaseChatOpenAI-include_response_headers-33"></span>[`include_response_headers: bool`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/include_response_headers)
- <span id="inherited-BaseChatOpenAI-context_management-34"></span>[`context_management: list[dict[str, Any]] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/context_management)
- <span id="inherited-BaseChatOpenAI-include-35"></span>[`include: list[str] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/include)
- <span id="inherited-BaseChatOpenAI-prompt_cache_options-36"></span>[`prompt_cache_options: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/prompt_cache_options)
- <span id="inherited-BaseChatOpenAI-service_tier-37"></span>[`service_tier: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/service_tier)
- <span id="inherited-BaseChatOpenAI-store-38"></span>[`store: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/store)
- <span id="inherited-BaseChatOpenAI-truncation-39"></span>[`truncation: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/truncation)
- <span id="inherited-BaseChatOpenAI-use_previous_response_id-40"></span>[`use_previous_response_id: bool`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_previous_response_id)
- <span id="inherited-BaseChatOpenAI-use_responses_api-41"></span>[`use_responses_api: bool | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_responses_api)
- <span id="inherited-BaseChatOpenAI-output_version-42"></span>[`output_version: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/output_version)
- <span id="inherited-BaseChatOpenAI-model_config-43"></span>[`model_config`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_config)
- <span id="inherited-BaseChatOpenAI-model-44"></span>[`model: str`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model)
- <span id="inherited-BaseChatOpenAI-build_extra-0"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/build_extra)
- <span id="inherited-BaseChatOpenAI-validate_temperature-1"></span>[`validate_temperature()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/validate_temperature)
- <span id="inherited-BaseChatOpenAI-get_token_ids-2"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_token_ids)
- <span id="inherited-BaseChatOpenAI-get_num_tokens_from_messages-3"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_num_tokens_from_messages)
- <span id="inherited-BaseChatOpenAI-bind_tools-4"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/bind_tools)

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
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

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

- [AzureChatOpenAI 集成](https://docs.langchain.com/oss/python/integrations/chat/azure_chat_openai)
