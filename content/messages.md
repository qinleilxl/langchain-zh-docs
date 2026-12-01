---
title: Messages
titleZh: 消息
descriptionZh: 使用系统、用户、AI 和工具消息，传递上下文、多模态内容及元数据。
status: translated
source: https://docs.langchain.com/oss/python/langchain/messages
---

# 消息

消息是 LangChain 模型接收上下文的基本单位。消息既表示模型的输入和输出，也携带与 LLM 交互时用来描述对话状态的内容及元数据。

消息对象包括：

* [**角色**](#message-types)：标识消息类型，例如 `system`、`user`。
* [**内容**](#message-content)：消息的实际内容，例如文本、图像、音频或文档。
* [**元数据**](#message-metadata)：可选字段，例如响应信息、消息 ID 和 token 用量。

LangChain 提供统一的消息类型，兼容各家模型提供商，因此无论调用哪个模型，用法都一致。

## 基本用法 {#basic-usage}

使用消息最简单的方法是创建消息对象，并在[调用模型](https://docs.langchain.com/oss/python/langchain/models.md#invocation)时传入。

```python
from langchain.chat_models import init_chat_model
from langchain.messages import HumanMessage, AIMessage, SystemMessage

model = init_chat_model("gpt-5-nano")

system_msg = SystemMessage("You are a helpful assistant.")
human_msg = HumanMessage("Hello, how are you?")

# Use with chat models
messages = [system_msg, human_msg]
response = model.invoke(messages)  # Returns AIMessage
```

> [!TIP]
>
> 多轮[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)会积累较长的消息历史。[LangSmith](https://docs.langchain.com/langsmith/observability.md) 记录每一轮对话、工具结果和模型回复，便于查看完整对话。按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)启用追踪即可。
>
> 也建议配置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，用于监控追踪记录、发现问题并提出修复建议。

### 文本提示词 {#text-prompts}

文本提示词是字符串，适合不需要保留对话历史的简单生成任务。

```python
response = model.invoke("Write a haiku about spring")
```

**适合使用文本提示词的情况：**

* 只有一个独立请求。
* 不需要对话历史。
* 想尽量简化代码。

### 消息提示词 {#message-prompts}

也可以把包含多个消息对象的列表传给模型。

```python
from langchain.messages import SystemMessage, HumanMessage, AIMessage

messages = [
    SystemMessage("You are a poetry expert"),
    HumanMessage("Write a haiku about spring"),
    AIMessage("Cherry blossoms bloom...")
]
response = model.invoke(messages)
```

**适合使用消息提示词的情况：**

* 管理多轮对话。
* 处理图像、音频或文件等多模态内容。
* 加入系统指令。

### 字典格式 {#dictionary-format}

也可以直接用 OpenAI Chat Completions 格式指定消息。

```python
messages = [
    {"role": "system", "content": "You are a poetry expert"},
    {"role": "user", "content": "Write a haiku about spring"},
    {"role": "assistant", "content": "Cherry blossoms bloom..."}
]
response = model.invoke(messages)
```

## 消息类型 {#message-types}

* [系统消息](#system-message)：规定模型应如何行动，并提供交互所需的上下文。
* [用户消息](#human-message)：表示用户输入及其与模型的交互。
* [AI 消息](#ai-message)：模型生成的回复，可包括文本、工具调用及元数据。
* [工具消息](#tool-message)：表示[工具调用](https://docs.langchain.com/oss/python/langchain/models.md#tool-calling)的输出。

### 系统消息 {#system-message}

[`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 包含一组预先设定模型行为的指令。可以用系统消息设定语气、定义模型的角色，并规定回复准则。

```python 基本指令
system_msg = SystemMessage("You are a helpful coding assistant.")

messages = [
    system_msg,
    HumanMessage("How do I create a REST API?")
]
response = model.invoke(messages)
```

```python 详细的角色设定
from langchain.messages import SystemMessage, HumanMessage

system_msg = SystemMessage("""
You are a senior Python developer with expertise in web frameworks.
Always provide code examples and explain your reasoning.
Be concise but thorough in your explanations.
""")

messages = [
    system_msg,
    HumanMessage("How do I create a REST API?")
]
response = model.invoke(messages)
```

***

### 用户消息 {#human-message}

[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage) 表示用户输入及其交互，可包含文本、图像、音频、文件等多种[内容](#message-content)。

智能体添加非用户亲自输入的用户消息（例如对话摘要）时，可用[通知元数据](#notifications)标记该消息。

#### 文本内容 {#text-content}

```python 消息对象
response = model.invoke([
  HumanMessage("What is machine learning?")
])
```

```python 字符串简写
# Using a string is a shortcut for a single HumanMessage
response = model.invoke("What is machine learning?")
```

#### 消息元数据 {#message-metadata}

```python 添加元数据
human_msg = HumanMessage(
    content="Hello!",
    name="alice",  # Optional: identify different users
    id="msg_123",  # Optional: unique identifier for tracing
)
```

> [!NOTE]
>
> 各家提供商处理 `name` 字段的方式不同。有些用它识别用户，有些会忽略。具体行为请查阅模型提供商的[参考文档](https://reference.langchain.com/python/integrations/)。

***

### AI 消息 {#ai-message}

[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 表示调用模型后得到的输出。它可以包含多模态数据、工具调用以及供后续读取的提供商专有元数据。

```python
response = model.invoke("Explain AI")
print(type(response))  # <class 'langchain.messages.AIMessage'>
```

调用模型时返回 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 对象，其中包含响应对应的全部元数据。

不同提供商在使用不同类型的消息作为上下文时，处理方式不尽相同。因此，有时可以手动创建 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)，将其加入消息历史，作为一条模型回复。

```python
from langchain.messages import AIMessage, SystemMessage, HumanMessage

# Create an AI message manually (e.g., for conversation history)
ai_msg = AIMessage("I'd be happy to help you with that question!")

# Add to conversation history
messages = [
    SystemMessage("You are a helpful assistant"),
    HumanMessage("Can you help me?"),
    ai_msg,  # Insert as if it came from the model
    HumanMessage("Great! What's 2+2?")
]

response = model.invoke(messages)
```

#### 属性 {#ai-message-attributes}

**`text`** `string`

消息的文本内容。

**`content`** `string | dict[]`

消息的原始内容。

**`content_blocks`** `ContentBlock[]`

消息的标准化[内容块](#message-content)。

**`tool_calls`** `dict[] | None`

模型发出的工具调用。

如果没有工具调用，此字段为空。

**`id`** `string`

消息的唯一标识符，由 LangChain 自动生成或随提供商的响应返回。

**`usage_metadata`** `dict | None`

消息的用量元数据，可包含 token 计数（如果提供）。

**`response_metadata`** `ResponseMetadata | None`

消息的响应元数据。

#### 工具调用 {#tool-calls}

模型发出的[工具调用](https://docs.langchain.com/oss/python/langchain/models.md#tool-calling)包含在 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 中：

```python
from langchain.chat_models import init_chat_model

model = init_chat_model("gpt-5-nano")

def get_weather(location: str) -> str:
    """Get the weather at a location."""
    ...

model_with_tools = model.bind_tools([get_weather])
response = model_with_tools.invoke("What's the weather in Paris?")

for tool_call in response.tool_calls:
    print(f"Tool: {tool_call['name']}")
    print(f"Args: {tool_call['args']}")
    print(f"ID: {tool_call['id']}")
```

推理过程、引文等其他结构化数据也可能出现在消息[内容](https://docs.langchain.com/oss/python/langchain/messages.md#message-content)中。

#### Token 用量 {#token-usage}

[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 可在 [`usage_metadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata) 字段中保存 token 计数及其他用量信息：

```python
from langchain.chat_models import init_chat_model

model = init_chat_model("gpt-5-nano")

response = model.invoke("Hello!")
response.usage_metadata
```

```
{'input_tokens': 8,
 'output_tokens': 304,
 'total_tokens': 312,
 'input_token_details': {'audio': 0, 'cache_read': 0},
 'output_token_details': {'audio': 0, 'reasoning': 256}}
```

详见 [`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)。

#### Finish reason（结束原因） {#finish-reason}

> [!NOTE]
> 这些字段需要 `langchain-core>=1.8.4`，且所用集成必须支持映射结束原因，例如 `langchain-openai>=1.8.5`、`langchain-anthropic>=1.7.12`、`langchain-google-genai>=4.5.2` 或 `langchain-aws>=1.10.0`。

`AIMessage` 的 `response_metadata` 记录模型为什么停止生成：

| 字段 | 含义 |
| --- | --- |
| `finish_reason` | 供应商原始值，例如 Anthropic 的 `end_turn` 或 Gemini 的 `MAX_TOKENS`。 |
| `normalized_finish_reason` | 将不同供应商的原始原因映射到下表中的统一取值。 |
| `finish_state` | 仅 Anthropic：`complete` 表示本轮结束；`suspended` 对应 `pause_turn`，调用方需要再发一次请求来继续本轮。 |

| `normalized_finish_reason` | 含义 |
| --- | --- |
| `stop` | 模型已完成回答。 |
| `length` | 输出达到 token 上限。 |
| `context_exceeded` | 对话超过上下文窗口限制。 |
| `tool_call` | 模型正在请求调用工具。 |
| `content_filter` | 供应商的安全或策略过滤器拦截了输出。 |
| `refusal` | 模型拒绝回答，消息中也有 [`refusal` 内容块](#content-block-reference)。 |
| `error` | 响应以错误状态结束，但仍返回了输出。 |
| `other` | LangChain 无法映射供应商返回的值，可查看 `finish_reason`。 |

如果要统一处理不同供应商的相同结果，读取 `normalized_finish_reason`；需要供应商原始值时，读取 `finish_reason`：

```python
response = model.invoke("Hello!")
if response.response_metadata.get("normalized_finish_reason") == "length":
    ...  # Retry with a higher token limit, or continue the answer
```

这些字段由供应商集成设置。如果集成不映射结束原因，或供应商没有报告，就可能没有这些字段。字段会出现在 `invoke` 返回的完整消息及事件流组装后的消息中，不会出现在 `stream` 逐个返回的消息片段中。

#### 流式传输与消息片段 {#streaming-and-chunks}

使用流式传输时，会收到多个 [`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk) 对象，可将它们合并成一条完整的消息：

```python
chunks = []
full_message = None
for chunk in model.stream("Hi"):
    chunks.append(chunk)
    print(chunk.text)
    full_message = chunk if full_message is None else full_message + chunk
```

> [!NOTE]
>
> 延伸阅读：
>
> * [流式接收聊天模型的 token](https://docs.langchain.com/oss/python/langchain/models.md#stream)
> * [流式接收智能体的 token 或执行步骤](https://docs.langchain.com/oss/python/langchain/streaming.md)

***

### 工具消息 {#tool-message}

如果模型支持[工具调用](https://docs.langchain.com/oss/python/langchain/models.md#tool-calling)，AI 消息就可以包含工具调用。工具消息用于将单次工具执行的结果传回模型。

[工具](https://docs.langchain.com/oss/python/langchain/tools.md)可直接生成 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 对象。下面是一个简单的例子，更多细节参阅[工具指南](https://docs.langchain.com/oss/python/langchain/tools.md)。

如果中间件不执行工具，而是自行创建工具消息，也可以用[通知元数据](#notifications)标记该消息。例如，[人工介入中间件](/docs/human-in-the-loop/#interrupt-decision-types)会标记 `reject` 或 `respond` 决策生成的工具消息。

```python
from langchain.messages import AIMessage
from langchain.messages import ToolMessage

# After a model makes a tool call
# (Here, we demonstrate manually creating the messages for brevity)
ai_message = AIMessage(
    content=[],
    tool_calls=[{
        "name": "get_weather",
        "args": {"location": "San Francisco"},
        "id": "call_123"
    }]
)

# Execute tool and create result message
weather_result = "Sunny, 72°F"
tool_message = ToolMessage(
    content=weather_result,
    tool_call_id="call_123"  # Must match the call ID
)

# Continue conversation
messages = [
    HumanMessage("What's the weather in San Francisco?"),
    ai_message,  # Model's tool call
    tool_message,  # Tool execution result
]
response = model.invoke(messages)  # Model processes the result
```

#### 属性 {#tool-message-attributes}

**`content`** `string`（必填）

转换成字符串的工具调用结果。

**`tool_call_id`** `string`（必填）

这条消息所响应的工具调用 ID，必须与 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 中的工具调用 ID 一致。

**`name`** `string`（必填）

被调用的工具名。

**`artifact`** `dict`

附加数据，不会发送给模型，但程序可以读取。

> [!NOTE]
>
> `artifact` 字段保存不发给模型、但可由程序读取的补充数据。可以用它存放原始结果、调试信息或供下游处理的数据，而不占用模型上下文。
>
##### 示例：用 artifact 保存检索元数据

例如，[检索](https://docs.langchain.com/oss/python/deepagents/retrieval.md)工具可从文档中获取一段文本供模型参考。消息的 `content` 放入供模型查看的文本，`artifact` 则保存文档标识符或应用可用的其他元数据，例如用来渲染页面。见下方示例：

```python
from langchain.messages import ToolMessage

# Sent to model
message_content = "It was the best of times, it was the worst of times."

# Artifact available downstream
artifact = {"document_id": "doc_123", "page": 0}

tool_message = ToolMessage(
    content=message_content,
    tool_call_id="call_123",
    name="search_books",
    artifact=artifact,
)
```

参阅 [RAG 教程](https://docs.langchain.com/oss/python/deepagents/rag.md)，了解如何用 LangChain 构建检索[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)。

***

## 消息内容 {#message-content}

消息内容就是发送给模型的数据。消息的 `content` 属性采用宽松的类型限制，既支持字符串，也支持未指定类型的对象（如字典）所组成的列表。因此，LangChain 聊天模型能直接支持提供商的原生数据结构，例如[多模态](#multimodal)内容和其他数据。

此外，LangChain 还为文本、推理、引文、多模态数据、服务端工具调用及其他消息内容提供了专用类型。详见下方的[内容块](#standard-content-blocks)。

LangChain 聊天模型通过 `content` 属性接收消息内容。

它可以是以下形式之一：

1. 字符串
2. 按提供商原生格式组织的内容块列表
3. [LangChain 标准内容块](#standard-content-blocks)列表

下例展示了如何使用[多模态](#multimodal)输入：

```python
from langchain.messages import HumanMessage

# String content
human_message = HumanMessage("Hello, how are you?")

# Provider-native format (e.g., OpenAI)
human_message = HumanMessage(content=[
    {"type": "text", "text": "Hello, how are you?"},
    {"type": "image_url", "image_url": {"url": "https://example.com/image.jpg"}}
])

# List of standard content blocks
human_message = HumanMessage(content_blocks=[
    {"type": "text", "text": "Hello, how are you?"},
    {"type": "image", "url": "https://example.com/image.jpg"},
])
```

> [!TIP]
>
> 初始化消息时指定 `content_blocks` 仍会填充消息的 `content`，但采用的是类型安全的接口。

### 标准内容块 {#standard-content-blocks}

LangChain 提供了一套可跨模型提供商使用的标准消息内容格式。

消息对象提供 `content_blocks` 属性，在访问时才把 `content` 解析为标准的、类型安全的表示。例如，[`ChatAnthropic`](https://docs.langchain.com/oss/python/integrations/chat/anthropic) 和 [`ChatOpenAI`](https://docs.langchain.com/oss/python/integrations/chat/openai) 生成的消息分别包含采用各自提供商格式的 `thinking` 或 `reasoning` 内容块，但访问时可统一解析为 [`ReasoningContentBlock`](#content-block-reference)：

#### Anthropic

```python
from langchain.messages import AIMessage

message = AIMessage(
    content=[
        {"type": "thinking", "thinking": "...", "signature": "WaUjzkyp..."},
        {"type": "text", "text": "..."},
    ],
    response_metadata={"model_provider": "anthropic"}
)
message.content_blocks
```

```
[{'type': 'reasoning',
  'reasoning': '...',
  'extras': {'signature': 'WaUjzkyp...'}},
 {'type': 'text', 'text': '...'}]
```

#### OpenAI

```python
from langchain.messages import AIMessage

message = AIMessage(
    content=[
        {
            "type": "reasoning",
            "id": "rs_abc123",
            "summary": [
                {"type": "summary_text", "text": "summary 1"},
                {"type": "summary_text", "text": "summary 2"},
            ],
        },
        {"type": "text", "text": "...", "id": "msg_abc123"},
    ],
    response_metadata={"model_provider": "openai"}
)
message.content_blocks
```

```
[{'type': 'reasoning', 'id': 'rs_abc123', 'reasoning': 'summary 1'},
 {'type': 'reasoning', 'id': 'rs_abc123', 'reasoning': 'summary 2'},
 {'type': 'text', 'text': '...', 'id': 'msg_abc123'}]
```

如需开始使用所选的推理服务商，请查阅[集成指南](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

> [!NOTE]
>
> **序列化标准内容**
>
> 如果 LangChain 之外的应用需要访问标准内容块，可以选择把标准内容块直接存入消息内容。
>
> 为此，可将环境变量 `LC_OUTPUT_VERSION` 设置为 `v1`，也可以在初始化聊天模型时传入 `output_version="v1"`：
>
> ```python
> from langchain.chat_models import init_chat_model
>
> model = init_chat_model("gpt-5-nano", output_version="v1")
> ```

### 多模态 {#multimodal}

**多模态**指处理不同形式数据的能力，例如文本、音频、图像和视频。LangChain 为这些数据提供了可跨模型提供商使用的标准类型。

[聊天模型](https://docs.langchain.com/oss/python/langchain/models.md)可以接收多模态数据作为输入，也可以生成多模态输出。下方是几个包含多模态数据的输入消息示例。

> [!NOTE]
>
> 额外字段可直接放在内容块的顶层，也可嵌套在 `"extras": {"key": value}` 中。
>
> 例如，[OpenAI](https://docs.langchain.com/oss/python/integrations/chat/openai) 要求 PDF 必须有文件名。具体要求请查阅所用模型的[提供商页面](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

```python 图像输入
# From URL
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this image."},
        {"type": "image", "url": "https://example.com/path/to/image.jpg"},
    ]
}

# From base64 data
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this image."},
        {
            "type": "image",
            "base64": "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
            "mime_type": "image/jpeg",
        },
    ]
}

# From provider-managed File ID
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this image."},
        {"type": "image", "file_id": "file-abc123"},
    ]
}
```

```python PDF 文档输入
# From URL
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this document."},
        {"type": "file", "url": "https://example.com/path/to/document.pdf"},
    ]
}

# From base64 data
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this document."},
        {
            "type": "file",
            "base64": "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
            "mime_type": "application/pdf",
        },
    ]
}

# From provider-managed File ID
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this document."},
        {"type": "file", "file_id": "file-abc123"},
    ]
}
```

```python 音频输入
# From base64 data
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this audio."},
        {
            "type": "audio",
            "base64": "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
            "mime_type": "audio/wav",
        },
    ]
}

# From provider-managed File ID
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this audio."},
        {"type": "audio", "file_id": "file-abc123"},
    ]
}
```

```python 视频输入
# From base64 data
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this video."},
        {
            "type": "video",
            "base64": "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
            "mime_type": "video/mp4",
        },
    ]
}

# From provider-managed File ID
message = {
    "role": "user",
    "content": [
        {"type": "text", "text": "Describe the content of this video."},
        {"type": "video", "file_id": "file-abc123"},
    ]
}
```

> [!WARNING]
>
> 并非所有模型都支持所有文件类型。受支持的格式和大小限制，请查阅模型提供商的[参考文档](https://reference.langchain.com/python/integrations/)。

### 内容块参考 {#content-block-reference}

创建消息或访问 `content_blocks` 属性时，内容块表现为一组带类型的字典。列表中每一项都必须符合下列某种内容块类型。

#### 基本内容块

##### `TextContentBlock`

**用途：**标准文本输出。

**`type`** `string`（必填）

固定为 `"text"`。

**`text`** `string`（必填）

文本内容。

**`annotations`** `object[]`

文本的注释列表。

**`extras`** `object`

提供商专有的附加数据。

**示例：**

```python
{
    "type": "text",
    "text": "Hello world",
    "annotations": []
}
```

##### `ReasoningContentBlock`

**用途：**模型推理步骤。

**`type`** `string`（必填）

固定为 `"reasoning"`。

**`reasoning`** `string`

推理内容。

**`extras`** `object`

提供商专有的附加数据。

**示例：**

```python
{
    "type": "reasoning",
    "reasoning": "The user is asking about...",
    "extras": {"signature": "abc123"},
}
```

##### `RefusalContentBlock`

**用途：**记录模型提供商明确报告的拒绝，例如 OpenAI 的 `refusal` 内容项、Anthropic 的 `stop_reason="refusal"` 或 Gemini 的安全拦截。若模型仅用普通文本表示拒绝，LangChain 不会将其识别为此类拒绝。需要 `langchain-core>=1.7.5`。

**`type`** `string`（必填）

固定为 `"refusal"`。

**`refusal`** `string`（必填）

拒绝消息。如果提供商没有发送消息，则为空字符串。

**`extras`** `object`

提供商专有的附加数据，例如 Anthropic 的拒绝 `category`，或 Gemini 的 `finish_reason`、`block_reason`。

**示例：**

```python
{
    "type": "refusal",
    "refusal": "",
    "extras": {"category": "cyber"},
}
```

#### 多模态内容块

##### `ImageContentBlock`

**用途：**图像数据。

**`type`** `string`（必填）

固定为 `"image"`。

**`url`** `string`

图像的 URL。

**`base64`** `string`

Base64 编码的图像数据。

**`id`** `string`

该内容块的唯一标识符，由提供商或 LangChain 生成。

**`mime_type`** `string`

图像的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml#image)，例如 `image/jpeg`、`image/png`。使用 Base64 编码数据时必填。

##### `AudioContentBlock`

**用途：**音频数据。

**`type`** `string`（必填）

固定为 `"audio"`。

**`url`** `string`

音频的 URL。

**`base64`** `string`

Base64 编码的音频数据。

**`id`** `string`

该内容块的唯一标识符，由提供商或 LangChain 生成。

**`mime_type`** `string`

音频的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml#audio)，例如 `audio/mpeg`、`audio/wav`。使用 Base64 编码数据时必填。

##### `VideoContentBlock`

**用途：**视频数据。

**`type`** `string`（必填）

固定为 `"video"`。

**`url`** `string`

视频的 URL。

**`base64`** `string`

Base64 编码的视频数据。

**`id`** `string`

该内容块的唯一标识符，由提供商或 LangChain 生成。

**`mime_type`** `string`

视频的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml#video)，例如 `video/mp4`、`video/webm`。使用 Base64 编码数据时必填。

##### `FileContentBlock`

**用途：**普通文件，例如 PDF。

**`type`** `string`（必填）

固定为 `"file"`。

**`url`** `string`

文件的 URL。

**`base64`** `string`

Base64 编码的文件数据。

**`id`** `string`

该内容块的唯一标识符，由提供商或 LangChain 生成。

**`mime_type`** `string`

文件的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml)，例如 `application/pdf`。使用 Base64 编码数据时必填。

##### `PlainTextContentBlock`

**用途：**文本文档，如 `.txt`、`.md`。

**`type`** `string`（必填）

固定为 `"text-plain"`。

**`text`** `string`

文本内容。

**`mime_type`** `string`

文本的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml)，例如 `text/plain`、`text/markdown`。

#### 工具调用

##### `ToolCall`

**用途：**函数调用。

**`type`** `string`（必填）

固定为 `"tool_call"`。

**`name`** `string`（必填）

要调用的工具名。

**`args`** `object`（必填）

要传给工具的参数。

**`id`** `string`（必填）

本次工具调用的唯一标识符。

**示例：**

```python
{
    "type": "tool_call",
    "name": "search",
    "args": {"query": "weather"},
    "id": "call_123"
}
```

##### `ToolCallChunk`

**用途：**流式传输的工具调用片段。

**`type`** `string`（必填）

固定为 `"tool_call_chunk"`。

**`name`** `string`

被调用的工具名。

**`args`** `string`

工具参数的一部分，可能包含不完整的 JSON。

**`id`** `string`

工具调用的标识符。

**`index`** `number | string`

该片段在流中的位置。

##### `InvalidToolCall`

**用途：**表示格式错误的调用，用于捕获 JSON 解析错误。

**`type`** `string`（必填）

固定为 `"invalid_tool_call"`。

**`name`** `string`

未能成功调用的工具名称。

**`args`** `object`

要传给工具的参数。

**`error`** `string`

错误的说明。

#### 服务端工具执行

##### `ServerToolCall`

**用途：**在服务端执行的工具调用。

**`type`** `string`（必填）

固定为 `"server_tool_call"`。

**`id`** `string`（必填）

与该工具调用关联的标识符。

**`name`** `string`（必填）

要调用的工具名。

**`args`** `string`（必填）

工具参数的一部分，可能包含不完整的 JSON。

##### `ServerToolCallChunk`

**用途：**流式传输的服务端工具调用片段。

**`type`** `string`（必填）

固定为 `"server_tool_call_chunk"`。

**`id`** `string`

与该工具调用关联的标识符。

**`name`** `string`

被调用的工具名。

**`args`** `string`

工具参数的一部分，可能包含不完整的 JSON。

**`index`** `number | string`

该片段在流中的位置。

##### `ServerToolResult`

**用途：**搜索结果。

**`type`** `string`（必填）

固定为 `"server_tool_result"`。

**`tool_call_id`** `string`（必填）

对应的服务端工具调用标识符。

**`id`** `string`

与该服务端工具结果关联的标识符。

**`status`** `string`（必填）

服务端工具的执行状态，可以是 `"success"` 或 `"error"`。

**`output`**

工具执行后的输出。

#### 提供商专有内容块

##### `NonStandardContentBlock`

**用途：**容纳提供商独有的非标准数据。

**`type`** `string`（必填）

固定为 `"non_standard"`。

**`value`** `object`（必填）

提供商专有的数据结构。

**使用场景：**实验性功能或提供商独有的功能。

如果 `langchain-core` 新增了一种标准内容块，符合新类型的数据会从 `non_standard` 转入该类型。请按 `type` 分支处理，不要假定某类数据始终是 `non_standard`。升级 `langchain-core` 时，也应同步升级提供商软件包。

其他提供商专有的内容类型，可查阅各模型提供商的[参考文档](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

> [!TIP]
>
> 权威的类型定义见 [API 参考](https://reference.langchain.com/python/langchain/messages)。

> [!NOTE]
>
> LangChain v1 给消息新增了内容块属性，统一各提供商的内容格式，同时保持现有代码向后兼容。
>
> 内容块提供了以标准格式访问消息内容的新方式，不会替换 [`content`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage) 属性。

## 通知 {#notifications}

智能体运行框架有时会插入并非用户亲自输入的 `HumanMessage`，例如后台任务更新或对话摘要。通知元数据用于标记这类消息，方便前端将它们与用户输入区别显示。中间件如果自行创建工具消息而不实际执行工具，也可以标记这条消息。

> [!NOTE]
>
> 通知元数据要求 `langchain-core>=1.7.2`。

`add_notification_metadata` 返回 `HumanMessage` 或 `ToolMessage` 的副本。元数据中的 `source` 标明是哪个功能添加了这条消息，可选的 `data` 包含该功能提供的字段：

```python
from langchain.messages import HumanMessage
from langchain_core.messages import add_notification_metadata

notification = add_notification_metadata(
    HumanMessage("Background task t_42 finished."),
    source="background_job",
    data={"task_id": "t_42", "status": "success"},
)
```

`get_notification_metadata` 返回通知的 `source` 和 `data`；对于其他消息则返回 `None`：

```python
from langchain_core.messages import get_notification_metadata

for message in messages:
    metadata = get_notification_metadata(message)
    if metadata is None:
        print(message.text)  # A regular message
    else:
        print(f"[{metadata['source']}]", metadata.get("data"))
```

元数据不会改变消息正文：模型仍按原文读取消息。LangChain 的聊天模型集成不会把这份元数据发送给模型。任何能向该线程发送输入的人都能设置它，因此不要用它判断消息是否可信。通知也可能是工具消息；在将通知显示为用户输入前，请检查消息类型。

LangChain 的通知来源包括：

| 来源 | 添加时机 | 详情 |
| --- | --- | --- |
| `hitl_interrupt_decision` | 人工介入中间件为 `reject` 或 `respond` 决策创建工具消息时添加。`data` 包含 `decision`。 | [中断决策类型](/docs/human-in-the-loop/#interrupt-decision-types) |
| `summarization` | 摘要中间件总结对话历史时添加。 | [摘要](/docs/middleware/built-in/#summarization) |

Deep Agents 的通知来源包括：

| 来源 | 添加时机 | 详情 |
| --- | --- | --- |
| `async_subagent` | 异步子智能体任务完成、失败或等待输入时添加。`data` 是任务事件。 | [异步子智能体](/sections/deep-agents/async-subagents/#understand-the-lifecycle) |
| `summarization` | 智能体总结对话历史时添加。 | [摘要](/sections/deep-agents/context-engineering/#summarization) |
| `pinned_skill` | 智能体将固定技能加入对话时添加。 | [固定技能](/sections/deep-agents/skills/#pin-skills) |
| `rubric_grader` | 评分器要求智能体修改输出时添加。 | [评分规则](/sections/deep-agents/rubric/#rubric-verdicts) |
| `read_file_media` | `read_file` 附上从视频中采样的帧时添加。`data` 包含 `path` 和 `tool_call_id`。 | [内置 `read_file` 工具](/sections/deep-agents/multimodal/#built-in-read-file-tool) |

## 序列化 {#serialization}

可以把消息序列化为便于存储的普通对象，再反序列化为消息实例。这便于持久化对话历史和恢复会话。

```python
from langchain.messages import HumanMessage
from langchain_core.load import dumpd, load

message = HumanMessage("What is the capital of France?")

# Serialize to a plain dict
serialized = dumpd(message)

# Deserialize back to a message object
restored = load(serialized)
```

> [!WARNING]
>
> **`load()` 会实例化 Python 对象，并可能在反序列化时触发副作用。切勿对来自不受信任或未经验证来源的数据调用 `load()`。**

## 与聊天模型搭配使用 {#use-with-chat-models}

[聊天模型](https://docs.langchain.com/oss/python/langchain/models.md)接收一组消息对象作为输入，并输出 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)。模型交互通常不保留状态，因此最简单的多轮对话可以每次调用模型时传入不断增长的消息列表。

更多用法见以下指南：

* 使用内置功能[持久化和管理对话历史](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)。
* 使用[裁剪和总结消息](https://docs.langchain.com/oss/python/langchain/short-term-memory.md#common-patterns)等策略管理上下文窗口。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/messages.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
