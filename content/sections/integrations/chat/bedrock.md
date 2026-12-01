---
title: "ChatBedrock integration"
titleZh: "ChatBedrock 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/bedrock"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatBedrock 对话模型。"
integration:
  name: ChatBedrock
  pypi: langchain-aws
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatBedrock 集成

本文介绍如何使用 AWS Bedrock [对话模型](/oss/langchain/models)。Amazon Bedrock 是全托管服务，通过同一个 API 提供 AI21 Labs、Anthropic、Cohere、Meta、Stability AI 和 Amazon 等公司推出的高性能基础模型（FM），并提供构建生成式 AI 应用所需的安全、隐私和负责任 AI 功能。使用 Amazon Bedrock，可以为特定场景试用和评估主流基础模型，使用自己的数据通过微调、检索增强生成（RAG）等技术进行私有定制，也可以构建能利用企业系统和数据源执行任务的智能体。Amazon Bedrock 是无服务器服务，不需要自行管理基础设施，可以使用熟悉的 AWS 服务安全地集成和部署生成式 AI 功能。

AWS Bedrock 的 [Converse API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html) 为 Bedrock 模型提供统一的对话接口。该 API 尚不支持自定义模型。完整列表请见[支持的模型](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html)。

> [!INFO]
>
> **如果不需要使用自定义模型，建议使用 Converse API。可通过 [`ChatBedrockConverse`](https://reference.langchain.com/python/langchain-aws/chat_models/bedrock_converse/ChatBedrockConverse) 调用。**
>


> [!INFO]
>
> **在 Bedrock 上使用 Anthropic 模型**
>
> 对于 Anthropic 模型，可以使用 `ChatAnthropicBedrock`。它扩展了 `ChatAnthropic`，在 AWS Bedrock 上运行时提供相同的 API。详情见下文的 [ChatAnthropicBedrock](#chatanthropicbedrock) 一节。


有关 Bedrock 的全部功能和配置，请参阅 [API 参考](https://reference.langchain.com/python/langchain-aws/chat_models/bedrock_converse/ChatBedrockConverse)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/bedrock_converse) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatBedrock`](https://reference.langchain.com/python/langchain-aws/chat_models/bedrock/ChatBedrock) | [`langchain-aws`](https://reference.langchain.com/python/langchain-aws) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-aws?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-aws?style=flat-square&label=%20) |
| [`ChatBedrockConverse`](https://reference.langchain.com/python/langchain-aws/chat_models/bedrock_converse/ChatBedrockConverse) | [`langchain-aws`](https://reference.langchain.com/python/langchain-aws) | 测试版 | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-aws?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-aws?style=flat-square&label=%20) |

### 模型功能 {#model-features}

下表适用于 `ChatBedrock` 和 `ChatBedrockConverse`。

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ |

## 配置 {#setup}

要使用 Bedrock 模型，需要创建 AWS 帐号、配置 Bedrock API 服务、获取访问密钥 ID 和秘密访问密钥，并安装 `langchain-aws` 集成包。

### 凭据 {#credentials}

请按照 [AWS 文档](https://docs.aws.amazon.com/bedrock/latest/userguide/setting-up.html)注册 AWS 帐号并设置凭据。

也可以使用环境变量：`ChatBedrockConverse` 默认会读取以下变量：

```python
# os.environ["AWS_ACCESS_KEY_ID"] = "..."
# os.environ["AWS_SECRET_ACCESS_KEY"] = "..."

# Not required unless using temporary credentials.
# os.environ["AWS_SESSION_TOKEN"] = "..."
```

还需要为帐号开启模型访问权限，请按[这份说明](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html)操作。

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

LangChain 的 Bedrock 集成位于 `langchain-aws` 包中：

```python
pip install -qU langchain-aws
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成对话补全：

```python
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(
    model_id="us.anthropic.claude-sonnet-4-6",
    # region_name=...,
    # aws_access_key_id=...,
    # aws_secret_access_key=...,
    # aws_session_token=...,
    # temperature=...,
    # max_tokens=...,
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
AIMessage(content="J'adore la programmation.", additional_kwargs={}, response_metadata={'ResponseMetadata': {'RequestId': 'b07d1630-06f2-44b1-82bf-e82538dd2215', 'HTTPStatusCode': 200, 'HTTPHeaders': {'date': 'Wed, 16 Apr 2025 19:35:34 GMT', 'content-type': 'application/json', 'content-length': '206', 'connection': 'keep-alive', 'x-amzn-requestid': 'b07d1630-06f2-44b1-82bf-e82538dd2215'}, 'RetryAttempts': 0}, 'stopReason': 'end_turn', 'metrics': {'latencyMs': [488]}, 'model_name': 'us.anthropic.claude-sonnet-4-6'}, id='run-d09ed928-146a-4336-b1fd-b63c9e623494-0', usage_metadata={'input_tokens': 29, 'output_tokens': 11, 'total_tokens': 40, 'input_token_details': {'cache_creation': 0, 'cache_read': 0}})
```

```python
print(ai_msg.content)
```

```text
J'adore la programmation.
```

### 流式输出 {#streaming}

使用 `stream_events` 直接流式输出令牌：

```python
stream = llm.stream_events(messages, version="v3")
for token in stream.text:
    print(token, end="|")
```

```text
J|'adore la| programmation.|
```

### 工具调用和结构化输出的流式传输 {#streaming-tool-calls-and-structured-output}

对 Anthropic 模型使用[工具调用](/oss/langchain/tools)或[结构化输出](/oss/langchain/structured-output)时，工具调用参数默认以不完整的 JSON 片段流式传输。

若要缩短延迟、让片段的分布更均匀，可以开启 Anthropic 细粒度工具流式传输的测试功能：

```python
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(
    model_id="us.anthropic.claude-sonnet-4-6",
    additional_model_request_fields={
        "anthropic_beta": ["fine-grained-tool-streaming-2025-05-14"]
    }
)
```

> [!NOTE]
>
> Claude 4.5 及更新版本的模型支持细粒度工具流式传输。详情请参阅 [Claude 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/fine-grained-tool-streaming)。


> [!WARNING]
>
> 使用细粒度工具流式传输时，可能收到无效或不完整的 JSON 输入。请确保代码能处理这些边界情况。


## 扩展思考 {#extended-thinking}

本节介绍如何通过 LangChain 的 `ChatBedrockConverse` 集成，在 AWS Bedrock 上实现扩展思考。

### 支持的模型 {#supported-models}

AWS Bedrock 上的以下 Claude 模型支持扩展思考：

| 模型 | 模型 ID |
|-------|----------|
| **Claude Opus 4** | `anthropic.claude-opus-4-20250514-v1:0` |
| **Claude Sonnet 4.6** | `us.anthropic.claude-sonnet-4-6` |
| **Claude Sonnet 4** | `anthropic.claude-sonnet-4-20250514-v1:0` |
| **Claude 3.7 Sonnet** | `us.anthropic.claude-3-7-sonnet-20250219-v1:0` |

```python
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(
    model_id="us.anthropic.claude-sonnet-4-6",
    region_name="us-west-2",
    max_tokens=4096,
    additional_model_request_fields={
        "thinking": {"type": "enabled", "budget_tokens": 1024},
    },
)

ai_msg = llm.invoke(messages)
ai_msg.content_blocks
```

```text
[{'type': 'reasoning',
  'reasoning': 'The user wants me to translate "I love programming" from English to French.\n\n"I love" translates to "J\'aime" in French.\n"Programming" translates to "la programmation" in French.\n\nSo the full translation would be "J\'aime la programmation."',
  'extras': {'signature': 'EpkDCkgIBxABGAIqQGI0KGz8LoVaFwqSAYPN7N+FecI1ZGtb0zpfPr5F8Sb1yxtQHQlmbKUS8JByenWCFGpRKigNaQh1+rLZ59GEX/sSDB+6gxZAT24DJrq4pxoMySVhzwALI6FEC+1UIjDcozOIznjRTYlDWPcYUNYvpt8rwF9IHE38Ha2uqVY8ROJa1tjOMk3OEnbSoV13Pa8q/gETsz+1UwxNX5tgxOa+38jLEryhdFyyAk2JDLrmluZBM6TMrtyzALQvVbZqjpkKAXdtcVCrsz8zUo/LZT1B/92Ukux2dE0O1ZOdcW3tORK+NFLSBaWuqigcFUTDH9XNQoHd2WpQNhl+ypnCItbL2wDRscN/tEBkgGMQugvPmL0LAuLKBmsRKStKRi/RMYGJb3Ft2yEDsRnYNJBJ6TtgxXFvjDwqc/UaI9cIcTxdoVVlsPFsYccpVwirzwAOiz6CSQ1oOQTYJVT90eQ71QW74n1ubbFIZAvDBKk0KG8jK1FGx4FpuuZyFhBpXtfrgOCdrlVSAO/EE9fKCbP9FlhPbRgB'}},
 {'type': 'text', 'text': "J'aime la programmation."}]
```

### 扩展思考的工作原理 {#how-extended-thinking-works}

开启扩展思考后，Claude 会生成思考内容块，输出其内部推理，再利用推理得到的信息组织最终回答。API 响应会先返回思考内容块，再返回文本内容块。

```python
next_messages = messages + [("ai", ai_msg.content), ("human", "I love AI")]

ai_msg = llm.invoke(next_messages)
ai_msg.content_blocks
```

```text
[{'type': 'reasoning',
  'reasoning': 'The user wants me to translate "I love AI" from English to French. \n\n"I love" translates to "J\'aime" in French.\n"AI" stands for "Artificial Intelligence" which in French is "Intelligence Artificielle" or "IA" (the French abbreviation).\n\nSo the translation would be "J\'aime l\'IA" or "J\'aime l\'intelligence artificielle".\n\nI think using the abbreviation "IA" would be more natural and concise, similar to how the user used "AI" in English.',
  'extras': {'signature': 'EuAECkgIBxABGAIqQLWbkzJ8RzfxhVN1BhfRj5+On8/M9Utt0yH9kvj9P2zlQkO5xloq6I/AiEeArwwdJeqJVcLRjqLtinh6HIBbSDwSDFwt0GL409TqjSZNBhoMPQtJdZmx/uiPrLHUIjCJXyyjgSK3vzbcSEnsvo7pdpoo+waUFrAPDCGL/CIN5u7c8ueLCuCn8W0qGGc+BNgqxQO6UbV11RnMdnUyFmVgTPJErfzBr6U6KyUHd5dJmFWIUVpbbxT2C9vawpbKMPThaRW3BhItEafWGUpPqztzFhqJpSegXtXehIn5iY4yHzTUZ5FPdkNIuAmTsFNNGxiKr9H/gqknvQ2B7I4ushRHLg+drU4cH18EGZlAo5Tu1O9yH5GbweIEew4Uv7oWje+R8TIku0OFVhrbnQqqqukBicMV2JRifUYuz6dYM1UDYS8SfxQ1MmcVY5t1L9LDpoL4F/CtpL8/6YDsB/FosU37Qc1qm+D+pKEPTYnyxaP5tRXqTBfqUIiNJGqr9Egl17Akoy6NIv234rPfuf8HjTcu5scZoPGhOreG5rWxJ7AbTCIXgGWqpcf2TqDtniOac3jW4OtnlID9fsloKNq6Y5twgXHDR47c4Jh6vWmucZiIlL6hkklQzt5To6vOnqcTOGUtuCis8Y2wRzlNGeR2d8A+ocYm7mBvR/Y5DvDgstJwB/vCLoQlIL+jm6+h8k6EX/24GqOsh5hxsS5IsNIob/p8tr4TBbc9noCoUSYkMhbQPi2xpRrNML9GUIo7Skbh1ni67uqeShj1xuUrFG+cN6x4yzDaRb59LCAYAQ=='}},
 {'type': 'text', 'text': "J'aime l'IA."}]
```

## 推理强度 {#reasoning-effort}

> [!NOTE]
>
> `reasoning_effort` 要求安装 `langchain-aws>=1.7.0`。


对于可配置推理的模型，[`ChatBedrockConverse`](https://reference.langchain.com/python/langchain-aws/chat_models/bedrock_converse/ChatBedrockConverse) 支持标准的 [`reasoning_effort`](/oss/langchain/models#reasoning) 参数。这类模型包括 Bedrock 上的 Claude（Opus 5、Sonnet 5）、Amazon Nova 2、OpenAI gpt-oss 和 Moonshot Kimi K2。与 `temperature` 一样，该参数可在创建模型或单次调用时设置，并会转换为相应模型系列的请求格式：

```python
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(
    model="us.anthropic.claude-sonnet-5",
    region_name="us-west-2",
    reasoning_effort="high",
)

response = llm.invoke("What is the cube root of 50.653?")
```

不同模型支持的强度级别有所不同。请查看模型的[能力配置](/oss/langchain/models#model-profiles)，了解它支持哪些级别：

```python
llm.profile["reasoning_effort_levels"]  # e.g. ['low', 'medium', 'high', 'xhigh', 'max']
```

显式设置的 `additional_model_request_fields` 优先于根据 `reasoning_effort` 得出的字段。若模型没有已知的转换规则，将忽略 `reasoning_effort` 并发出警告。

## 提示词缓存 {#prompt-caching}

Bedrock 支持[缓存](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)提示词中的元素，包括消息和工具。这样可复用大型文档、指令、[少样本文档](/langsmith/create-few-shot-evaluators)及其他数据，以缩短延迟并降低成本。

> [!NOTE]
>
> **并非所有模型都支持提示词缓存。请参阅[支持 Bedrock 提示词缓存的模型](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html#prompt-caching-models)。**


> [!NOTE]
>
> 对于 LangChain 智能体，请使用 [`BedrockPromptCachingMiddleware`](/oss/integrations/middleware/aws#prompt-caching)，让 LangChain 优化稳定的系统提示词和工具内容。直接调用模型时，根据模型和 API 的支持情况，使用手动设置的 `cachePoint` 块或调用级别的 `cache_control`。


要缓存提示词中的某个元素，请用 `cachePoint` 键标记相应的内容块。见下方示例：

```python
import requests
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-6")

# Pull LangChain readme
get_response = requests.get(
    "https://raw.githubusercontent.com/langchain-ai/langchain/b476fdb54aa6e6f5f0b24a68c2f4a94e43b369f9/README.md"
)
readme = get_response.text

messages = [
    {
        "role": "user",
        "content": [
            {
                "type": "text",
                "text": "What's LangChain, according to its README?",
            },
            {
                "type": "text",
                "text": f"{readme}",
            },
            {
                "cachePoint": {"type": "default"},
            },
        ],
    },
]

response_1 = llm.invoke(messages)
response_2 = llm.invoke(messages)

usage_1 = response_1.usage_metadata["input_token_details"]
usage_2 = response_2.usage_metadata["input_token_details"]

print(f"First invocation:\n{usage_1}")
print(f"\nSecond:\n{usage_2}")
```

```python
First invocation:
{'cache_creation': 1528, 'cache_read': 0}

Second:
{'cache_creation': 0, 'cache_read': 1528}
```

## 引用 {#citations}

如果输入文档开启了引用功能，就可以生成引用。可使用
Bedrock 的
[原生格式](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_DocumentBlock.html)
或 LangChain 的[标准类型](/oss/langchain/messages#multimodal)来指定文档：

```python Bedrock format
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-6")

pdf_path = "path/to/your/file.pdf"

with open(pdf_path, "rb") as f:
    pdf_bytes = f.read()

document = {
    "document": {
        "format": "pdf",
        "source": {"bytes": pdf_bytes},
        "name": "my-pdf",
        "citations": {"enabled": True},  # [!code highlight]
    },
}

response = llm.invoke(
    [
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "Describe this document."},
                document,
            ]
        },
    ]
)
response.content_blocks
```

```python LangChain standard format
import base64
from langchain_aws import ChatBedrockConverse

llm = ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-6")

pdf_path = "path/to/your/file.pdf"

with open(pdf_path, "rb") as f:
    pdf_base64 = base64.b64encode(f.read()).decode("utf-8")

document = {
    "type": "file",
    "mime_type": "application/pdf",
    "base64": pdf_base64,
    "name": "my-pdf",  # Converse requires a filename
    "citations": {"enabled": True},  # [!code highlight]
}

response = llm.invoke(
    [
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "Describe this document."},
                document,
            ]
        },
    ]
)
response.content_blocks
```

---

## ChatAnthropicBedrock {#chatanthropicbedrock}

如果你想在 AWS Bedrock 上使用 Anthropic 模型，`langchain-aws` 提供了 `ChatAnthropicBedrock`。它扩展了 `ChatAnthropic`，在 AWS Bedrock 基础设施上运行并提供相同的接口，底层使用 Anthropic SDK 的 [Bedrock 客户端](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock)。

### 安装 {#installation-2}

安装 `langchain-aws` 时指定额外依赖项 `anthropic`，以安装所需依赖：

```bash pip
pip install --upgrade "langchain-aws[anthropic]"
```
```bash uv
uv add "langchain-aws[anthropic]"
```

### 用法 {#usage}

`ChatAnthropicBedrock` 支持与 `ChatAnthropic` 相同的功能和参数。可通过 AWS 专用参数初始化它：

```python
from langchain_aws import ChatAnthropicBedrock

model = ChatAnthropicBedrock(
    model="us.anthropic.claude-haiku-4-5-20251001-v1:0",
    region_name="us-west-2",
    aws_access_key_id="...",
    aws_secret_access_key="...",
    aws_session_token="...",
)
```

AWS 凭据也可以从环境变量读取，或由 boto3 自动发现：

```python
# Set environment variables
# os.environ["AWS_ACCESS_KEY_ID"] = "..."
# os.environ["AWS_SECRET_ACCESS_KEY"] = "..."
# os.environ["AWS_REGION"] = "..."

from langchain_aws import ChatAnthropicBedrock

model = ChatAnthropicBedrock(model="us.anthropic.claude-haiku-4-5-20251001-v1:0")
```

有关可用参数和功能的详情，请参阅 [`ChatAnthropic` 集成页面](/oss/integrations/chat/anthropic)。

---

## API 参考 {#api-reference}

有关 `ChatBedrock`、`ChatBedrockConverse` 和 `ChatAnthropicBedrock` 的全部功能和配置，请参阅 [API 参考](https://reference.langchain.com/python/langchain-aws)。
