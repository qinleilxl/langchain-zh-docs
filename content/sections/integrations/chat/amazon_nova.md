---
title: "ChatAmazonNova integration"
titleZh: "ChatAmazonNova 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/amazon_nova"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatAmazonNova 聊天模型。"
integration:
  name: ChatAmazonNova
  pypi: langchain-amazon-nova
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
---

# ChatAmazonNova 集成

本文简要介绍 Amazon Nova [聊天模型](/oss/langchain/models)的入门用法。Amazon Nova 模型与 OpenAI 兼容。将 OpenAI SDK 指向 Nova 端点即可使用 LangChain 的标准接口。Amazon Nova API 提供免费额度，并设有速率限制。

如果生产部署需要更高吞吐量及企业级功能，可以考虑通过 [Amazon Bedrock](/oss/integrations/chat/bedrock) 使用 Amazon Nova 模型。

有关 Amazon Nova 模型、功能及 API 的详细信息，请参阅 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。

> [!TIP]
>
> **API 参考**
>
> 有关 [`ChatAmazonNova`](https://reference.langchain.com/python/langchain-amazon-nova/chat_models/ChatAmazonNova) 的所有功能和配置选项，请参阅 [`ChatAmazonNova`](https://reference.langchain.com/python/langchain-amazon-nova/chat_models/ChatAmazonNova) 的 API 参考。
>
> Amazon Nova 各模型的详细信息与功能见 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatAmazonNova`](https://reference.langchain.com/python/langchain-amazon-nova/chat_models/ChatAmazonNova) | [`langchain-amazon-nova`](https://reference.langchain.com/python/langchain-amazon-nova) | 测试版 | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-amazon-nova?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-amazon-nova?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | 因模型而异 | ❌ | 因模型而异（Nova 2） | ✅ | ✅ | ✅ | ❌ |

## 配置 {#setup}

要访问 Amazon Nova 模型，请[获取 API 凭据](https://nova.amazon.com/dev)，并安装 [`langchain-amazon-nova`](https://reference.langchain.com/python/langchain-amazon-nova) 集成包。

### 安装 {#installation}

```bash pip
pip install -U langchain-amazon-nova
```
```bash uv
uv add langchain-amazon-nova
```

### 凭据 {#credentials}

将 Nova API 凭据设为环境变量：

```python
import getpass
import os

if "NOVA_API_KEY" not in os.environ:
    os.environ["NOVA_API_KEY"] = getpass.getpass("Enter your Nova API key: ")

if "NOVA_BASE_URL" not in os.environ:
    os.environ["NOVA_BASE_URL"] = getpass.getpass("Enter your Nova base URL: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain_amazon_nova import ChatAmazonNova

model = ChatAmazonNova(
    model="nova-2-lite-v1",
    temperature=0.7,
    max_tokens=2048,
    timeout=None,
    max_retries=2,
    # other params...
)
```

> [!INFO]
>
> 完整的支持参数和说明见 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。


## 调用 {#invocation}

```python
messages = [
    (
        "system",
        "You are a helpful assistant that translates English to French. Translate the user sentence.",
    ),
    ("user", "I love programming."),
]
ai_msg = model.invoke(messages)
ai_msg
```

```text
AIMessage(content="J'adore la programmation.", response_metadata={'model': 'nova-2-lite-v1', 'finish_reason': 'stop'}, id='run-12345678-1234-1234-1234-123456789abc', usage_metadata={'input_tokens': 29, 'output_tokens': 8, 'total_tokens': 37})
```

```python
print(ai_msg.content)
```

```text
J'adore la programmation.
```

## 内容块 {#content-blocks}

Amazon Nova 消息可以包含单个字符串或一组内容块。可通过 `content_blocks` 属性读取标准化内容块：

```python
ai_msg.content_blocks
```

`content_blocks` 以跨模型提供商一致的标准格式呈现内容。详情见[内容块](/oss/langchain/messages#standard-content-blocks)。

## 流式输出 {#streaming}

Amazon Nova 支持逐令牌流式输出，可以实时接收生成的回复：

```python
stream = model.stream_events(messages, version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

```text
J'adore la programmation.
```

### 异步流式输出 {#async-streaming}

在异步应用中使用 `astream_events`：

```python
import asyncio

async def main():
    stream = await model.astream_events(messages, version="v3")
    async for token in stream.text:
        print(token, end="", flush=True)

asyncio.run(main())
```

## 工具调用 {#tool-calling}

Amazon Nova 的兼容模型支持工具调用（函数调用）。可查看 LangChain 的模型能力配置，确认特定模型是否支持工具调用。

> [!INFO]
>
> Amazon Nova 工具调用的实现及可用参数见[工具调用文档](https://nova.amazon.com/dev/documentation)。


### 工具的基本用法 {#basic-tool-usage}

可以使用 Pydantic 模型或 LangChain 的 [`@tool`](https://reference.langchain.com/python/langchain-core/tools/convert/tool) 装饰器将工具绑定到模型：

```python
from pydantic import BaseModel, Field

class GetWeather(BaseModel):
    """Get the weather for a location."""

    location: str = Field(description="City name")

model_with_tools = model.bind_tools([GetWeather])
response = model_with_tools.invoke("What's the weather in Paris?")
print(response.tool_calls)
```

```text
[{'name': 'GetWeather', 'args': {'location': 'Paris'}, 'id': 'call_abc123', 'type': 'tool_call'}]
```

也可以通过 `tool_calls` 属性直接读取标准格式的工具调用：

```python
response.tool_calls
```

```text
[{'name': 'GetWeather',
  'args': {'location': 'Paris'},
  'id': 'call_abc123',
  'type': 'tool_call'}]
```

### 使用 LangChain 工具 {#using-langchain-tools}

也可使用标准的 LangChain 工具：

```python
from langchain.tools import tool

@tool
def get_weather(location: str) -> str:
    """Get the weather for a location."""
    return f"Weather in {location}: Sunny, 72°F"

model_with_tools = model.bind_tools([get_weather])
response = model_with_tools.invoke("What's the weather in San Francisco?")
```

### 控制工具选择 {#controlling-tool-choice}

可以通过 `tool_choice` 参数控制 Amazon Nova 模型何时调用工具：

```python
# Model decides whether to call tools (default)
model_auto = model.bind_tools([get_weather], tool_choice="auto")

# Model must call a tool
model_required = model.bind_tools([get_weather], tool_choice="required")

# Model cannot call tools
model_none = model.bind_tools([get_weather], tool_choice="none")
```

> [!WARNING]
>
> **Nova 支持的 tool_choice 值**
>
> Amazon Nova 支持的 `tool_choice` 值包括 `"auto"`、`"required"` 和 `"none"`。与部分提供商不同，Nova 不支持 `tool_choice="any"`，也不支持用具体的工具名称作为该参数的值。


需要模型始终使用工具时，例如生成结构化输出，可设为 `tool_choice="required"`。


## 系统工具 {#system-tools}

Amazon Nova 提供扩展模型能力的内置系统工具。可在初始化模型或发起调用时传入这些工具。

### 可用的系统工具 {#available-system-tools}

Amazon Nova 支持下列内置工具：

#### 网页搜索溯源（nova_grounding） {#web-grounding-nova_grounding}

搜索溯源工具让模型可以搜索网页，以外部来源的实时信息作为回复依据。

```python
from langchain_amazon_nova import ChatAmazonNova

model_with_grounding = ChatAmazonNova(
    model="nova-2-lite-v1",
    system_tools=["nova_grounding"],
)

response = model_with_grounding.invoke("What are the latest developments in AI?")
```

该工具会自动搜索相关信息，并在回复中附上引用来源。

#### 代码解释器（nova_code_interpreter） {#code-interpreter-nova_code_interpreter}

代码解释器让模型可以在沙箱环境中编写和运行 Python 代码，适用于数学计算、数据分析及代码生成等任务。

```python
from langchain_amazon_nova import ChatAmazonNova

model_with_code = ChatAmazonNova(
    model="nova-2-lite-v1",
    system_tools=["nova_code_interpreter"],
)

response = model_with_code.invoke("Calculate the fibonacci sequence up to the 10th number")
```

代码解释器在隔离环境中执行代码，并同时返回代码及其输出。

### 组合系统工具 {#combining-system-tools}

可以同时启用多个系统工具：

```python
from langchain_amazon_nova import ChatAmazonNova

model_with_tools = ChatAmazonNova(
    model="nova-2-lite-v1",
    system_tools=["nova_grounding", "nova_code_interpreter"],
)

response = model_with_tools.invoke(
    "Search for the current price of Bitcoin and calculate its 7-day moving average"
)
```

模型会根据查询自动决定使用哪些工具。

### 调用时传入系统工具 {#system-tools-as-invocation-parameters}

也可以在调用时指定系统工具，无需在初始化时固定：

```python
from langchain_amazon_nova import ChatAmazonNova

model = ChatAmazonNova(model="nova-2-lite-v1")

# Enable grounding for this specific call
response = model.invoke(
    "What's the weather today?",
    system_tools=["nova_grounding"]
)
```

同一模型实例需要为不同查询使用不同系统工具时，可以采用此方式。

> [!INFO]
>
> **工具输出及引用来源**
>
> 使用系统工具时，模型的回复包含：
> - 主要文本回复
> - 引用或参考来源（网页搜索溯源工具）
> - 代码执行结果（代码解释器）
>
> 这些输出包含在消息的 `response_metadata` 中，可用于显示来源或调试。


系统工具、参数及能力的完整说明见 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。

## 结构化输出 {#structured-output}

Amazon Nova 支持通过 `with_structured_output()` 方法生成结构化输出。可使用 Pydantic 模型或 JSON Schema 来指定大语言模型的回复格式。

### Pydantic 基本用法 {#basic-usage-with-pydantic}

可使用 Pydantic 模型，将大语言模型的回复约束为指定结构：

```python
from pydantic import BaseModel, Field
from langchain_amazon_nova import ChatAmazonNova

class Person(BaseModel):
    """Information about a person."""
    name: str = Field(description="The person's name")
    age: int = Field(description="The person's age")

model = ChatAmazonNova(model="nova-pro-v1")
structured_model = model.with_structured_output(Person)

result = structured_model.invoke("John is 30 years old")
print(result)
```

```output
Person(name='John', age=30)
```

### 支持 JSON Schema {#json-schema-support}

也可以直接传入 JSON Schema：

```python
json_schema = {
    "type": "object",
    "properties": {
        "name": {"type": "string"},
        "age": {"type": "integer"}
    },
    "required": ["name", "age"]
}

structured_model = model.with_structured_output(json_schema)
result = structured_model.invoke("Sarah is 28 years old")
print(result)
```

```output
{'name': 'Sarah', 'age': 28}
```

### 流式结构化输出 {#streaming-structured-output}

结构化输出支持流式调用。收到完整回复后才返回解析后的对象：

```python
from pydantic import BaseModel, Field

class Person(BaseModel):
    """Information about a person."""
    name: str = Field(description="The person's name")
    age: int = Field(description="The person's age")

structured_model = model.with_structured_output(Person)

for chunk in structured_model.stream("Michael is 35 years old"):
    print(chunk)
```

```output
Person(name='Michael', age=35)
```

### 读取原始消息 {#accessing-raw-messages}

通过 `include_raw` 参数，可以同时获取解析后的输出及原始 AIMessage：

```python
structured_model = model.with_structured_output(Person, include_raw=True)
result = structured_model.invoke("John is 30 years old")

print(f"Parsed: {result['parsed']}")
print(f"Raw message: {result['raw']}")
```

```output
Parsed: Person(name='John', age=30)
Raw message: AIMessage(content='', additional_kwargs={'tool_calls': [...]}, ...)
```

在调试、读取元数据或处理解析可能失败的边界情况时，这一选项很有用。

### 嵌套及复杂模式 {#nested-and-complex-schemas}

可以用嵌套的 Pydantic 模型定义复杂的数据结构：

```python
from pydantic import BaseModel, Field
from typing import List

class Address(BaseModel):
    """A physical address."""
    street: str
    city: str
    country: str

class Person(BaseModel):
    """Information about a person."""
    name: str
    age: int
    addresses: List[Address] = Field(description="List of addresses")

structured_model = model.with_structured_output(Person)
result = structured_model.invoke(
    "John is 30 years old. He lives at 123 Main St in Seattle, USA "
    "and has a vacation home at 456 Beach Rd in Miami, USA."
)
print(result)
```

> [!INFO]
>
> **实现细节**
>
> 结构化输出在底层使用 Nova 的工具调用功能，并设置 `tool_choice='required'`，确保模型以一致的结构回复。模式会转换成工具定义，工具调用的回复则会解析成请求指定的格式。


## 模型能力配置 {#model-profile}

Amazon Nova 提供多种能力各异的模型，并支持 LangChain 的[模型能力配置](/oss/langchain/models#model-profiles)。

> [!INFO]
>
> **能力因模型而异**
>
> 部分 Amazon Nova 模型支持视觉输入，其他模型则不支持。使用多模态功能前，请先确认所选模型的能力。
>
> 可用模型及其能力的完整列表见 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。


## 异步操作 {#async-operations}

对于需要高吞吐量的生产应用，请使用原生异步操作：

```python
import asyncio

async def main():
    messages = [
        ("system", "You are a helpful assistant."),
        ("human", "What is the capital of France?"),
    ]
    response = await model.ainvoke(messages)
    print(response.content)

asyncio.run(main())
```

```text
The capital of France is Paris.
```

## 串联调用 {#chaining}

Amazon Nova 模型可以结合 LangChain 表达式语言（LCEL）构建调用链：

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant that translates {input_language} to {output_language}."),
    ("human", "{text}"),
])

chain = prompt | model | StrOutputParser()

result = chain.invoke({
    "input_language": "English",
    "output_language": "Spanish",
    "text": "Hello, how are you?"
})
print(result)
```

```text
Hola, ¿cómo estás?
```

## 错误处理 {#error-handling}

模型内置重试逻辑，并提供可配置参数：

```python
model = ChatAmazonNova(
    model="nova-2-lite-v1",
    max_retries=3,  # Number of retries on failure
    timeout=60.0,   # Request timeout in seconds
)
```

如需进一步控制重试，请使用 `with_retry` 方法：

```python
model_with_custom_retry = model.with_retry(
    stop_after_attempt=5,
    wait_exponential_jitter=True,
)
```

## 故障排查 {#troubleshooting}

### 连接问题 {#connection-issues}

如果遇到连接错误，请确认环境变量设置正确：

```python
import os
print(f"API Key set: {'NOVA_API_KEY' in os.environ}")
print(f"Base URL: {os.environ.get('NOVA_BASE_URL', 'Not set')}")
```

身份验证和连接问题的更多信息见 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。

### 压缩错误 {#compression-errors}

> [!NOTE]
>
> [`ChatAmazonNova`](https://reference.langchain.com/python/langchain-amazon-nova/chat_models/ChatAmazonNova) 客户端会自动禁用压缩，避免潜在的解压缩问题。


如需定制 HTTP 客户端行为，可以访问底层的 OpenAI 客户端：

```python
# The client is automatically configured with no compression
model = ChatAmazonNova(model="nova-2-lite-v1")
# model.client is the configured OpenAI client
```

### 工具调用验证错误 {#tool-calling-validation-errors}

如果绑定工具时出现验证错误，请确认模型支持工具调用。

---

## API 参考 {#api-reference}

有关 [`ChatAmazonNova`](https://reference.langchain.com/python/langchain-amazon-nova/chat_models/ChatAmazonNova) 所有功能和配置的详细说明，请参阅 [`ChatAmazonNova`](https://reference.langchain.com/python/langchain-amazon-nova/chat_models/ChatAmazonNova) 的 API 参考。

Amazon Nova 特有的功能、模型详情及 API 规范见 [Amazon Nova 文档](https://nova.amazon.com/dev/documentation)。
