---
title: "ChatParallel integration"
titleZh: "ChatParallel 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/parallel"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatParallel 聊天模型。"
integration:
  name: ChatParallel
  pypi: langchain-parallel
  stream: true
  tool_calling: false
  structured_output: true
  multimodal: false
---

# ChatParallel 集成

> [Parallel](https://platform.parallel.ai/) 是面向大语言模型和 AI 应用的实时网页搜索与内容提取平台。

`ChatParallel` 为 Parallel 模型提供与 OpenAI 兼容的聊天接口。`speed` 是一种低延迟对话模型，不提供引用来源；研究模型（`lite`、`base`、`core`）可以浏览网页，并按 JSON Schema 返回结构化输出和各字段的引用来源。

> [!NOTE]
>
> `ChatParallel` 是正式类名。原来的 `ChatParallelWeb` 仍然可用，是同一个类的别名。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS/TS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| [`ChatParallel`](https://reference.langchain.com/python/langchain-parallel/chat_models/ChatParallelWeb) | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel) | ✅ | ❌ | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-parallel/month" alt="月下载量" class="rounded" /></a> | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-parallel?style=flat-square&label=%20&color=orange" alt="PyPI - 最新版本" class="rounded" /></a> |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | 图像输入 | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ❌ | ✅（研究模型） | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ |

### 选择模型 {#choosing-a-model}

| 模型 | 延迟 | 网页浏览 | 引用来源 | 结构化输出 | 适用场景 |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `speed` | 低 | ❌ | ❌ | ❌ | 基于模型参数中已有的知识进行对话。 |
| `lite` | 中 | ✅ | ✅ | ✅ | 带来源的事实查询。 |
| `base` | 中高 | ✅ | ✅ | ✅ | 带来源的中等深度研究。 |
| `core` | 较高 | ✅ | ✅ | ✅ | 带来源的多来源研究。 |

`speed` 不支持 `response_format`，因此调用它的 `with_structured_output()` 会报错并说明原因。需要将输出解析为 Pydantic 对象，或需要为各字段标注引用来源时，请使用研究模型。

## 配置 {#setup}

要访问 Parallel 模型，请安装 `langchain-parallel` 集成包，并获取 [Parallel](https://platform.parallel.ai) API 密钥。

### 安装 {#installation}

```bash pip
pip install -U langchain-parallel
```
```bash uv
uv add langchain-parallel
```

### 凭据 {#credentials}

前往 [Parallel](https://platform.parallel.ai) 注册并生成 API 密钥，然后设置 `PARALLEL_API_KEY` 环境变量：

```python
import getpass
import os

if not os.environ.get("PARALLEL_API_KEY"):
    os.environ["PARALLEL_API_KEY"] = getpass.getpass("Parallel API key:\n")
```

## 实例化 {#instantiation}

```python
from langchain_parallel import ChatParallel

llm = ChatParallel(
    model="speed",
    # timeout=None,
    # max_retries=2,
    # api_key="...",  # optional if PARALLEL_API_KEY is set
    # base_url="https://api.parallel.ai",  # default
)
```

所有可用参数见 [`ChatParallel`](https://reference.langchain.com/python/langchain-parallel/chat_models/ChatParallelWeb) API 参考。

## 调用 {#invocation}

```python
messages = [
    ("system", "You are a helpful assistant with access to real-time web information."),
    ("human", "What are the latest developments in AI?"),
]
ai_msg = llm.invoke(messages)
print(ai_msg.content)
```

## 串联调用 {#chaining}

将模型和提示模板串联起来：

```python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate(
    [
        (
            "system",
            "You are a research assistant with access to real-time web information. "
            "Answer questions about {topic} using current sources.",
        ),
        ("human", "{question}"),
    ]
)

chain = prompt | llm
chain.invoke(
    {
        "topic": "artificial intelligence",
        "question": "What are the most significant AI breakthroughs in 2026?",
    }
)
```

## 结构化输出 {#structured-output}

对于研究模型（`lite`、`base`、`core`），`ChatParallel.with_structured_output(...)` 会绑定 JSON Schema 格式的 `response_format`，并返回解析后的 Pydantic 对象或字典。由于 `speed` 会忽略 `response_format`，对其调用该方法会抛出 `ValueError`。

```python
from pydantic import BaseModel, Field

class Founder(BaseModel):
    name: str = Field(description="Full name of the founder")
    company: str = Field(description="Company they founded")

structured = ChatParallel(model="lite").with_structured_output(Founder)
parsed = structured.invoke([("human", "Who founded SpaceX?")])
print(parsed)
```

```text
name='Elon Musk' company='SpaceX'
```

支持 `method="json_schema"`（默认）、`method="json_mode"` 和 `method="function_calling"`。传入 `include_raw=True` 可以获取包含 `{"raw", "parsed", "parsing_error"}` 的完整结果并捕获解析失败：

```python
structured = ChatParallel(model="lite").with_structured_output(Founder, include_raw=True)
res = structured.invoke([("human", "Who founded SpaceX?")])
res["parsed"]          # Founder(...) or None
res["parsing_error"]   # Exception or None
res["raw"]             # original AIMessage
```

## 引用来源 {#citations}

研究模型会将各字段的引用来源、模型的推理过程和置信度标签写入 `AIMessage.response_metadata["basis"]`。`response_metadata["interaction_id"]` 可用于衔接多轮对话上下文；如果有 `system_fingerprint`，也会转发。

```python
cited = ChatParallel(model="lite").invoke([
    ("human", "Who is the current CEO of OpenAI? One sentence."),
])
print(cited.content)
print("\nbasis:", cited.response_metadata.get("basis"))
print("interaction_id:", cited.response_metadata.get("interaction_id"))
```

## 流式输出 {#streaming}

`ChatParallel` 支持逐令牌流式输出：

```python
stream = llm.stream_events(messages, version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

## 异步调用 {#async}

```python
ai_msg = await llm.ainvoke(messages)

stream = await llm.astream_events(messages, version="v3")
async for token in stream.text:
    print(token, end="", flush=True)
```

## 令牌用量 {#token-usage}

Parallel 目前不提供令牌用量元数据，`usage_metadata` 为 `None`。

```python
ai_msg = llm.invoke(messages)
print(ai_msg.usage_metadata)
# None
```

## 响应元数据 {#response-metadata}

```python
ai_msg = llm.invoke(messages)
print(ai_msg.response_metadata)
# {'model_name': 'speed', 'finish_reason': 'stop', 'created': 1764043410}
```

对于研究模型，`response_metadata` 还会包含 `basis`（各字段的引用来源）、`interaction_id`（用于衔接多轮对话），以及可用的 `system_fingerprint`。

## 错误处理 {#error-handling}

遇到常见问题时，该集成会抛出带有详细错误信息的 `ValueError`：

```python
from langchain_parallel import ChatParallel

try:
    llm = ChatParallel(api_key="invalid-key")
    response = llm.invoke([("human", "Hello")])
except ValueError as e:
    if "Authentication failed" in str(e):
        print("Invalid API key provided")
    elif "Rate limit exceeded" in str(e):
        print("API rate limit exceeded, please try again later")
```

## OpenAI 兼容性 {#openai-compatibility}

`ChatParallel` 接受许多 [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat) 参数，便于现有 OpenAI 客户端直接迁移。Parallel API 接受但会忽略 `tools`、`tool_choice`、`top_p` 和 `frequency_penalty` 等高级参数。

```python
llm = ChatParallel(
    model="speed",
    # accepted but ignored by Parallel:
    tools=[{"type": "function", "function": {"name": "example"}}],
    tool_choice="auto",
    top_p=1.0,
    frequency_penalty=0.0,
    presence_penalty=0.0,
    logit_bias={},
    seed=42,
    user="user-123",
)
```

需要结构化输出时，建议使用 `ChatParallel.with_structured_output(...)`（见[结构化输出](#structured-output)），而不是直接传入 `response_format`。该方法支持研究模型并返回解析后的对象。

## 消息处理 {#message-handling}

为满足 API 要求，集成会合并连续出现的同类型消息：

```python
from langchain.messages import HumanMessage, SystemMessage

# Consecutive system messages are automatically merged before the API call.
messages = [
    SystemMessage("You are a helpful assistant."),
    SystemMessage("Always be polite and concise."),
    HumanMessage("What is the weather like today?"),
]

response = llm.invoke(messages)
```

## API 参考 {#api-reference}

详情请参阅 [`ChatParallel`](https://reference.langchain.com/python/langchain-parallel/chat_models/ChatParallelWeb) API 参考或 [Parallel 聊天 API 快速入门](https://docs.parallel.ai/chat-api/chat-quickstart)。
