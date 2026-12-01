---
title: "ChatOpenAI integration"
titleZh: "ChatOpenAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/openai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatOpenAI 对话模型。"
integration:
  name: ChatOpenAI
  pypi: langchain-openai
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatOpenAI 集成

有关 OpenAI 的最新模型、费用、上下文窗口和支持的输入类型，请参阅 [OpenAI Platform](https://platform.openai.com) 文档。

> [!TIP]
>
> **API 参考**
>
> 有关全部功能和配置选项，请参阅 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 的 API 参考。


> [!WARNING]
>
> **API 适用范围**
>
> `ChatOpenAI` 仅针对 [OpenAI 官方 API 规范](https://github.com/openai/openai-openapi)。第三方提供商的非标准响应字段（例如 `reasoning_content`、`reasoning`、`reasoning_details`）**不会被提取或保留**。若提供商扩展了 Chat Completions 或 Responses 格式，例如 [OpenRouter](https://openrouter.ai/)、[LiteLLM](https://litellm.ai/)、[vLLM](https://docs.vllm.ai/) 或 [DeepSeek](https://api-docs.deepseek.com/)，请改用相应提供商的专用包。详情见 [Chat Completions API 兼容性](/oss/integrations/chat#chat-completions-api)。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) | [`langchain-openai`](https://reference.langchain.com/python/langchain-openai) | 测试版 | ✅ [(npm)](/oss/javascript/integrations/chat/openai) | <a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openai/month" alt="月下载量" class="rounded" /></a> | <a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-openai?style=flat-square&label=%20&color=orange" alt="PyPI - 最新版本" class="rounded" /></a> |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | 图像输入 | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ |

## 配置 {#setup}

要访问 OpenAI 模型，需要安装 `langchain-openai` 集成包并获取 [OpenAI Platform](https://platform.openai.com) API 密钥。

### 安装 {#installation}

```bash pip
pip install -U langchain-openai
```
```bash uv
uv add langchain-openai
```

### 凭据 {#credentials}

前往 [OpenAI Platform](https://platform.openai.com/docs/api-reference/authentication) 注册并生成 API 密钥，然后设置 `OPENAI_API_KEY` 环境变量：

```python
import getpass
import os

if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter your OpenAI API key: ")
```

如果请求经由代理或服务模拟器转发，可以通过环境变量设置基础 URL，而不必传入 `base_url`。按以下顺序解析，以第一个匹配项为准：

1. 显式传入的关键字参数 `base_url`（或 `openai_api_base`）。
2. `OPENAI_API_BASE`：LangChain 在初始化时读取。
3. `OPENAI_BASE_URL`：底层 `openai` SDK 客户端读取。LangChain 也会检查此变量来决定是否默认启用 `stream_usage`。若设置了此变量，默认不启用，因为许多非 OpenAI 端点不支持流式返回令牌用量。

如果希望自动追踪模型调用，也可以设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成响应：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5-nano",
    # stream_usage=True,
    # temperature=None,
    # max_tokens=None,
    # timeout=None,
    # reasoning_effort="low",
    # max_retries=2,
    # api_key="...",  # If you prefer to pass api key in directly
    # base_url="...",
    # organization="...",
    # other params...
)
```

全部可用的模型参数见 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 的 API 参考。

> [!NOTE]
>
> **令牌参数弃用**
>
> OpenAI 在 2024 年 9 月弃用了 `max_tokens`，改用 `max_completion_tokens`。为了向后兼容，`max_tokens` 仍然可用，但内部会自动转换成 `max_completion_tokens`。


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
ai_msg = llm.invoke(messages)
ai_msg
```

```text
AIMessage(content="J'adore la programmation.", additional_kwargs={'refusal': None}, response_metadata={'token_usage': {'completion_tokens': 5, 'prompt_tokens': 31, 'total_tokens': 36}, 'model_name': 'gpt-4o-2024-05-13', 'system_fingerprint': 'fp_3aa7262c27', 'finish_reason': 'stop', 'logprobs': None}, id='run-63219b22-03e3-4561-8cc4-78b7c7c3a3ca-0', usage_metadata={'input_tokens': 31, 'output_tokens': 5, 'total_tokens': 36})
```

```python
print(ai_msg.text)
```

```text
J'adore la programmation.
```

---

## 流式用量元数据 {#streaming-usage-metadata}

默认情况下，OpenAI 的 Chat Completions API 不会流式返回令牌用量统计。有关流式选项，请见 [OpenAI API 参考](https://platform.openai.com/docs/api-reference/completions/create#completions-create-stream_options)。

使用 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 或 `AzureChatOpenAI` 时，要在流式输出中获取令牌计数，请在初始化或调用时设置 `stream_usage=True`：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini", stream_usage=True)  # [!code highlight]
```

---

## 与 Azure OpenAI 搭配使用 {#using-with-azure-openai}

> [!INFO]
>
> **Azure OpenAI v1 API 支持**
>
> 从 `langchain-openai>=1.0.1` 起，`ChatOpenAI` 可以通过新的 [v1 API](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/api-version-lifecycle?tabs=python#next-generation-api-1) 直接使用 Azure OpenAI 端点。无论模型托管在 OpenAI 还是 Azure，都可以用相同方式调用。
>
> 如需使用传统的 Azure 专用实现，请继续使用 [`AzureChatOpenAI`](/oss/integrations/chat/azure_chat_openai/)。



<details>
<summary>使用 API 密钥调用 Azure OpenAI v1 API</summary>


要搭配使用 `ChatOpenAI` 和 Azure OpenAI，请将 `base_url` 设为 Azure 端点，并在末尾添加 `/openai/v1/`：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5-mini",  # Your Azure deployment name
    base_url="https://{your-resource-name}.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key"
)

response = llm.invoke("Hello, how are you?")
print(response.content)
```

</details>



<details>
<summary>通过 Microsoft Entra ID 连接 Azure OpenAI</summary>


v1 API 原生支持 [Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/managed-identity)（曾称 Azure AD）认证，并会自动刷新令牌。向 `api_key` 参数传入一个用于获取令牌的可调用对象：

```python
from azure.identity import DefaultAzureCredential, get_bearer_token_provider
from langchain_openai import ChatOpenAI

# Create a token provider that handles automatic refresh
token_provider = get_bearer_token_provider(
    DefaultAzureCredential(),
    "https://cognitiveservices.azure.com/.default"
)

llm = ChatOpenAI(
    model="gpt-5-mini",  # Your Azure deployment name
    base_url="https://{your-resource-name}.openai.azure.com/openai/v1/",
    api_key=token_provider  # Callable that handles token refresh
)

# Use the model as normal
messages = [
    ("system", "You are a helpful assistant."),
    ("human", "Translate 'I love programming' to French.")
]
response = llm.invoke(messages)
print(response.content)
```

令牌提供器是可调用对象，可以自动获取和刷新身份验证令牌，不需要手动处理令牌过期问题。

> [!TIP]
>
> **安装要求**
>
> 若要使用 Microsoft Entra ID 认证，请安装 Azure Identity 库：
>
> ```bash
> pip install azure-identity
> ```
>


使用异步函数时，也可以向 `api_key` 参数传入用于获取令牌的可调用对象。
此时必须从 `azure.identity.aio` 导入 DefaultAzureCredential：


```python
from azure.identity.aio import DefaultAzureCredential
from langchain_openai import ChatOpenAI

credential = DefaultAzureCredential()

llm_async = ChatOpenAI(
    model="gpt-5-nano",
    api_key=credential
)

# Use async methods when using async callable
response = await llm_async.ainvoke("Hello!")
```

> [!NOTE]
>
> API 密钥使用异步可调用对象时，必须使用异步方法（`ainvoke`、`astream` 等）。调用同步方法会报错。



</details>


---

## 工具调用 {#tool-calling}

OpenAI 提供[工具调用](https://platform.openai.com/docs/guides/function-calling) API（此处“工具调用”和“函数调用”同义）。你可以描述工具及其参数，让模型返回一个 JSON 对象，其中包含要调用的工具及其输入。工具调用便于构建使用工具的链和智能体，也常用于获取模型的结构化输出。

### 绑定工具 {#bind-tools}

使用 `ChatOpenAI.bind_tools`，可将 Pydantic 类、字典形式的模式、LangChain 工具乃至普通函数作为工具传给模型。底层会将它们转换为 OpenAI 的工具模式，形如：

```
{
    "name": "...",
    "description": "...",
    "parameters": {...}  # JSONSchema
}
```

每次调用模型时都会传入这些模式。

```python
from pydantic import BaseModel, Field


class GetWeather(BaseModel):
    """Get the current weather in a given location"""

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


llm_with_tools = llm.bind_tools([GetWeather])
```

```python
ai_msg = llm_with_tools.invoke(
    "what is the weather like in San Francisco",
)
ai_msg
```

```text
AIMessage(content='', additional_kwargs={'refusal': None}, response_metadata={'token_usage': {'completion_tokens': 17, 'prompt_tokens': 68, 'total_tokens': 85}, 'model_name': 'gpt-4o-2024-05-13', 'system_fingerprint': 'fp_3aa7262c27', 'finish_reason': 'tool_calls', 'logprobs': None}, id='run-1617c9b2-dda5-4120-996b-0333ed5992e2-0', tool_calls=[{'name': 'GetWeather', 'args': {'location': 'San Francisco, CA'}, 'id': 'call_o9udf3EVOWiV4Iupktpbpofk', 'type': 'tool_call'}], usage_metadata={'input_tokens': 68, 'output_tokens': 17, 'total_tokens': 85})
```

### 严格模式 {#strict-mode}

> [!INFO]
>
> **要求安装 `langchain-openai>=0.1.21`**


OpenAI 的工具定义支持 `strict` 参数。开启严格模式后，OpenAI 会约束模型生成的工具参数，使其符合工具的 JSON Schema。[了解详情](https://platform.openai.com/docs/guides/function-calling)。

如果没有传入 `strict`，`ChatOpenAI` 不会在请求中发送这个字段，由所用 API 决定默认行为：

- **Chat Completions**：默认关闭严格模式，模型会尽量遵循模式。
- **Responses API**：OpenAI 会尽可能将模式转换为符合严格模式的形式；如果无法转换，则回退到非严格的函数调用。

某些情况下，`ChatOpenAI` 会自动使用 [Responses API](#responses-api)。例如，从 `langchain-openai>=1.6.3` 起，调用 `gpt-6` 系列模型并传入工具时会自动切换到该 API。

要在任一 API 上明确启用严格模式，请传入 `strict=True`：

> [!NOTE]
>
> 如果设置 `strict=True`，工具定义也会通过验证，而且只接受 JSON Schema 的一个子集。要特别注意，模式不能包含可选参数（即具有默认值的参数）。
>
> 有关受支持的模式类型，请参阅[完整文档](https://developers.openai.com/api/docs/guides/structured-outputs#supported-schemas)。


```python
llm_with_tools = llm.bind_tools([GetWeather], strict=True)
ai_msg = llm_with_tools.invoke(
    "what is the weather like in San Francisco",
)
ai_msg
```

```text
AIMessage(content='', additional_kwargs={'tool_calls': [{'id': 'call_jUqhd8wzAIzInTJl72Rla8ht', 'function': {'arguments': '{"location":"San Francisco, CA"}', 'name': 'GetWeather'}, 'type': 'function'}], 'refusal': None}, response_metadata={'token_usage': {'completion_tokens': 17, 'prompt_tokens': 68, 'total_tokens': 85}, 'model_name': 'gpt-4o-2024-05-13', 'system_fingerprint': 'fp_3aa7262c27', 'finish_reason': 'tool_calls', 'logprobs': None}, id='run-5e3356a9-132d-4623-8e73-dd5a898cf4a6-0', tool_calls=[{'name': 'GetWeather', 'args': {'location': 'San Francisco, CA'}, 'id': 'call_jUqhd8wzAIzInTJl72Rla8ht', 'type': 'tool_call'}], usage_metadata={'input_tokens': 68, 'output_tokens': 17, 'total_tokens': 85})
```

<details>
<summary>关闭严格模式</summary>

即使没有设置 `strict`，有些模式在 Responses API 的默认行为下仍会被拒绝。例如，`pattern` 中使用正则表达式的前瞻断言（`(?=`、`(?!`）时，可能返回 HTTP `400`。要关闭提供商的严格模式，请显式传入 `strict=False`。对于使用 [`create_agent`](/docs/agents/) 构建的智能体，可以在[中间件](/docs/middleware/custom/#wrap-style-hooks)中设置：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call
from langchain_openai import ChatOpenAI

@wrap_model_call
def non_strict_tools(request, handler):
    if isinstance(request.model, ChatOpenAI):
        request = request.override(model_settings={**request.model_settings, "strict": False})
    return handler(request)

agent = create_agent(model, tools=tools, middleware=[non_strict_tools])
```

`isinstance` 检查只对 `ChatOpenAI` 实例应用这一覆盖，其他模型保持不变。这里定义的是同步中间件，只在 `invoke` 和 `stream` 中运行。如果智能体使用 `ainvoke` 或 `astream`，请改用 `async def`，并以 `await handler(request)` 调用处理器。

</details>

### 工具调用结果 {#tool-calls}

注意，AIMessage 有一个 `tool_calls` 属性。它使用与模型提供商无关的标准 ToolCall 格式。

```python
ai_msg.tool_calls
```

```text
[{'name': 'GetWeather',
  'args': {'location': 'San Francisco, CA'},
  'id': 'call_jUqhd8wzAIzInTJl72Rla8ht',
  'type': 'tool_call'}]
```

有关绑定工具和工具调用输出的更多信息，请参阅[工具调用](/oss/langchain/tools)文档。

### 异步工具 {#async-tools}

[异步工具调用](https://developers.openai.com/api/docs/guides/async-tool-calling)让模型发出工具调用后无需等待结果即可继续运行。通过 Responses API 使用 `ChatOpenAI` 时，可以向 `@tool` 传入 `extras={"async": True}` 来启用：

```python
from langchain.tools import tool

@tool(extras={"async": True})  # [!code highlight]
def lookup_price(sku: str) -> str:
    """Look up the price of a product."""
    return "1200"
```

> [!NOTE]
>
> 异步工具仅可通过 Responses API（`use_responses_api=True`）使用。`async` 标志随消息历史往返传递，以确保多轮对话中的提示词缓存前缀不变。


### 自定义工具 {#custom-tools}

> [!INFO]
>
> **要求安装 `langchain-openai>=0.3.29`**


[自定义工具](https://platform.openai.com/docs/guides/function-calling#custom-tools)可接受任意字符串作为输入，在字符串参数较长或较复杂时尤其有用。

```python
from langchain_openai import ChatOpenAI, custom_tool
from langchain.agents import create_agent


@custom_tool
def execute_code(code: str) -> str:
    """Execute python code."""
    return "27"


llm = ChatOpenAI(model="gpt-6.1-sol", use_responses_api=True)

agent = create_agent(llm, [execute_code])

input_message = {"role": "user", "content": "Use the tool to calculate 3^3."}
stream = agent.stream_events(
    {"messages": [input_message]},
    version="v3",
)
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

```text
================================ Human Message =================================

Use the tool to calculate 3^3.
================================== Ai Message ==================================

[{'id': 'rs_68b7336cb72081a080da70bf5e980e4e0d6082d28f91357a', 'summary': [], 'type': 'reasoning'}, {'call_id': 'call_qyKsJ4XlGRudbIJDrXVA2nQa', 'input': 'print(3**3)', 'name': 'execute_code', 'type': 'custom_tool_call', 'id': 'ctc_68b7336f718481a0b39584cd35fbaa5d0d6082d28f91357a', 'status': 'completed'}]
Tool Calls:
  execute_code (call_qyKsJ4XlGRudbIJDrXVA2nQa)
 Call ID: call_qyKsJ4XlGRudbIJDrXVA2nQa
  Args:
    __arg1: print(3**3)
================================= Tool Message =================================
Name: execute_code

[{'type': 'custom_tool_call_output', 'output': '27'}]
================================== Ai Message ==================================

[{'type': 'text', 'text': '27', 'annotations': [], 'id': 'msg_68b73371e9e081a0927f54f88f2cd7a20d6082d28f91357a'}]
```


<details>
<summary>上下文无关文法</summary>


OpenAI 支持为自定义工具输入指定 `lark` 或 `regex` 格式的[上下文无关文法](https://platform.openai.com/docs/guides/function-calling#context-free-grammars)。详情见 [OpenAI 文档](https://platform.openai.com/docs/guides/function-calling#context-free-grammars)。可以按下例将 `format` 参数传给 `@custom_tool`：

```python
from langchain_openai import ChatOpenAI, custom_tool
from langchain.agents import create_agent


grammar = """
start: expr
expr: term (SP ADD SP term)* -> add
| term
term: factor (SP MUL SP factor)* -> mul
| factor
factor: INT
SP: " "
ADD: "+"
MUL: "*"
%import common.INT
"""

format_ = {"type": "grammar", "syntax": "lark", "definition": grammar}


@custom_tool(format=format_)  # [!code highlight]
def do_math(input_string: str) -> str:
    """Do a mathematical operation."""
    return "27"


llm = ChatOpenAI(model="gpt-6.1-sol", use_responses_api=True)

agent = create_agent(llm, [do_math])

input_message = {"role": "user", "content": "Use the tool to calculate 3^3."}
stream = agent.stream_events(
    {"messages": [input_message]},
    version="v3",
)
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

```text
================================ Human Message =================================

Use the tool to calculate 3^3.
================================== Ai Message ==================================

[{'id': 'rs_68b733f066a48194a41001c0cc1081760811f11b6f4bae47', 'summary': [], 'type': 'reasoning'}, {'call_id': 'call_7hTYtlTj9NgWyw8AQGqETtV9', 'input': '3 * 3 * 3', 'name': 'do_math', 'type': 'custom_tool_call', 'id': 'ctc_68b733f3a0a08194968b8338d33ad89f0811f11b6f4bae47', 'status': 'completed'}]
Tool Calls:
  do_math (call_7hTYtlTj9NgWyw8AQGqETtV9)
 Call ID: call_7hTYtlTj9NgWyw8AQGqETtV9
  Args:
    __arg1: 3 * 3 * 3
================================= Tool Message =================================
Name: do_math

[{'type': 'custom_tool_call_output', 'output': '27'}]
================================== Ai Message ==================================

[{'type': 'text', 'text': '27', 'annotations': [], 'id': 'msg_68b733f4bb008194937130796372bd0f0811f11b6f4bae47'}]
```


</details>


---

## 结构化输出 {#structured-output}

OpenAI 支持原生[结构化输出](https://platform.openai.com/docs/guides/structured-outputs)，保证响应符合指定模式。

可以在单次模型调用中使用该功能，也可以为 LangChain [智能体](/oss/langchain/agents)指定[响应格式](/oss/langchain/structured-output)。示例如下。


<details>
<summary>单次模型调用</summary>


使用 [`with_structured_output`](/oss/langchain/models#structured-output) 方法生成结构化模型响应。指定 `method="json_schema"` 启用 OpenAI 的原生结构化输出，否则默认使用函数调用。

```python
from langchain_openai import ChatOpenAI
from pydantic import BaseModel, Field

llm = ChatOpenAI(model="gpt-6.1-sol")

class Movie(BaseModel):
    """A movie with details."""
    title: str = Field(description="The title of the movie")
    year: int = Field(description="The year the movie was released")
    director: str = Field(description="The director of the movie")
    rating: float = Field(description="The movie's rating out of 10")

structured_llm = llm.with_structured_output(Movie, method="json_schema")  # [!code highlight]
response = structured_llm.invoke("Provide details about the movie Inception")
response
```

```python
Movie(title='Inception', year=2010, director='Christopher Nolan', rating=8.8)
```


</details>



<details>
<summary>智能体响应格式</summary>


指定使用 [`ProviderStrategy`](/oss/langchain/structured-output) 的 `response_format`，让 OpenAI 在生成最终响应时使用结构化输出。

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
    model="openai:gpt-6.1-sol",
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


### 将结构化输出与工具调用搭配使用 {#structured-output-with-tool-calls}

OpenAI 的[结构化输出](https://platform.openai.com/docs/guides/structured-outputs)可以与工具调用同时使用。模型会生成工具调用，或返回符合所需模式的响应。见下例：

```python
from langchain_openai import ChatOpenAI
from pydantic import BaseModel


def get_weather(location: str) -> None:
    """Get weather at a location."""
    return "It's sunny."


class OutputSchema(BaseModel):
    """Schema for response."""

    answer: str
    justification: str


llm = ChatOpenAI(model="gpt-6.1-sol")

structured_llm = llm.bind_tools(
    [get_weather],
    response_format=OutputSchema,
    strict=True,
)

# Response contains tool calls:
tool_call_response = structured_llm.invoke("What is the weather in SF?")

# structured_response.additional_kwargs["parsed"] contains parsed output
structured_response = structured_llm.invoke(
    "What weighs more, a pound of feathers or a pound of gold?"
)
```

---

## Responses API {#responses-api}

> [!INFO]
>
> **要求安装 `langchain-openai>=0.3.9`**


OpenAI 的 [Responses](https://platform.openai.com/docs/guides/responses-vs-chat-completions) API 面向构建[智能体式](/oss/langchain/agents)应用。它提供网页搜索、文件搜索等一组[内置工具](https://platform.openai.com/docs/guides/tools?api-mode=responses)，还支持管理[对话状态](https://platform.openai.com/docs/guides/conversation-state?api-mode=responses)，让你不用在每条消息中重新传入此前内容即可继续对话，并可获取[推理过程](https://platform.openai.com/docs/guides/reasoning?api-mode=responses)的输出。

使用其中任一功能，或者在 `langchain-openai>=1.6.3` 中调用带工具的 `gpt-6` 系列模型时，[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 会路由到 Responses API。也可以在实例化 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 时指定 `use_responses_api=True`。

### 网页搜索 {#web-search}

与传入其他工具一样，向模型传入 `{"type": "web_search"}` 来触发网页搜索。

> [!TIP]
>
> **也可以把内置工具作为调用参数传入：**
>
> ```python
> llm.invoke("...", tools=[{"type": "web_search"}])
> ```
>


```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini")

tool = {"type": "web_search"}
llm_with_tools = llm.bind_tools([tool])

response = llm_with_tools.invoke("What was a positive news story from today?")
```

请注意，响应包含结构化[内容块](/oss/langchain/messages/#message-content)，其中有响应文本，以及引用来源的 OpenAI [注释](https://platform.openai.com/docs/guides/tools-web-search?api-mode=responses#output-and-citations)。输出消息还会包含各项工具调用的信息：

```python
response.content_blocks
```

```text
[{'type': 'server_tool_call',
  'name': 'web_search',
  'args': {'query': 'positive news stories today', 'type': 'search'},
  'id': 'ws_68cd6f8d72e4819591dab080f4b0c340080067ad5ea8144a'},
 {'type': 'server_tool_result',
  'tool_call_id': 'ws_68cd6f8d72e4819591dab080f4b0c340080067ad5ea8144a',
  'status': 'success'},
 {'type': 'text',
  'text': 'Here are some positive news stories from today...',
  'annotations': [{'end_index': 410,
    'start_index': 337,
    'title': 'Positive News | Real Stories. Real Positive Impact',
    'type': 'citation',
    'url': 'https://www.positivenews.press/?utm_source=openai'},
   {'end_index': 969,
    'start_index': 798,
    'title': "From Green Innovation to Community Triumphs: Uplifting US Stories Lighting Up September 2025 | That's Great News",
    'type': 'citation',
    'url': 'https://info.thatsgreatnews.com/from-green-innovation-to-community-triumphs-uplifting-us-stories-lighting-up-september-2025/?utm_source=openai'},
  'id': 'msg_68cd6f8e8d448195a807b89f483a1277080067ad5ea8144a'}]
```

> [!TIP]
>
> **若只想以字符串取得响应文本，可用 `response.text`。例如，流式输出响应文本：**
>
> ```python
> stream = llm_with_tools.stream_events("...", version="v3")
> for token in stream.text:
>     print(token, end="|")
> ```
>
> 详情请参阅[流式传输指南](/oss/langchain/streaming/)。
>


### 图像生成 {#image-generation}

> [!INFO]
>
> **要求安装 `langchain-openai>=0.3.19`**


与传入其他工具一样，向模型传入 `{"type": "image_generation"}` 来触发图像生成。

> [!TIP]
>
> 也可以把内置工具作为调用参数传入：
> ```python
> llm.invoke("...", tools=[{"type": "image_generation"}])
> ```


```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini")

tool = {"type": "image_generation", "quality": "low"}

llm_with_tools = llm.bind_tools([tool])

ai_message = llm_with_tools.invoke(
    "Draw a picture of a cute fuzzy cat with an umbrella"
)
```

```python
import base64

from IPython.display import Image

image = next(
    item for item in ai_message.content_blocks if item["type"] == "image"
)
Image(base64.b64decode(image["base64"]), width=200)
```

<p>
    <img src="/images/cat.png" alt="图像生成示例：猫" width="200" />
</p>

### 文件搜索 {#file-search}

和其他工具一样，传入[文件搜索工具](https://platform.openai.com/docs/guides/tools-file-search)即可执行文件搜索。你需要先填充 OpenAI 托管的向量存储，再在工具定义中包含它的 ID。详情见 [OpenAI 文档](https://platform.openai.com/docs/guides/tools-file-search)。

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5.4-mini",
    include=["file_search_call.results"],  # optionally include search results
)

openai_vector_store_ids = [
    "vs_...",  # your IDs here
]

tool = {
    "type": "file_search",
    "vector_store_ids": openai_vector_store_ids,
}
llm_with_tools = llm.bind_tools([tool])

response = llm_with_tools.invoke("What is deep research by OpenAI?")
print(response.text)
```

```text
Deep Research by OpenAI is...
```

和[网页搜索](#web-search)一样，响应会包含带引用的内容块：

```python
[block["type"] for block in response.content_blocks]
```

```python
['server_tool_call', 'server_tool_result', 'text']
```

```python
text_block = next(block for block in response.content_blocks if block["type"] == "text")

text_block["annotations"][:2]
```

```text
[{'type': 'citation',
  'title': 'deep_research_blog.pdf',
  'extras': {'file_id': 'file-3UzgX7jcC8Dt9ZAFzywg5k', 'index': 2712}},
 {'type': 'citation',
  'title': 'deep_research_blog.pdf',
  'extras': {'file_id': 'file-3UzgX7jcC8Dt9ZAFzywg5k', 'index': 2712}}]
```

也会包含内置工具调用的信息：

```python
response.content_blocks[0]
```

```text
{'type': 'server_tool_call',
 'name': 'file_search',
 'id': 'fs_68cd704c191c81959281b3b2ec6b139908f8f7fb31b1123c',
 'args': {'queries': ['deep research by OpenAI']}}
```

### 工具搜索 {#tool-search}

> [!INFO]
>
> 要求安装 `langchain-openai>=1.1.11`。


OpenAI 的[工具搜索](https://developers.openai.com/api/docs/guides/tools-tool-search/)允许模型按需搜索工具并将其加载到上下文中。OpenAI 将检索到的工具定义放在活动上下文末尾，以保留其[缓存](#prompt-caching)。

要启用工具搜索，请用 `@tool(extras={"defer_loading": True})` 标记工具，再将 OpenAI 的搜索工具加入可用工具列表。见下例。


<details>
<summary>服务端工具搜索</summary>


OpenAI 可以在可用工具中搜索，并在同一响应中返回已加载的工具，必要时同时附带工具调用。
```python
@tool(extras={"defer_loading": True})  # [!code highlight]
def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    return f"The weather in {location} is sunny and 72°F"

@tool(extras={"defer_loading": True})  # [!code highlight]
def get_recipe(query: str) -> None:
    """Get a recipe for chicken soup."""

model = ChatOpenAI(model="gpt-6.1-sol", use_responses_api=True)

agent = create_agent(
    model=model,
    tools=[
        get_weather,
        get_recipe,
        {"type": "tool_search"}  # [!code highlight]
    ],
)
input_message = {"role": "user", "content": "What's the weather in San Francisco?"}
result = agent.invoke({"messages": [input_message]})

for message in result["messages"]:
    message.pretty_print()
```
``` Result expandable
================================ Human Message =================================

What's the weather in San Francisco?
================================== Ai Message ==================================

[
  {
    "id": "tsc_0667642bae2ae6c70069ad6cb31f0c819c838b18b0e1cf1279",
    "arguments": {
      "paths": [
        "get_weather"
      ]
    },
    "execution": "server",
    "status": "completed",
    "type": "tool_search_call"
  },
  {
    "id": "tso_0667642bae2ae6c70069ad6cb339dc819c9bbc05cb432f347e",
    "execution": "server",
    "status": "completed",
    "tools": [
      {
        "name": "get_weather",
        "parameters": {
          "properties": {
            "location": {
              "type": "string"
            }
          },
          "required": [
            "location"
          ],
          "type": "object",
          "additionalProperties": false
        },
        "strict": true,
        "type": "function",
        "defer_loading": true,
        "description": "Get the current weather for a location."
      }
    ],
    "type": "tool_search_output"
  },
  {
    "arguments": "{\"location\":\"San Francisco\"}",
    "call_id": "call_nwy9NDI24fTe8qESIRqZGtYm",
    "name": "get_weather",
    "type": "function_call",
    "id": "fc_0667642bae2ae6c70069ad6cb37adc819cbc55cde85e111e32",
    "namespace": "get_weather",
    "status": "completed"
  }
]
Tool Calls:
  get_weather (call_nwy9NDI24fTe8qESIRqZGtYm)
 Call ID: call_nwy9NDI24fTe8qESIRqZGtYm
  Args:
    location: San Francisco
================================= Tool Message =================================
Name: get_weather

The weather in San Francisco is sunny and 72°F
================================== Ai Message ==================================

[
  {
    "type": "text",
    "text": "It\u2019s currently sunny and 72\u00b0F in San Francisco.",
    "annotations": [],
    "id": "msg_0667642bae2ae6c70069ad6cb4829c819c8e26bc7ccc68dcd7"
  }
]
```

</details>



<details>
<summary>客户端执行工具搜索</summary>

如果需要完全掌控搜索过程，可以在工具搜索定义中指定 `"execution": "client"`。模型会在响应中返回一个 `tool_search_call` 块，你可以提供包含工具定义的 `tool_search_output` 块予以回复。

下例展示如何通过[自定义中间件](/oss/langchain/middleware/custom)编排这一过程。示例实现了一个定义搜索逻辑的可调用对象。中间件包含：
1. 一个 `after_model` 钩子，检查 `tool_search_call` 块并调用该对象。
2. 一个用于[运行时工具注册](/oss/langchain/tools#dynamic-tool-selection)的 `wrap_tool_call` 钩子。

```python
@tool
def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    return f"The weather in {location} is sunny and 72°F"

# Implement a callable that returns a tool definition
def search_tools(goal: str) -> list[dict]:
    """Search for available tools to help answer the question."""
    # Arbitrary logic here
    return [
        {
            "type": "function",
            "defer_loading": True,
            **convert_to_openai_tool(get_weather)["function"],
        }
    ]

tool_search_schema = convert_to_openai_tool(search_tools, strict=True)
tool_search_config: dict = {
    "type": "tool_search",
    "execution": "client",
    "description": tool_search_schema["function"]["description"],
    "parameters": tool_search_schema["function"]["parameters"],
}

# Implement middleware to invoke the callable and register the tool.
class ClientToolSearchMiddleware(AgentMiddleware):

    @hook_config(can_jump_to=["model"])
    def after_model(self, state: AgentState, runtime: Any) -> dict[str, Any] | None:
        last_message = state["messages"][-1]
        if not isinstance(last_message, AIMessage):
            return None
        for block in last_message.content:
            if isinstance(block, dict) and block.get("type") == "tool_search_call":
                call_id = block.get("call_id")
                args = block.get("arguments", {})
                goal = args.get("goal", "") if isinstance(args, dict) else ""
                loaded_tools = search_tools(goal)
                tool_search_output = {
                    "type": "tool_search_output",
                    "execution": "client",
                    "call_id": call_id,
                    "status": "completed",
                    "tools": loaded_tools,
                }
                return {
                    "messages": [HumanMessage(content=[tool_search_output])],
                    "jump_to": "model",
                }
        return None

    def wrap_tool_call(
        self,
        request: ToolCallRequest,
        handler: Any,
    ) -> Any:
        if request.tool_call["name"] == "get_weather":
            return handler(request.override(tool=get_weather))
        return handler(request)

llm = ChatOpenAI(model="gpt-6.1-sol", use_responses_api=True)

agent = create_agent(
    model=llm,
    tools=[tool_search_config],
    middleware=[ClientToolSearchMiddleware()],
)

result = agent.invoke(
    {"messages": [HumanMessage("What's the weather in San Francisco?")]}
)

for message in result["messages"]:
    message.pretty_print()
```
``` Result expandable
================================ Human Message =================================

What's the weather in San Francisco?
================================== Ai Message ==================================

[
  {
    "id": "tsc_0311ca847e392d540069acdd40394c8196a99345e2992eb657",
    "arguments": {
      "goal": "Find available tool(s) or weather capability to get current weather for San Francisco."
    },
    "call_id": "call_EcvKsh3r9IamaBW4Zz9r7RiK",
    "execution": "client",
    "status": "completed",
    "type": "tool_search_call"
  }
]
================================ Human Message =================================

[
  {
    "type": "tool_search_output",
    "execution": "client",
    "call_id": "call_EcvKsh3r9IamaBW4Zz9r7RiK",
    "status": "completed",
    "tools": [
      {
        "type": "function",
        "defer_loading": true,
        "name": "get_weather",
        "description": "Get the current weather for a location.",
        "parameters": {
          "properties": {
            "location": {
              "type": "string"
            }
          },
          "required": [
            "location"
          ],
          "type": "object"
        }
      }
    ]
  }
]
================================== Ai Message ==================================

[
  {
    "arguments": "{\"location\":\"San Francisco\"}",
    "call_id": "call_wH09dZpqDoVtpeu7uBdvY91l",
    "name": "get_weather",
    "type": "function_call",
    "id": "fc_0311ca847e392d540069acdd41502881968b29d96840633746",
    "namespace": "get_weather",
    "status": "completed"
  }
]
Tool Calls:
  get_weather (call_wH09dZpqDoVtpeu7uBdvY91l)
 Call ID: call_wH09dZpqDoVtpeu7uBdvY91l
  Args:
    location: San Francisco
================================= Tool Message =================================
Name: get_weather

The weather in San Francisco is sunny and 72°F
================================== Ai Message ==================================

[
  {
    "type": "text",
    "text": "San Francisco is sunny and 72\u00b0F.",
    "annotations": [],
    "id": "msg_0311ca847e392d540069acdd420b648196a603306f5546fabd"
  }
]
```


</details>


如果不使用工具搜索，而想在对话到达特定位置时添加工具，请参阅[在对话中途添加工具](#add-tools-mid-conversation)。


### 计算机操作 {#computer-use}

[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 支持 `"computer-use-preview"` 模型，该模型专为内置的计算机操作工具设计。要启用它，请像传入其他工具一样传入[计算机操作工具](https://platform.openai.com/docs/guides/tools-computer-use)。

目前，计算机操作工具的输出出现在消息的 `content` 字段。要回复计算机操作工具调用，请构造 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)，在其 `additional_kwargs` 中加入 `{"type": "computer_call_output"}`。消息内容是一张截图。下面演示一个简单示例。

首先加载两张截图：

```python
import base64


def load_png_as_base64(file_path):
    with open(file_path, "rb") as image_file:
        encoded_string = base64.b64encode(image_file.read())
        return encoded_string.decode("utf-8")


screenshot_1_base64 = load_png_as_base64(
    "/path/to/screenshot_1.png"
)  # perhaps a screenshot of an application
screenshot_2_base64 = load_png_as_base64(
    "/path/to/screenshot_2.png"
)  # perhaps a screenshot of the Desktop
```

```python
from langchain_openai import ChatOpenAI

# Initialize model
llm = ChatOpenAI(model="computer-use-preview", truncation="auto")

# Bind computer-use tool
tool = {
    "type": "computer_use_preview",
    "display_width": 1024,
    "display_height": 768,
    "environment": "browser",
}
llm_with_tools = llm.bind_tools([tool])

# Construct input message
input_message = {
    "role": "user",
    "content": [
        {
            "type": "text",
            "text": (
                "Click the red X to close and reveal my Desktop. "
                "Proceed, no confirmation needed."
            ),
        },
        {
            "type": "input_image",
            "image_url": f"data:image/png;base64,{screenshot_1_base64}",
        },
    ],
}

# Invoke model
response = llm_with_tools.invoke(
    [input_message],
    reasoning={
        "generate_summary": "concise",
    },
)
```

响应会在 `content` 中包含一次计算机操作工具调用：

```python
response.content
```

```text
[{'id': 'rs_685da051742c81a1bb35ce46a9f3f53406b50b8696b0f590',
  'summary': [{'text': "Clicking red 'X' to show desktop",
    'type': 'summary_text'}],
  'type': 'reasoning'},
 {'id': 'cu_685da054302481a1b2cc43b56e0b381706b50b8696b0f590',
  'action': {'button': 'left', 'type': 'click', 'x': 14, 'y': 38},
  'call_id': 'call_zmQerFBh4PbBE8mQoQHkfkwy',
  'pending_safety_checks': [],
  'status': 'completed',
  'type': 'computer_call'}]
```

接着构造一个具备以下属性的 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)：

1. `tool_call_id` 与计算机调用的 `call_id` 一致。
2. `additional_kwargs` 中包含 `{"type": "computer_call_output"}`。
3. 内容是 `image_url` 或 `input_image` 输出块之一。格式见 [OpenAI 文档](https://platform.openai.com/docs/guides/tools-computer-use#5-repeat)。

```python
from langchain.messages import ToolMessage

tool_call_id = next(
    item["call_id"] for item in response.content if item["type"] == "computer_call"
)

tool_message = ToolMessage(
    content=[
        {
            "type": "input_image",
            "image_url": f"data:image/png;base64,{screenshot_2_base64}",
        }
    ],
    # content=f"data:image/png;base64,{screenshot_2_base64}",  # <-- also acceptable
    tool_call_id=tool_call_id,
    additional_kwargs={"type": "computer_call_output"},
)
```

现在可以带上消息历史再次调用模型：

```python
messages = [
    input_message,
    response,
    tool_message,
]

response_2 = llm_with_tools.invoke(
    messages,
    reasoning={
        "generate_summary": "concise",
    },
)
```

```python
response_2.text
```

```text
'VS Code has been closed, and the desktop is now visible.'
```

除了传回整个序列，也可以使用 [`previous_response_id`](#passing-previous_response_id)：

```python
previous_response_id = response.response_metadata["id"]

response_2 = llm_with_tools.invoke(
    [tool_message],
    previous_response_id=previous_response_id,
    reasoning={
        "generate_summary": "concise",
    },
)
```

```python
response_2.text
```

```text
'The VS Code window is closed, and the desktop is now visible. Let me know if you need any further assistance.'
```

### 代码解释器 {#code-interpreter}

OpenAI 提供[代码解释器](https://platform.openai.com/docs/guides/tools-code-interpreter)工具，支持在沙箱中生成和执行代码。

```python Example use
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5.4-mini",
    include=["code_interpreter_call.outputs"],  # optionally include outputs
)

llm_with_tools = llm.bind_tools(
    [
        {
            "type": "code_interpreter",
            # Create a new container
            "container": {"type": "auto"},
        }
    ]
)
response = llm_with_tools.invoke(
    "Write and run code to answer the question: what is 3^3?"
)
```

请注意，上述命令创建了一个新容器。也可以指定现有容器 ID：

```python
code_interpreter_calls = [
    item for item in response.content if item["type"] == "code_interpreter_call"
]
assert len(code_interpreter_calls) == 1
container_id = code_interpreter_calls[0]["extras"]["container_id"]  # [!code highlight]

llm_with_tools = llm.bind_tools(
    [
        {
            "type": "code_interpreter",
            # Use an existing container
            "container": container_id,  # [!code highlight]
        }
    ]
)
```

### 应用补丁 {#apply-patch}

> [!INFO]
>
> 要求安装 `langchain-openai>=1.3.0`。


OpenAI 的 [apply patch](https://developers.openai.com/api/docs/guides/tools-apply-patch) 工具支持使用统一差异格式创建、更新和删除文件。工具在客户端执行：模型提出文件操作，应用在本地将其应用，再返回结果，让模型继续运行。

与传入其他工具一样，向模型传入 `{"type": "apply_patch"}` 来启用它。无需输入模式，模型知道如何构造 `operation` 对象。

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-6.1-sol")

llm_with_tools = llm.bind_tools([{"type": "apply_patch"}])

response = llm_with_tools.invoke(
    "Create a new file named hello.txt containing the line: hello world"
)
```

模型返回一个或多个 `apply_patch_call` 内容块，每个块描述一项文件操作（`create_file`、`update_file` 或 `delete_file`）：

```python
apply_patch_calls = [
    block
    for block in response.content_blocks
    if block["type"] == "apply_patch_call"
]
```

```text
[{'type': 'apply_patch_call',
  'id': 'apply_patch_...',
  'call_id': 'call_...',
  'operation': {'type': 'create_file',
   'path': 'hello.txt',
   'diff': '+hello world\n'},
  'status': 'completed'}]
```

将各项操作应用到文件系统，再以同一 `call_id` 对应的 `apply_patch_call_output` 块回传结果。成功时将 `status` 设为 `"completed"`，否则设为 `"failed"`，并在 `output` 中写明原因，以便模型调整并重试：

```python
from langchain.messages import HumanMessage

call = apply_patch_calls[0]
# ... apply the operation to disk here ...

output_message = HumanMessage(
    content=[
        {
            "type": "apply_patch_call_output",
            "call_id": call["call_id"],
            "status": "completed",
            "output": f"Created {call['operation']['path']}",
        }
    ]
)

follow_up = llm_with_tools.invoke(
    [
        HumanMessage("Create a new file named hello.txt containing: hello world"),
        response,
        output_message,
    ]
)
```

> [!TIP]
>
> 也可以不传完整消息历史，而是传入 `previous_response_id`，借助 OpenAI 的有状态 API 继续对话。参见[管理对话状态](#managing-conversation-state)。


### 远程 MCP {#remote-mcp}

OpenAI 提供[远程 MCP](https://platform.openai.com/docs/guides/tools-remote-mcp) 工具，允许模型发起对 MCP 服务器的调用。

```python Example use
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini")

llm_with_tools = llm.bind_tools(
    [
        {
            "type": "mcp",
            "server_label": "deepwiki",
            "server_url": "https://mcp.deepwiki.com/mcp",
            "require_approval": "never",
        }
    ]
)
response = llm_with_tools.invoke(
    "What transport protocols does the 2025-03-26 version of the MCP "
    "spec (modelcontextprotocol/modelcontextprotocol) support?"
)
```


<details>
<summary>MCP 审批</summary>


在向远程 MCP 服务器共享数据之前，OpenAI 有时会请求审批。

在上例中，我们指定从不要求审批。也可以配置为总是请求审批，或只在使用特定工具时请求审批：

```python
llm_with_tools = llm.bind_tools(
    [
        {
            "type": "mcp",
            "server_label": "deepwiki",
            "server_url": "https://mcp.deepwiki.com/mcp",
            "require_approval": {
                "always": {
                    "tool_names": ["read_wiki_structure"]
                }
            }
        }
    ]
)
response = llm_with_tools.invoke(
    "What transport protocols does the 2025-03-26 version of the MCP "
    "spec (modelcontextprotocol/modelcontextprotocol) support?"
)
```

之后，响应可能包含类型为 `"mcp_approval_request"` 的内容块。

要提交审批，请将它组织成输入消息中的内容块：

```python
approval_message = {
    "role": "user",
    "content": [
        {
            "type": "mcp_approval_response",
            "approve": True,
            "approval_request_id": block["id"],
        }
        for block in response.content
        if block["type"] == "mcp_approval_request"
    ]
}

next_response = llm_with_tools.invoke(
    [approval_message],
    # continue existing thread
    previous_response_id=response.response_metadata["id"]
)
```


</details>


### 管理对话状态 {#managing-conversation-state}

可以使用 Responses API 管理[对话状态](https://platform.openai.com/docs/guides/conversation-state?api-mode=responses)。

#### 手动管理状态 {#manually-manage-state}

与其他对话模型一样，可以手动管理状态，也可以使用 [LangGraph](/oss/langgraph/quickstart)：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini", use_responses_api=True)

first_query = "Hi, I'm Bob."
messages = [{"role": "user", "content": first_query}]

response = llm.invoke(messages)
print(response.text)
```

```text
Hi Bob! Nice to meet you. How can I assist you today?
```

```python
second_query = "What is my name?"

messages.extend(
    [
        response,
        {"role": "user", "content": second_query},
    ]
)
second_response = llm.invoke(messages)
print(second_response.text)
```

```text
You mentioned that your name is Bob. How can I assist you further, Bob?
```

> [!TIP]
>
> **你可以使用 [LangGraph](/oss/langgraph/overview) 在多种后端管理对话线程，包括内存和 Postgres。参见[本教程](/oss/langgraph/quickstart)，了解如何开始。**
>


#### 传入 `previous_response_id` {#passing-previous_response_id}

使用 Responses API 时，LangChain 消息将在元数据中包含 `"id"` 字段。后续调用中传入此 ID 可延续对话。从计费角度看，这[等同于](https://platform.openai.com/docs/guides/conversation-state?api-mode=responses#openai-apis-for-conversation-state)手动传递消息。

```python
second_response = llm.invoke(
    "What is my name?",
    previous_response_id=response.id,  # [!code highlight]
)
print(second_response.text)
```

```text
Your name is Bob. How can I help you today, Bob?
```

ChatOpenAI 还可以根据消息序列的最后一个响应自动指定 `previous_response_id`：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5.4-mini",
    use_previous_response_id=True,  # [!code highlight]
)
```

如果设置 `use_previous_response_id=True`，请求负载将丢弃截至最近一次响应的输入消息，并用最新响应的 ID 设置 `previous_response_id`。

也就是说：

```python
llm.invoke(
    [
        HumanMessage("Hello"),
        AIMessage("Hi there!", id="resp_123"),
        HumanMessage("How are you?"),
    ]
)
```

等同于：

```python
llm.invoke([HumanMessage("How are you?")], previous_response_id="resp_123")
```

#### 管理上下文 {#context-management}

Responses API 支持自动[服务端上下文压缩](https://developers.openai.com/api/docs/guides/compaction)。当对话达到令牌阈值时会缩减其大小，使长时间交互成为可能：

```python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    model="gpt-6.1-sol",
    context_management=[  # [!code highlight]
        {"type": "compaction", "compact_threshold": 100_000}  # [!code highlight]
    ],  # [!code highlight]
)
```
启用后，`AIMessage` 响应可能包含具有 `"type": "compaction"` 的内容块。应在对话历史中保留这些块，可按[常规方式](/oss/langchain/short-term-memory)将其追加到消息序列。最近一条 `compaction` 之前的消息既可保留，也可丢弃以缩短延迟。

### 推理输出 {#reasoning-output}

部分 OpenAI 模型会生成单独的文本内容来说明推理过程。详情见 OpenAI 的[推理文档](https://platform.openai.com/docs/guides/reasoning?api-mode=responses)。

OpenAI 可以返回模型的推理摘要，但不公开原始推理令牌。要让 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 返回摘要，请指定 `reasoning` 参数。设置该参数后，[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 会自动路由至 Responses API。

```python
from langchain_openai import ChatOpenAI

reasoning = {
    "effort": "medium",  # 'low', 'medium', or 'high'
    "summary": "auto",  # 'detailed', 'auto', or None
}

llm = ChatOpenAI(model="gpt-5-nano", reasoning=reasoning)
response = llm.invoke("What is 3^3?")

# Output
response.text
```

```text
'3³ = 3 × 3 × 3 = 27.'
```

```python
# Reasoning
for block in response.content_blocks:
    if block["type"] == "reasoning":
        print(block["reasoning"])
```

```text
**Calculating the power of three**

The user is asking about 3 raised to the power of 3. That's a pretty simple calculation! I know that 3^3 equals 27, so I can say, "3 to the power of 3 equals 27." I might also include a quick explanation that it's 3 multiplied by itself three times: 3 × 3 × 3 = 27. So, the answer is definitely 27.
```

更简洁的等效写法是使用标准 [`reasoning_effort`](/oss/langchain/models#reasoning) 参数，它会被转换为 `reasoning.effort`，并添加 `summary: "auto"`：

```python
llm = ChatOpenAI(model="gpt-5-nano", reasoning_effort="medium")
```

> [!NOTE]
>
> 使用标准参数 `reasoning_effort` 需要安装 `langchain-openai>=1.4.1`。


### 在对话中途更改推理强度 {#changing-reasoning-effort-mid-conversation}

使用 [`configuration_update`](https://developers.openai.com/api/docs/guides/reasoning?api-mode=responses#change-reasoning-mid-conversation) 内容块，可以在不同轮次之间更改 `reasoning_effort`，无需更改请求级的 `reasoning_effort` 参数，从而保持提示词前缀可缓存。请将该块放入 `HumanMessage`：

```python
from langchain_openai import ChatOpenAI
from langchain.messages import HumanMessage

llm = ChatOpenAI(model="gpt-6-astra", use_responses_api=True, reasoning_effort="low")

first = llm.invoke("Hello")

# Raise reasoning effort from this message onward
response = llm.invoke(
    [
        "Hello",
        first,
        HumanMessage(
            [
                {"type": "configuration_update", "reasoning": {"effort": "high"}},  # [!code highlight]
                {"type": "text", "text": "How many distinct 5-card poker hands are a full house?"},
            ]
        ),
    ]
)
```

> [!TIP]
>
> **排查推理模型返回空响应的问题**
>
> 如果 `gpt-5-nano` 等推理模型返回空响应，很可能是令牌上限过低。模型会使用令牌进行内部推理，可能没有余量生成最终输出。
>
> 确保将 `max_tokens` 设为 `None`，或调高此值，为推理和生成输出提供足够的令牌。


### 在对话中途添加工具 {#add-tools-mid-conversation}

> [!NOTE]
>
> `additional_tools` 要求安装 `langchain-openai>=1.6.5`。


使用 [`additional_tools`](https://developers.openai.com/api/docs/guides/tools-tool-search#add-tools-at-a-specific-point-in-the-input) 内容块，可从对话中的某一位置开始开放工具。当应用在[工具搜索](#tool-search)流程之外加载工具时，这种做法很实用。将该块放入 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)：

```python
from langchain.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-6-astra", use_responses_api=True)

response = llm.invoke(
    [
        HumanMessage("What time is it?"),
        SystemMessage(
            [
                {
                    "type": "additional_tools",  # [!code highlight]
                    "role": "developer",  # [!code highlight]
                    "tools": [
                        {
                            "type": "function",
                            "name": "get_time",
                            "description": "Get the current time.",
                            "parameters": {"type": "object", "properties": {}},
                        }
                    ],
                },
            ]
        ),
    ]
)
```

该块需要 Responses API，请设置 `use_responses_api=True`。如果使用 Chat Completions，或将它放入非 `SystemMessage` 消息中，ChatOpenAI 会抛出 `ValueError`。也可以将其包含在 `non_standard` 块中，`content_blocks` 即采用这种格式返回。

---

## 微调 {#fine-tuning}

传入对应的 `modelName` 参数，就可以调用微调后的 OpenAI 模型。

通常采用 `ft:{OPENAI_MODEL_NAME}:{ORG_NAME}::{MODEL_ID}` 的形式。例如：

```python
fine_tuned_model = ChatOpenAI(
    temperature=0, model_name="ft:gpt-3.5-turbo-0613:langchain::7qTVM5AR"
)

fine_tuned_model.invoke(messages)
```

```text
AIMessage(content="J'adore la programmation.", additional_kwargs={'refusal': None}, response_metadata={'token_usage': {'completion_tokens': 8, 'prompt_tokens': 31, 'total_tokens': 39}, 'model_name': 'ft:gpt-3.5-turbo-0613:langchain::7qTVM5AR', 'system_fingerprint': None, 'finish_reason': 'stop', 'logprobs': None}, id='run-0f39b30e-c56e-4f3b-af99-5c948c984146-0', usage_metadata={'input_tokens': 31, 'output_tokens': 8, 'total_tokens': 39})
```

---

## 多模态输入（图像、PDF、音频） {#multimodal-inputs-images-pdfs-audio}

OpenAI 的部分模型支持多模态输入，可以传入图像、PDF 或音频。有关在 LangChain 中的具体用法，请参阅[多模态输入](/oss/langchain/messages#multimodal)文档。

可在 [OpenAI 文档](https://platform.openai.com/docs/models)中查看支持各种模态的模型列表。

对于所有模态，LangChain 同时支持跨提供商的标准格式和 OpenAI 原生的内容块格式。

若要将多模态数据传给 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI)，可创建包含数据的[内容块](/oss/langchain/messages/)，再将它放入消息。例如：

```python
message = {
    "role": "user",
    "content": [
        {
            "type": "text",
            # Update prompt as desired
            "text": "Describe the (image / PDF / audio...)",
        },
        content_block,  # [!code highlight]
    ],
}
```

内容块示例如下。


<details>
<summary>图像</summary>


请参阅[多模态消息指南](/oss/langchain/messages#multimodal)中的示例。

```python URLs
# LangChain format
content_block = {
    "type": "image",
    "url": url_string,
}

# OpenAI Chat Completions format
content_block = {
    "type": "image_url",
    "image_url": {"url": url_string},
}
```

```python In-line base64 data
# LangChain format
content_block = {
    "type": "image",
    "base64": base64_string,
    "mime_type": "image/jpeg",
}

# OpenAI Chat Completions format
content_block = {
    "type": "image_url",
    "image_url": {
        "url": f"data:image/jpeg;base64,{base64_string}",
    },
}
```

</details>



<details>
<summary>PDF 文件</summary>


注意：OpenAI 要求为 PDF 输入指定文件名。使用 LangChain 格式时，请包含 `filename` 键。

了解更多有关[多模态消息中的 OpenAI 文件名](/oss/langchain/messages#multimodal)的信息。

请参阅 [PDF 文档用法指南](/oss/langchain/messages#multimodal)中的示例。

```python In-line base64 data
# LangChain format
content_block = {
    "type": "file",
    "base64": base64_string,
    "mime_type": "application/pdf",
    "filename": "my-file.pdf",  # [!code highlight]
}

# OpenAI Chat Completions format
content_block = {
    "type": "file",
    "file": {
        "filename": "my-file.pdf",
        "file_data": f"data:application/pdf;base64,{base64_string}",
    }
}
```

</details>



<details>
<summary>音频</summary>


参阅[受支持的模型](https://platform.openai.com/docs/models)，例如 `"gpt-4o-audio-preview"`。

请参阅[音频用法指南](/oss/langchain/messages#multimodal)中的示例。

```python In-line base64 data
# LangChain format
content_block = {
    "type": "audio",
    "mime_type": "audio/wav",  # or appropriate mime-type
    "base64": base64_string,
}

# OpenAI Chat Completions format
content_block = {
    "type": "input_audio",
    "input_audio": {"data": base64_string, "format": "wav"},
}
```

</details>


---

## 预测输出 {#predicted-output}

> [!INFO]
>
> **要求安装 `langchain-openai>=0.2.6`**


部分 OpenAI 模型（例如 `gpt-4o` 和 `gpt-4o-mini` 系列）支持[预测输出](https://platform.openai.com/docs/guides/latency-optimization#use-predicted-outputs)。可以预先传入大语言模型预期输出的已知部分，从而缩短延迟。这适用于编辑文本或代码等场景，模型输出中通常只有一小部分发生变化。

下面是一个示例：

```python
code = """
/// <summary>
/// Represents a user with a first name, last name, and username.
/// </summary>
public class User
{
    /// <summary>
    /// Gets or sets the user's first name.
    /// </summary>
    public string FirstName { get; set; }

    /// <summary>
    /// Gets or sets the user's last name.
    /// </summary>
    public string LastName { get; set; }

    /// <summary>
    /// Gets or sets the user's username.
    /// </summary>
    public string Username { get; set; }
}
"""

llm = ChatOpenAI(model="gpt-6.1-sol")
query = (
    "Replace the Username property with an Email property. "
    "Respond only with code, and with no markdown formatting."
)
response = llm.invoke(
    [{"role": "user", "content": query}, {"role": "user", "content": code}],
    prediction={"type": "content", "content": code},
)
print(response.content)
print(response.response_metadata)
```

```python
/// <summary>
/// Represents a user with a first name, last name, and email.
/// </summary>
public class User
{
    /// <summary>
    /// Gets or sets the user's first name.
    /// </summary>
    public string FirstName { get; set; }

    /// <summary>
    /// Gets or sets the user's last name.
    /// </summary>
    public string LastName { get; set; }

    /// <summary>
    /// Gets or sets the user's email.
    /// </summary>
    public string Email { get; set; }
}
{'token_usage': {'completion_tokens': 226, 'prompt_tokens': 166, 'total_tokens': 392, 'completion_tokens_details': {'accepted_prediction_tokens': 49, 'audio_tokens': None, 'reasoning_tokens': 0, 'rejected_prediction_tokens': 107}, 'prompt_tokens_details': {'audio_tokens': None, 'cached_tokens': 0}}, 'model_name': 'gpt-4o-2024-08-06', 'system_fingerprint': 'fp_45cf54deae', 'finish_reason': 'stop', 'logprobs': None}
```

> [!NOTE]
>
> 预测内容会按额外令牌计费。在缩短延迟的同时，可能增加用量和费用。


## 音频生成（预览） {#audio-generation-preview}

> [!INFO]
>
> 要求安装 `langchain-openai>=0.2.3`。


OpenAI 推出的[音频生成功能](https://platform.openai.com/docs/guides/audio?audio-generation-quickstart-example=audio-out)允许 `gpt-4o-audio-preview` 模型接收和返回音频。

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-4o-audio-preview",
    temperature=0,
    model_kwargs={
        "modalities": ["text", "audio"],
        "audio": {"voice": "alloy", "format": "wav"},
    },
)

output_message = llm.invoke(
    [
        ("human", "Are you made by OpenAI? Just answer yes or no"),
    ]
)
```

`output_message.additional_kwargs['audio']` 将包含如下字典：

```python
{
    'data': '<audio data b64-encoded',
    'expires_at': 1729268602,
    'id': 'audio_67127d6a44348190af62c1530ef0955a',
    'transcript': 'Yes.'
}
```

格式与传入 `model_kwargs['audio']['format']` 的值一致。

也可以在到达 OpenAI 的 `expires_at` 时间之前，将这条携带音频数据的消息作为消息历史的一部分传回模型。

> [!NOTE]
>
> **输出音频存储在 `AIMessage.additional_kwargs` 的 `audio` 键中，但输入内容块位于 `HumanMessage.content` 列表中，类型和键都为 `input_audio`。**
>
> 更多信息见 OpenAI 的[音频文档](https://platform.openai.com/docs/guides/audio)。


```python
history = [
    ("human", "Are you made by OpenAI? Just answer yes or no"),
    output_message,
    ("human", "And what is your name? Just give your name."),
]
second_output_message = llm.invoke(history)
```

---

## 提示词缓存 {#prompt-caching}

OpenAI 的[提示词缓存](https://platform.openai.com/docs/guides/prompt-caching)会自动缓存超过 1024 个令牌的提示词，以降低成本并加快响应。所有较新的模型（`gpt-4o` 及之后）都已启用此功能。

### 手动设置缓存 {#manual-caching}

可以使用 `prompt_cache_key` 参数影响 OpenAI 的缓存行为，提高缓存命中率：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-6.1-sol")

# Use a cache key for repeated prompts
messages = [
    {"role": "system", "content": "You are a helpful assistant that translates English to French."},
    {"role": "user", "content": "I love programming."},
]

response = llm.invoke(
    messages,
    prompt_cache_key="translation-assistant-v1"
)

# Check cache usage
cache_read_tokens = response.usage_metadata.input_token_details.cache_read
print(f"Cached tokens used: {cache_read_tokens}")
```

> [!WARNING]
>
> 缓存命中要求提示词前缀完全一致。


### 缓存键策略 {#cache-key-strategies}

可根据应用需求使用不同的缓存键策略：

```python
# Static cache keys for consistent prompt templates
customer_response = llm.invoke(
    messages,
    prompt_cache_key="customer-support-v1"
)

support_response = llm.invoke(
    messages,
    prompt_cache_key="internal-support-v1"
)

# Dynamic cache keys based on context
user_type = "premium"
cache_key = f"assistant-{user_type}-v1"
response = llm.invoke(messages, prompt_cache_key=cache_key)
```

### 模型级缓存 {#model-level-caching}

也可以通过 `model_kwargs` 在模型级别设置默认缓存键：

```python
llm = ChatOpenAI(
    model="gpt-5.4-mini",
    model_kwargs={"prompt_cache_key": "default-cache-v1"}
)

# Uses default cache key
response1 = llm.invoke(messages)

# Override with specific cache key
response2 = llm.invoke(messages, prompt_cache_key="override-cache-v1")
```

### 使用断点显式缓存 {#explicit-caching-with-breakpoints}

> [!NOTE]
>
> 要求安装 `langchain-openai>=1.3.5`。Chat Completions API 和 [Responses API](/oss/python/integrations/chat/openai#responses-api) 均支持此功能。


OpenAI 支持[显式提示词缓存断点](https://developers.openai.com/api/docs/guides/prompt-caching#prompt-cache-breakpoints)，可以指定特定内容块为缓存边界。这让你能细致控制要缓存的提示词部分，不必只依靠自动前缀缓存。

要将某个内容块标记为缓存断点，请向该块添加 `"prompt_cache_breakpoint": {"mode": "explicit"}`。显式断点要求使用 GPT-5.6 或更新的模型系列。


<details>
<summary>Chat Completions</summary>

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5.6-sol",
    prompt_cache_options={"mode": "explicit"},
)

messages = [
    {
        "role": "system",
        "content": [
            {
                "type": "text",
                "text": (
                    "You are a helpful assistant with access to a large knowledge base."
                ),
                "prompt_cache_breakpoint": {"mode": "explicit"},  # [!code highlight]
            }
        ],
    },
    {"role": "user", "content": "Summarize the key points."},
]

response = llm.invoke(messages, prompt_cache_key="docs-breakpoint-v1")
```

<Card title="查看示例追踪" icon="chart-line" href="https://smith.langchain.com/public/88f69470-7508-462a-b6ea-8c615f85825e/r" arrow horizontal>
  打开此示例在 LangSmith 中的公开运行记录。
</Card>

</details>


<details>
<summary>Responses API</summary>

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5.6-sol",
    use_responses_api=True,
    prompt_cache_options={"mode": "explicit"},
)

messages = [
    {
        "role": "system",
        "content": [
            {
                "type": "text",
                "text": (
                    "You are a helpful assistant with access to a large knowledge base."
                ),
                "prompt_cache_breakpoint": {"mode": "explicit"},  # [!code highlight]
            }
        ],
    },
    {"role": "user", "content": "Summarize the key points."},
]

response = llm.invoke(messages, prompt_cache_key="docs-breakpoint-v1")
```

<Card title="查看示例追踪" icon="chart-line" href="https://smith.langchain.com/public/9d34cb00-8b64-483f-9df3-05d825919779/r" arrow horizontal>
  打开此示例在 LangSmith 中的公开运行记录。
</Card>

</details>


文本、图像和文件内容块都支持断点。如果想保持 LangChain 内容块的结构简洁，也可以把 `prompt_cache_breakpoint` 放进 `extras` 字典中：

```python
content_block = {
    "type": "text",
    "text": "Long system prompt...",
    "extras": {"prompt_cache_breakpoint": {"mode": "explicit"}},
}
```

<Card title="查看示例追踪" icon="chart-line" href="https://smith.langchain.com/public/c11d0016-51a7-4f34-85bc-56ad0580134e/r" arrow horizontal>
  打开此示例在 LangSmith 中的公开运行记录。
</Card>

### 请求级缓存选项 {#request-level-cache-options}

> [!NOTE]
>
> 要求安装 `langchain-openai>=1.3.5`。`prompt_cache_options` 适用于 GPT-5.6 及更新的模型系列。


可通过模型级或单次调用的 `prompt_cache_options` 参数传入请求级的提示词缓存选项：

- **`mode`**：可设为 `"implicit"`（默认）或 `"explicit"`。使用 `"implicit"` 时，OpenAI 会在最新消息上设置一个缓存断点，并同时使用你指定的显式断点。使用 `"explicit"` 时，只用你的断点来读写缓存。若请求没有显式断点，就不使用提示词缓存。
- **`ttl`**：该请求写入的断点在缓存中的最短保留时间。仅支持 `"30m"`，也是默认值。

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-5.6-sol",
    prompt_cache_options={"mode": "explicit", "ttl": "30m"},
)

messages = [{"role": "user", "content": "Hello"}]

# Override per request
response = llm.invoke(
    messages,
    prompt_cache_options={"mode": "implicit"},
)
```

<Card title="查看示例追踪" icon="chart-line" href="https://smith.langchain.com/public/a473bd99-7ae7-4133-88e4-5c6e1562c128/r" arrow horizontal>
  打开此示例在 LangSmith 中的公开运行记录。
</Card>

对于 GPT-5.6 之前的模型，请改用 `prompt_cache_retention`（`"in_memory"` 或 `"24h"`）。该字段独立于 `prompt_cache_options`，在 GPT-5.6 和后续系列中已弃用。

### 写入缓存的令牌 {#cache-write-tokens}

当 OpenAI 向提示词缓存写入新内容时，会在响应中报告 `cache_write_tokens`。ChatOpenAI 将它公开为 `input_token_details` 中的 `cache_creation`：

```python
response = llm.invoke(messages)

cache_read = response.usage_metadata["input_token_details"].get("cache_read")
cache_creation = response.usage_metadata["input_token_details"].get("cache_creation")
print(f"Cache read tokens:     {cache_read}")
print(f"Cache creation tokens: {cache_creation}")
```

<Card title="查看示例追踪" icon="chart-line" href="https://smith.langchain.com/public/39027941-37f9-47bb-ad72-bb4980db6bf6/r" arrow horizontal>
  打开此示例在 LangSmith 中的公开运行记录。
</Card>

使用 `"priority"` 和 `"flex"` 服务层级时，这些键会以层级名称为前缀，例如 `"priority_cache_read"` 和 `"priority_cache_creation"`。

---

## Flex 处理 {#flex-processing}

OpenAI 提供多个[服务层级](https://platform.openai.com/docs/guides/flex-processing)。Flex 层级价格更低，但处理时间可能更长，资源也不一定始终可用。它最适合模型测试、数据增强或可异步运行的作业等非关键任务。

若要使用，初始化模型时设置 `service_tier="flex"`：

```python
llm = ChatOpenAI(model="o4-mini", service_tier="flex")
```

请注意，这项功能仍处于测试阶段，仅部分模型可用。详情见 [OpenAI 文档](https://platform.openai.com/docs/guides/flex-processing)。

---

## API 参考 {#api-reference}

有关全部功能和配置选项，请参阅 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 的 API 参考。
