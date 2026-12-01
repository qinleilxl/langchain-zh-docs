---
title: "ChatNVIDIA integration"
titleZh: "ChatNVIDIA 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/nvidia_ai_endpoints"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatNVIDIA 和 ChatNVIDIADynamo 聊天模型。"
integration:
  name: ChatNVIDIA
  pypi: langchain-nvidia-ai-endpoints
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatNVIDIA 集成

本文介绍 NVIDIA [聊天模型](/oss/langchain/models)的入门用法。`ChatNVIDIA` 的全部功能与配置见 [API 参考](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/chat_models/ChatNVIDIA)。

## 概览 {#overview}

`langchain-nvidia-ai-endpoints` 软件包提供聊天模型与嵌入模型的 LangChain 集成。这些模型基于 [NVIDIA AI 基础模型](https://www.nvidia.com/en-us/ai-data-science/foundation-models/)，托管在 [NVIDIA API Catalog](https://build.nvidia.com/)。

可以从 [Nemotron](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/) 开始。这个开放模型系列专为智能体式 AI 构建。Nemotron 采用混合 Mamba-Transformer 专家混合架构，具备较高的准确率，吞吐量最高可达同类模型的三倍，上下文窗口最长可达 100 万令牌。模型权重、训练数据及实现方案均按 NVIDIA Open Model License 公开发布。

NVIDIA AI 基础模型运行在 NIM 微服务上。其容器镜像通过 [NVIDIA NGC Catalog](https://catalog.ngc.nvidia.com/) 分发，提供与 OpenAI 兼容的标准 API，并以 TensorRT-LLM 优化吞吐量。可通过托管的 [NVIDIA API Catalog](https://build.nvidia.com/) 调用，也可持 NVIDIA AI Enterprise 许可证在本地部署。

本文说明如何通过 LangChain 的 `ChatNVIDIA` 调用 NVIDIA 模型，包括 Nemotron 和 API Catalog 中的其他模型。

如何通过此 API 访问嵌入模型，请参阅 [`NVIDIAEmbeddings`](/oss/integrations/embeddings/nvidia_ai_endpoints) 文档。

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatNVIDIA`](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/chat_models/ChatNVIDIA) | [`langchain-nvidia-ai-endpoints`](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints) | 测试版 | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain_nvidia_ai_endpoints?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain_nvidia_ai_endpoints?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ |

## 安装软件包 {#install-the-package}

```bash
pip install -qU langchain-nvidia-ai-endpoints langchain
```

## 访问 NVIDIA API Catalog {#access-the-nvidia-api-catalog}

要访问 NVIDIA API Catalog，请执行以下步骤：

1. 在 [NVIDIA API Catalog](https://build.nvidia.com/) 创建免费账号并登录。
2. 点击个人资料图标，再点击 **API Keys（API 密钥）**，打开密钥页面。
3. 点击 **Generate API Key（生成 API 密钥）**，打开生成密钥窗口。
4. 点击 **Generate Key（生成密钥）**。看到 **API Key Granted（已授予 API 密钥）** 后，即可查看密钥。
5. 复制密钥，并将它保存为 `NVIDIA_API_KEY`。
6. 使用下列代码验证密钥。

```python
import getpass
import os

if os.environ.get("NVIDIA_API_KEY", "").startswith("nvapi-"):
    print("Valid NVIDIA_API_KEY already in environment. Delete to reset")
else:
    nvapi_key = getpass.getpass("NVAPI Key (starts with nvapi-): ")
    assert nvapi_key.startswith(
        "nvapi-"
    ), f"{nvapi_key[:5]}... is not a valid key"
    os.environ["NVIDIA_API_KEY"] = nvapi_key
```

现在可以用密钥访问 NVIDIA API Catalog 的端点。

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

## 实例化 {#instantiation}

现在可以访问 NVIDIA API Catalog 中的模型。智能体和推理任务推荐从 [Nemotron](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/) 系列开始：

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA

# Nemotron 3 Ultra - frontier reasoning and agentic workflows
llm = ChatNVIDIA(model="nvidia/nemotron-3-ultra-550b-a55b")
```

传入模型 ID 即可使用 API Catalog 中的其他任意模型：

```python
llm = ChatNVIDIA(model="mistralai/mixtral-8x7b-instruct-v0.1")
```

## 调用 {#invocation}

```python
result = llm.invoke("Write a ballad about LangChain.")
print(result.content)
```

## 开启思考模式 {#enable-thinking-mode}

部分 NVIDIA 推理模型支持配置思考模式。向 `invoke` 传入 `thinking_mode=True`，即可为单次请求开启思考：

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA

model = ChatNVIDIA(model="nvidia/nemotron-3-nano-30b-a3b")

response = model.invoke("Solve this step by step: 17 * 23", thinking_mode=True)
print(response.content_blocks)
```

如果需要可重复使用、且已开启思考的可运行对象，请使用 `with_thinking_mode`：

```python
thinking_model = model.with_thinking_mode(enabled=True)
response = thinking_model.invoke("Solve this step by step: 17 * 23")
```

要列出已知支持思考模式的模型，请调用 `get_available_models` 并检查 `supports_thinking`。该方法查询 NVIDIA 的模型列表 API，再筛选返回的模型元数据：

```python
thinking_models = [
    model for model in ChatNVIDIA.get_available_models() if model.supports_thinking
]
```

`ChatNVIDIA` 会将 `thinking_mode=True` 转换为所选模型要求的控制方式。部分模型使用请求参数，例如 `chat_template_kwargs={"enable_thinking": True}`；另一些模型通过提示控制，LangChain 会在系统消息后附加模型专用的思考前缀，如果没有系统消息就创建一条。若模型同时配置两种方式，优先采用请求参数。

不要在构造 `ChatNVIDIA` 时传入 `thinking_mode=True`。未知的构造参数会被放入原始 `model_kwargs`，直接合并到 API 请求体中。思考模式的转换只适用于调用时传入或预先绑定的关键字参数，所以请使用下列方式之一：

```python
response = model.invoke("Solve this step by step: 17 * 23", thinking_mode=True)
```

```python
thinking_model = model.with_thinking_mode(enabled=True)
response = thinking_model.invoke("Solve this step by step: 17 * 23")
```

## 使用 Nemotron 3.5 Super VL {#use-nemotron-35-super-vl}

Nemotron 3.5 Super VL 可通过 `ChatNVIDIA` 接收文本和图像输入。它可用于聊天、生成结构化输出，或作为深度智能体的模型。

以下示例使用连接器注册的模型 ID，将补全上限设为 8,192 个令牌，并显式开启思考：

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA

super_model = ChatNVIDIA(
    model="nvidia/nemotron-3.5-super-vl-120b-a12b",
    max_completion_tokens=8192,
    chat_template_kwargs={"enable_thinking": True},
)
response = super_model.invoke("Plan a three-step research workflow for competitive analysis.")
print(response.content_blocks)
```

### 返回结构化输出 {#return-structured-output}

向 `with_structured_output` 传入 JSON Schema，即可将回复解析为字典：

```python
schema = {
    "type": "object",
    "properties": {"city": {"type": "string"}},
    "required": ["city"],
    "additionalProperties": False,
}
structured_model = super_model.with_structured_output(schema)
response = structured_model.invoke("Return Denver as the city.")
print(response["city"])
```

如果要关闭此结构化输出可运行对象的思考模式，请在调用 `with_structured_output` 后绑定请求参数：

```python
non_thinking_model = structured_model.bind(
    chat_template_kwargs={"enable_thinking": False}
)
response = non_thinking_model.invoke("Return Denver as the city.")
print(response["city"])
```

### 描述图像 {#describe-an-image}

编码本地 PNG 图像，将其放入[标准图像内容块](/oss/langchain/messages#multimodal)。请将 `photo.png` 换成实际图像的路径：

```python
import base64
from pathlib import Path

from langchain.messages import HumanMessage

image = base64.b64encode(Path("photo.png").read_bytes()).decode("ascii")
message = HumanMessage(content=[
    {"type": "text", "text": "Describe this image."},
    {"type": "image", "base64": image, "mime_type": "image/png"},
])
response = super_model.invoke([message])
print(response.content_blocks)
```

### 与 Deep Agents 配合使用 {#use-with-deep-agents}

[Deep Agents](/oss/deepagents/overview) 提供内置的智能体循环和工具。安装 `deepagents`，然后将 `super_model` 传给 `create_deep_agent`：

```bash
pip install deepagents
```

```python
from deepagents import create_deep_agent

agent = create_deep_agent(model=super_model)
result = agent.invoke({
    "messages": [{
        "role": "user",
        "content": "Plan a three-step research workflow for competitive analysis.",
    }]
})
print(result["messages"][-1].content_blocks)
```

此示例使用默认的 Deep Agents 运行框架，未配置专用的模型能力说明。要向智能体询问图像，可复用图像示例中的 `message`：

```python
result = agent.invoke({"messages": [message]})
print(result["messages"][-1].content_blocks)
```

要使用终端编程智能体，请按照 [Deep Agents Code 的 NVIDIA Build 设置指南](/oss/deepagents/code/providers#use-nemotron-3-5-super-vl-on-nvidia-build)配置。

## 使用 NVIDIA NIM 微服务自行托管 {#self-host-with-nvidia-nim-microservices}

准备部署 AI 应用时，可以用 NVIDIA NIM 自行托管模型。更多信息见 [NVIDIA NIM 微服务](https://www.nvidia.com/en-us/ai-data-science/products/nim-microservices/)。

下列代码连接到本地托管的 NIM 微服务。

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA, NVIDIAEmbeddings, NVIDIARerank

# Connect to a chat NIM running at localhost:8000, specifying a model
llm = ChatNVIDIA(base_url="http://localhost:8000/v1", model="nvidia/nemotron-3-ultra-550b-a55b")

# Connect to an embedding NIM running at localhost:8080
embedder = NVIDIAEmbeddings(base_url="http://localhost:8080/v1")

# Connect to a reranking NIM running at localhost:2016
ranker = NVIDIARerank(base_url="http://localhost:2016/v1")
```

## 流式输出、批处理与异步调用 {#stream-batch-and-async}

这些模型原生支持流式输出。与所有 LangChain 大语言模型一样，它们提供并发处理请求的批量方法，以及普通调用、流式调用和批量调用的异步方法。以下是几个示例。

```python
print(llm.batch(["What's 2*3?", "What's 2*6?"]))
# Or via the async API
# await llm.abatch(["What's 2*3?", "What's 2*6?"])
```

```python
stream = llm.stream_events("How far can a seagull fly in one day?", version="v3")
for token in stream.text:
    # Show the token separations
    print(token, end="|")
```

```python
stream = await llm.astream_events(
    "How long does it take for monarch butterflies to migrate?", version="v3"
)
async for token in stream.text:
    print(token, end="|")
```

## 支持的模型 {#supported-models}

查询 `available_models` 仍会返回 API 凭据可以访问的所有其他模型。

`playground_` 前缀是可选的。

```python
ChatNVIDIA.get_available_models()
# llm.get_available_models()
```

## 模型类型 {#model-types}

上述模型均受支持，可通过 `ChatNVIDIA` 访问。

部分类型的模型支持专用提示方式和聊天消息。下面介绍几种常见类型。

**要了解特定模型，请查看相应 AI 基础模型的 API 栏目，[这里是一个示例](https://catalog.ngc.nvidia.com/orgs/nvidia/teams/ai-foundation/models/codellama-13b/api)。**

### 面向智能体式 AI 的 Nemotron 模型 {#nemotron-models-for-agentic-ai}

[Nemotron](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/) 是 NVIDIA 专为智能体工作流构建的开放模型系列。主要特点：

- **效率**：混合 Mamba-Transformer 专家混合架构，吞吐量最高可达同类稠密模型的三倍。
- **长上下文**：原生支持最长 100 万令牌的上下文窗口。
- **智能体推理**：针对多步规划、工具使用和自主软件工程任务进行训练。
- **开放**：模型权重、训练方案和精选数据集按 NVIDIA Open Model License 公开发布。


```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_nvidia_ai_endpoints import ChatNVIDIA

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful research assistant. Think step by step."),
        ("user", "{input}"),
    ]
)
chain = prompt | ChatNVIDIA(model="nvidia/nemotron-3-ultra-550b-a55b") | StrOutputParser()

for txt in chain.stream({"input": "What are the key considerations when designing a multi-agent RAG system?"}):
    print(txt, end="")
```

### 通用聊天 {#general-chat}

`meta/llama3-8b-instruct` 和 `mistralai/mixtral-8x22b-instruct-v0.1` 是用途广泛的通用模型，可处理任意 LangChain 聊天消息。示例如下。

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_nvidia_ai_endpoints import ChatNVIDIA

prompt = ChatPromptTemplate.from_messages(
    [("system", "You are a helpful AI assistant named Fred."), ("user", "{input}")]
)
chain = prompt | ChatNVIDIA(model="nvidia/nemotron-3-ultra-550b-a55b") | StrOutputParser()

for txt in chain.stream({"input": "What's your name?"}):
    print(txt, end="")
```

### 代码生成 {#code-generation}

这类模型接受与普通聊天模型相同的参数和输入结构，但通常更擅长代码生成和结构化代码任务，例如 `meta/codellama-70b`。

```python
prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are an expert coding AI. Respond only in valid python; no narration whatsoever.",
        ),
        ("user", "{input}"),
    ]
)
chain = prompt | ChatNVIDIA(model="meta/codellama-70b") | StrOutputParser()

for txt in chain.stream({"input": "How do I solve this fizz buzz problem?"}):
    print(txt, end="")
```

## 多模态 {#multimodal}

NVIDIA 也支持多模态输入。可以同时传入图像和文本供模型推理。`nvidia/neva-22b` 是支持多模态输入的一个例子。

用法示例如下：

```python
import IPython
import requests

image_url = "https://www.nvidia.com/content/dam/en-zz/Solutions/research/ai-playground/nvidia-picasso-3c33-p@2x.jpg"  ## Large Image
image_content = requests.get(image_url).content

IPython.display.Image(image_content)
```

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA

llm = ChatNVIDIA(model="nvidia/neva-22b")
```

#### 通过 URL 传入图像 {#passing-an-image-as-a-url}

```python
from langchain.messages import HumanMessage

llm.invoke(
    [
        HumanMessage(
            content=[
                {"type": "text", "text": "Describe this image:"},
                {"type": "image_url", "image_url": {"url": image_url}},
            ]
        )
    ]
)
```

#### 以 Base64 编码字符串传入图像 {#passing-an-image-as-a-base64-encoded-string}

目前，为支持上例中的较大图像，客户端会额外处理。对于较小的图像，可像下面这样直接传入，以便理解底层过程：

```python
import IPython
import requests

image_url = "https://picsum.photos/seed/kitten/300/200"
image_content = requests.get(image_url).content

IPython.display.Image(image_content)
```

```python
import base64

from langchain.messages import HumanMessage

## Works for simpler images. For larger images, see actual implementation
b64_string = base64.b64encode(image_content).decode("utf-8")

llm.invoke(
    [
        HumanMessage(
            content=[
                {"type": "text", "text": "Describe this image:"},
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:image/png;base64,{b64_string}"},
                },
            ]
        )
    ]
)
```

#### 将图像直接内联到字符串 {#directly-within-the-string}

NVIDIA API 允许把 Base64 编码图像内联到 `<img/>` HTML 标签中。此格式不能在其他大语言模型之间通用，但可以在请求 NVIDIA 模型时直接这样写。

```python
base64_with_mime_type = f"data:image/png;base64,{b64_string}"
llm.invoke(f'What\'s in this image?\n<img src="{base64_with_mime_type}" />')
```

## 在 `RunnableWithMessageHistory` 中使用 {#example-usage-within-a-runnablewithmessagehistory}

与其他集成一样，`ChatNVIDIA` 可以配合 RunnableWithMessageHistory 等聊天工具使用，类似于 `ConversationChain`。下例将 [LangChain 的 `RunnableWithMessageHistory`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory) 用于 `mistralai/mixtral-8x22b-instruct-v0.1` 模型。

```python
pip install -qU langchain
```

```python
from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.runnables.history import RunnableWithMessageHistory

# store is a dictionary that maps session IDs to their corresponding chat histories.
store = {}  # memory is maintained outside the chain


# A function that returns the chat history for a given session ID.
def get_session_history(session_id: str) -> InMemoryChatMessageHistory:
    if session_id not in store:
        store[session_id] = InMemoryChatMessageHistory()
    return store[session_id]


chat = ChatNVIDIA(
    model="nvidia/nemotron-3-ultra-550b-a55b",
    temperature=0.1,
    max_tokens=100,
    top_p=1.0,
)

#  Define a RunnableConfig object, with a `configurable` key. session_id determines thread
config = {"configurable": {"session_id": "1"}}

conversation = RunnableWithMessageHistory(
    chat,
    get_session_history,
)

conversation.invoke(
    "Hi I'm Srijan Dubey.",  # input or query
    config=config,
)
```

```python
conversation.invoke(
    "I'm doing well! Just having a conversation with an AI.",
    config=config,
)
```

```python
conversation.invoke(
    "Tell me about yourself.",
    config=config,
)
```

## 工具调用 {#tool-calling}

从 v0.2 开始，`ChatNVIDIA` 支持 [`bind_tools`](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/chat_models/ChatNVIDIA#member-bind_tools-2)。

`ChatNVIDIA` 可接入 [build.nvidia.com](https://build.nvidia.com) 上的各类模型以及本地 NIM。并非所有模型都接受过工具调用训练。试验或开发应用时，请选用支持工具调用的模型。

可通过以下方式列出已知支持工具调用的模型：

```python
tool_models = [
    model for model in ChatNVIDIA.get_available_models() if model.supports_tools
]
tool_models
```

选择支持工具调用的模型后，可按以下方式使用：

```python
from langchain.tools import tool
from pydantic import Field


@tool
def get_current_weather(
    location: str = Field(description="The location to get the weather for."),
):
    """Get the current weather for a location."""
    ...


llm = ChatNVIDIA(model=tool_models[0].id).bind_tools(tools=[get_current_weather])
response = llm.invoke("What is the weather in Boston?")
response.tool_calls
```

更多示例见[如何使用聊天模型调用工具](/oss/langchain/tools)。

## 配合 NVIDIA Dynamo 使用 {#use-with-nvidia-dynamo}

[NVIDIA Dynamo](https://developer.nvidia.com/dynamo) 是分布式推理服务框架，用于在数据中心规模的多节点环境中部署模型。它将推理各阶段分配到不同 GPU，将请求智能路由到适合的 GPU 以避免重复计算，并借助更经济的存储层缓存数据以扩展显存容量，从而简化和自动化分布式服务的配置。

`ChatNVIDIADynamo` 可直接取代 `ChatNVIDIA`，并自动将 `nvext.agent_hints` 注入每个请求。这些提示向 Dynamo 部署提供以下信息：

- **`osl`**（输出序列长度）：预期的令牌数，方便调度器规划内存分配。
- **`iat`**（到达间隔）：请求到达的预计间隔，方便路由器提前判断负载。
- **`latency_sensitivity`**：请求对延迟的敏感程度，使交互请求优先获得路由。
- **`priority`**：请求优先级，使后台任务可以为关键路径请求让路。

每个请求都会自动生成唯一的 `prefix_id`，路由器可用它跟踪 KV 缓存亲和性。

> [!NOTE]
>
> 本节假设已有正在运行的 [NVIDIA Dynamo 部署](https://docs.nvidia.com/dynamo/latest/)。


### 基本用法 {#basic-usage}

将 `ChatNVIDIA` 替换为 `ChatNVIDIADynamo`，每个请求就会自动包含路由提示。两者支持相同的 `ChatNVIDIA` 标准参数。

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA, ChatNVIDIADynamo

BASE_URL = "http://localhost:8099/v1"
MODEL = "your-model-name"

# Standard ChatNVIDIA — no Dynamo hints
llm_standard = ChatNVIDIA(base_url=BASE_URL, model=MODEL)

# ChatNVIDIADynamo — identical interface, automatically injects agent_hints
llm = ChatNVIDIADynamo(base_url=BASE_URL, model=MODEL)

result = llm.invoke("What is KV cache optimization?")
print(result.content)
```

除 `ChatNVIDIA` 支持的参数外，`ChatNVIDIADynamo` 还接受四个参数：

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `osl` | `int` | `512` | 预期输出序列长度（令牌数） |
| `iat` | `int` | `250` | 预期请求到达间隔（毫秒） |
| `latency_sensitivity` | `float` | `1.0` | 延迟敏感度越高，路由越优先 |
| `priority` | `int` | `1` | 数值越低，调度优先级越高 |

### 在构造时设置默认值 {#set-defaults-at-construction-time}

可在创建模型实例时配置 Dynamo 提示。如果实例始终承担固定角色，例如高优先级的交互助手或低优先级的后台摘要器，这种方式很实用。

```python
# High-priority: short responses, latency-critical
llm_critical = ChatNVIDIADynamo(
    base_url=BASE_URL,
    model=MODEL,
    osl=20,
    priority=0,
    latency_sensitivity=10.0,
)

# Low-priority: long responses, latency-tolerant
llm_background = ChatNVIDIADynamo(
    base_url=BASE_URL,
    model=MODEL,
    osl=512,
    priority=10,
    latency_sensitivity=0,
)
```

### 在调用时覆盖设置 {#override-per-invocation}

每次调用时也可覆盖 Dynamo 参数。一个模型实例需要处理不同类型的请求时，可使用此方式。

```python
result = llm.invoke(
    "Classify this as positive or negative: 'I love this product!'",
    osl=10,
    iat=100,
    latency_sensitivity=1.0,
    priority=10,
)
print(result.content)
```

### 使用 Dynamo 提示进行流式调用 {#stream-with-dynamo-hints}

初始的流式请求会携带 Dynamo 提示。Dynamo 在开始流式传输令牌前，用这些提示选择合适的工作节点。

```python
stream = llm_critical.stream_events("Give a one-sentence summary of GPU computing.", version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

### 检查请求体 {#inspect-the-payload}

调试时，可以使用内部方法 `_get_payload` 检查 `ChatNVIDIADynamo` 发往 NIM 端点的完整请求体。

```python
import json

payload = llm_critical._get_payload(
    inputs=[{"role": "user", "content": "Hello!"}],
    stop=None,
)
print(json.dumps(payload["nvext"], indent=2))
```

这会输出 `nvext.agent_hints` 部分：

```json
{
  "agent_hints": {
    "prefix_id": "langchain-dynamo-a1b2c3d4e5f6",
    "osl": 20,
    "iat": 250,
    "latency_sensitivity": 1.0,
    "priority": 10
  }
}
```


## API 参考 {#api-reference}

有关 `ChatNVIDIA` 所有功能和配置的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/chat_models/ChatNVIDIA)。

## 相关主题 {#related-topics}

- [软件包 `langchain-nvidia-ai-endpoints` 的 `README`](https://github.com/langchain-ai/langchain-nvidia/blob/main/libs/ai-endpoints/README.md)
- [Nemotron 模型系列](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/)：面向智能体式 AI 的 NVIDIA 开放模型。
- [NVIDIA API Catalog](https://build.nvidia.com/explore/discover)：浏览及试用所有可用模型。
- [大语言模型的 NVIDIA NIM 概览](https://docs.nvidia.com/nim/large-language-models/latest/introduction.html)
- [NeMo Retriever 嵌入 NIM 概览](https://docs.nvidia.com/nim/nemo-retriever/text-embedding/latest/overview.html)
- [NeMo Retriever 重排序 NIM 概览](https://docs.nvidia.com/nim/nemo-retriever/text-reranking/latest/overview.html)
- [用于 RAG 工作流的 `NVIDIAEmbeddings` 模型](/oss/integrations/embeddings/nvidia_ai_endpoints)
- [NVIDIA 提供商文档](/oss/integrations/providers/nvidia)
- [用 NVIDIA OpenShell 为智能体提供沙箱](/oss/integrations/providers/nvidia#sandboxed-agents-with-openshell)
- [智能体工作流后训练](/oss/integrations/providers/nvidia#post-training-agent-workflows)
- [NVIDIA Dynamo](https://developer.nvidia.com/dynamo)：开源推理框架。
- [Dynamo 快速入门](https://docs.nvidia.com/dynamo/latest/)：启动并运行本地部署。
- [感知 KV 缓存的路由](https://docs.nvidia.com/dynamo/latest/user-guides/kv-cache-aware-routing)：智能路由器的工作方式。
