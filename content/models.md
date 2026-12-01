---
title: "Models"
titleZh: "模型"
source: https://docs.langchain.com/oss/python/langchain/models
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 模型

> 初始化并配置聊天模型。聊天模型是 LangChain 智能体的推理核心，可支持工具调用、结构化输出和多模态输入。

[大语言模型（LLM）](https://en.wikipedia.org/wiki/Large_language_model)能够理解和生成人类语言，无需针对每项任务单独训练，便可写作、翻译、总结和回答问题。

除了生成文本，许多模型还支持：

* [工具调用（tool calling）](#tool-calling)：调用外部工具，例如查询数据库或请求 API，并用结果生成回答。
* [结构化输出（structured output）](#structured-output)：让模型按预先定义的格式返回响应。
* [多模态（multimodality）](#multimodal)：处理及返回图像、音频、视频等非文本数据。
* [推理（reasoning）](#reasoning)：分多个步骤推理并得出结论。

模型是[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)的推理核心。它驱动智能体的决策过程，决定调用哪些工具、如何解读结果，以及何时给出最终答案。

模型的质量和能力直接影响智能体的基础可靠性和性能。不同模型擅长不同任务：有的更善于遵循复杂指令，有的擅长结构化推理，还有的支持更长的上下文窗口，能处理更多信息。

借助 LangChain 的标准模型接口，你可以访问来自多家供应商的集成，方便试用和切换模型，找到适合自身场景的方案。

如需查看特定供应商的集成方式及能力，请参阅其[聊天模型页面](https://docs.langchain.com/oss/python/integrations/chat.md)。

> [!TIP]
>
> [LangSmith](https://docs.langchain.com/langsmith/observability.md) 可以追踪每次模型调用，帮助你比较供应商、查看工具路由和排查故障。请参阅[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成设置。
>
> 也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 基本用法 {#basic-usage}

模型有两种用法：

1. **用于智能体**：创建[智能体](https://docs.langchain.com/oss/python/langchain/agents.md#model)时，可以动态指定模型。
2. **独立使用**：直接在智能体循环外调用模型，处理文本生成、分类、提取等任务，无需智能体框架。

两种场景共用同一套模型接口，因此可以先做简单的实现，再按需扩展到更复杂的智能体工作流。

### 初始化模型 {#initialize-a-model}

在 LangChain 中独立使用模型，最简单的方式是通过 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 初始化所选供应商的聊天模型。示例如下：


<details><summary>OpenAI</summary>


参阅 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openai/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain[openai]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[openai]"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

os.environ["OPENAI_API_KEY"] = "sk-..."

model = init_chat_model("gpt-6.1-sol")
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain_openai import ChatOpenAI

os.environ["OPENAI_API_KEY"] = "sk-..."

model = ChatOpenAI(model="gpt-6.1-sol")
```

</details>



<details><summary>Anthropic</summary>


参阅 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain[anthropic]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[anthropic]"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

os.environ["ANTHROPIC_API_KEY"] = "sk-..."

model = init_chat_model("claude-sonnet-4-6")
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain_anthropic import ChatAnthropic

os.environ["ANTHROPIC_API_KEY"] = "sk-..."

model = ChatAnthropic(model="claude-sonnet-4-6")
```

</details>



<details><summary>Azure</summary>


参阅 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/azure_chat_openai/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain[openai]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[openai]"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

os.environ["AZURE_OPENAI_API_KEY"] = "..."
os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"

model = init_chat_model(
    "azure_openai:gpt-6.1-sol",
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
)
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain_openai import AzureChatOpenAI

os.environ["AZURE_OPENAI_API_KEY"] = "..."
os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"

model = AzureChatOpenAI(
    model="gpt-6.1-sol",
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"]
)
```

</details>



<details><summary>Google Gemini</summary>


参阅 [Google GenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain[google-genai]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[google-genai]"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

os.environ["GOOGLE_API_KEY"] = "..."

model = init_chat_model("google_genai:gemini-4-hydrogen")
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain_google_genai import ChatGoogleGenerativeAI

os.environ["GOOGLE_API_KEY"] = "..."

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")
```

</details>



<details><summary>AWS Bedrock</summary>


参阅 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/bedrock/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain[aws]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[aws]"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

# Follow the steps here to configure your credentials:
# https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html

model = init_chat_model(
    "us.anthropic.claude-sonnet-4-6",
    model_provider="bedrock_converse",
)
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_aws import ChatBedrock

model = ChatBedrock(model="us.anthropic.claude-sonnet-4-6")
```

</details>



<details><summary>HuggingFace</summary>


参阅 [HuggingFace 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/huggingface/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain[huggingface]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[huggingface]"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."

model = init_chat_model(
    "microsoft/Phi-3-mini-4k-instruct",
    model_provider="huggingface",
    temperature=0.7,
    max_tokens=1024,
)
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint

os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."

llm = HuggingFaceEndpoint(
    repo_id="microsoft/Phi-3-mini-4k-instruct",
    temperature=0.7,
    max_length=1024,
)
model = ChatHuggingFace(llm=llm)
```

</details>



<details><summary>OpenRouter</summary>


参阅 [OpenRouter 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openrouter/)。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "langchain-openrouter"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain-openrouter"
```

```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain.chat_models import init_chat_model

os.environ["OPENROUTER_API_KEY"] = "sk-..."

model = init_chat_model(
    "auto",
    model_provider="openrouter",
)
```

```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from langchain_openrouter import ChatOpenRouter

os.environ["OPENROUTER_API_KEY"] = "sk-..."

model = ChatOpenRouter(model="auto")
```

</details>


```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = model.invoke("Why do parrots talk?")
```

参阅 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) API 参考，了解包括如何传入模型[参数](#parameters)在内的更多详情。

### 支持的供应商和模型 {#supported-providers-and-models}

LangChain 通过专门的集成包支持各大模型供应商。各供应商包实现相同的标准接口，切换供应商时无需改写应用逻辑。供应商包会把模型名直接交给供应商 API，所以新模型名可以立即使用，无需更新 LangChain。

浏览[支持的供应商完整列表](https://docs.langchain.com/oss/python/integrations/providers/overview.md)，或阅读[供应商和模型](https://docs.langchain.com/oss/python/concepts/providers-and-models.md)，了解供应商、集成包和模型名如何配合使用。

### 主要方法 {#key-methods}

> [`invoke`：调用](#invoke)
>
> 模型接收消息作为输入，生成完整响应后返回消息。

> [`stream`：流式输出](#stream)
>
> 调用模型，并在生成过程中实时返回输出。

> [`batch`：批量调用](#batch)
>
> 将多个请求组成一批发送给模型，提高处理效率。

> [!INFO]
>
> 除聊天模型外，LangChain 也支持嵌入模型（embedding model）和向量存储等相关技术。详见[集成目录](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

## 参数 {#parameters}

聊天模型接收用于配置其行为的参数。完整的参数列表因模型和供应商而异，常用的标准参数包括：

**`model`**，字符串，必填。

要使用的模型名称或标识符。也可以用 `{model_provider}:{model}` 格式将供应商和模型合在一个参数里，例如 `openai:o1`。

**`api_key`**，字符串。

用于向模型供应商验证身份的密钥，通常在注册并获取模型访问权限时发放。常用的设置方式是环境变量，即在程序之外由操作系统或微服务设置的变量。

**`temperature`**，数值。

控制模型输出的随机性。值越高，回答通常越多样；值越低，回答通常越确定。

**`max_tokens`**，数值。

限制响应中的 token 总数，从而控制输出长度。Token 是模型读取和生成内容时的基本单位，各供应商的切分方式不同，一个 token 可以是整个词，也可以只是词的一部分。

**`timeout`**，数值。

等待模型响应的最长时间，单位为秒。超过后取消请求。

**`max_retries`**，数值，默认值为 6。

因网络超时、速率限制等问题失败时，重新发送请求的最大次数。重试采用带随机抖动的指数退避。网络错误、速率限制（429）和服务器错误（5xx）会自动重试；401（未授权）、404 等客户端错误不会重试。若网络不稳定且[智能体](https://docs.langchain.com/oss/python/deepagents/overview.md)任务运行时间较长，可考虑提高到 10–15 次。

使用 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 时，可将这些参数直接作为 `**kwargs`（任意关键字参数）传入：

```python Initialize using model parameters theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model = init_chat_model(
    "claude-sonnet-4-6",
    # Kwargs passed to the model:
    temperature=0.7,
    timeout=30,
    max_tokens=1000,
    max_retries=6,  # Default; increase for unreliable networks
)
```

### 连接容错 {#connection-resilience}

大多数 LangChain 聊天模型集成会采用指数退避自动重试失败的 API 请求，包括网络错误、速率限制（429）和服务器错误（5xx）。401（未授权）、404 等客户端错误不会重试。

默认重试次数取决于具体集成。例如，`ChatOpenAI` 和 `ChatAnthropic` 最多重试 **2 次**，`ChatGoogleGenerativeAI` 最多重试 **6 次**，而 `ChatOllama` 不重试。

可以在创建模型时调整 `max_retries` 和 `timeout`，再把模型实例传给 `create_agent`、`create_deep_agent`，或独立调用该实例：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "google_genai:gemini-4-hydrogen",
    max_retries=10,  # Increase for unreliable networks (default: 6)
    timeout=120,  # Seconds; increase for slow connections
)
```

> [!TIP]
>
> 若网络不稳定且智能体图运行时间较长，可考虑提高 `max_retries`（例如 10–15），并配置[检查点保存器（checkpointer）](https://docs.langchain.com/oss/python/langgraph/persistence.md)，避免故障时丢失执行进度。

> [!NOTE]
>
> 各聊天模型集成可能还提供额外参数，用来控制该供应商独有的功能。
>
> 例如，[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 通过 `use_responses_api` 选择使用 OpenAI Responses API 还是 Completions API。
>
> 如需查看特定聊天模型支持的全部参数，请查阅[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)。

***

## 调用方式 {#invocation}

聊天模型只有被调用才会生成输出。主要有三种调用方法，适用于不同场景。

### 单次调用（invoke） {#invoke}

最直接的调用方式是使用 [`invoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke)，传入一条消息或消息列表。

```python Single message theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = model.invoke("Why do parrots have colorful feathers?")
print(response)
```

可以向聊天模型传入消息列表，用来表示对话历史。每条消息的角色告诉模型该消息在对话中由谁发出。

有关角色、类型和内容的详情，请参阅[消息指南](https://docs.langchain.com/oss/python/langchain/messages.md)。

```python Dictionary format theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
conversation = [
    {"role": "system", "content": "You are a helpful assistant that translates English to French."},
    {"role": "user", "content": "Translate: I love programming."},
    {"role": "assistant", "content": "J'adore la programmation."},
    {"role": "user", "content": "Translate: I love building applications."}
]

response = model.invoke(conversation)
print(response)  # AIMessage("J'adore créer des applications.")
```

```python Message objects theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import HumanMessage, AIMessage, SystemMessage

conversation = [
    SystemMessage("You are a helpful assistant that translates English to French."),
    HumanMessage("Translate: I love programming."),
    AIMessage("J'adore la programmation."),
    HumanMessage("Translate: I love building applications.")
]

response = model.invoke(conversation)
print(response)  # AIMessage("J'adore créer des applications.")
```

> [!NOTE]
>
> 如果调用返回的是字符串，请确认你用的是聊天模型，而不是旧式的文本补全 LLM；后者会直接返回字符串。LangChain 的聊天模型类名称以 `Chat` 开头，例如 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI)。

### 流式输出（stream） {#stream}

大多数模型可以在生成内容的同时流式返回输出。逐步显示内容能明显改善体验，尤其是在回答较长时。

调用 [`stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream) 会返回一个迭代器（可按顺序逐个访问集合中各项的对象），在每个输出片段生成后立即产出它。可以用循环实时处理这些片段：

```python Basic text streaming theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in model.stream("Why do parrots have colorful feathers?"):
    print(chunk.text, end="|", flush=True)
```

```python Stream tool calls, reasoning, and other content theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in model.stream("What color is the sky?"):
    for block in chunk.content_blocks:
        if block["type"] == "reasoning" and (reasoning := block.get("reasoning")):
            print(f"Reasoning: {reasoning}")
        elif block["type"] == "tool_call_chunk":
            print(f"Tool call chunk: {block}")
        elif block["type"] == "text":
            print(block["text"])
        else:
            ...
```

[`invoke()`](#invoke) 等模型完成全部生成后才返回一条 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)；`stream()` 则返回多个 [`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk) 对象，每个对象包含一部分输出文本。这些片段可通过相加合并成完整消息：

```python Construct an AIMessage theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
full = None  # None | AIMessageChunk
for chunk in model.stream("What color is the sky?"):
    full = chunk if full is None else full + chunk
    print(full.text)

# The
# The sky
# The sky is
# The sky is typically
# The sky is typically blue
# ...

print(full.content_blocks)
# [{"type": "text", "text": "The sky is typically blue..."}]
```

合并后的消息可与 [`invoke()`](#invoke) 生成的消息同样处理。例如，可将其纳入消息历史，作为对话上下文重新传给模型。

> [!WARNING]
>
> 程序中的每一步都能处理流式片段时，才能使用流式输出。例如，如果应用必须先把完整输出存入内存才能处理，它就不具备流式处理能力。

> **流式输出进阶**
>
> > **流式事件**
> >
> > LangChain 聊天模型也可以通过 `astream_events()` 流式返回带有明确类型的事件。
> >
> > 这使得按事件类型和其他元数据筛选更容易，同时会在后台聚合完整消息。见下例。
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > async for event in model.astream_events("Hello"):
> >
> >     if event["event"] == "on_chat_model_start":
> >         print(f"Input: {event['data']['input']}")
> >
> >     elif event["event"] == "on_chat_model_stream":
> >         print(f"Token: {event['data']['chunk'].text}")
> >
> >     elif event["event"] == "on_chat_model_end":
> >         print(f"Full message: {event['data']['output'].text}")
> >
> >     else:
> >         pass
> > ```
> >
> > ```txt theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > Input: Hello
> > Token: Hi
> > Token:  there
> > Token: !
> > Token:  How
> > Token:  can
> > Token:  I
> > ...
> > Full message: Hi there! How can I help today?
> > ```
> >
> > > [!TIP]
> > >
> > > 事件类型及其他细节见 [`astream_events()` API 参考](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.astream_events)。
>
> > **聊天模型的自动流式模式**
> >
> > 在某些情况下，即使没有显式调用流式方法，LangChain 也会自动启用聊天模型的流式模式。例如，代码里使用的是非流式的 `invoke()`，但仍想对整个应用开启流式输出，并包含聊天模型的中间结果。
> >
> > 例如，在 [LangGraph 智能体](https://docs.langchain.com/oss/python/langchain/agents.md)中，你可以在节点内调用 `model.invoke()`。如果应用在流式模式下运行，LangChain 会自动将底层调用转为流式。
> >
> > **工作原理**
> >
> > 调用聊天模型的 `invoke()` 时，如果 LangChain 发现整个应用正在流式运行，就会自动切换到内部流式模式。对使用 `invoke()` 的代码而言，调用结果不变；但 LangChain 会在聊天模型流式生成期间通过回调系统触发 [`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_new_token) 事件。
> >
> > LangGraph 的 `stream()` 和 `astream_events()` 利用这些回调事件实时提供聊天模型的输出。

### 批量调用（batch） {#batch}

把对模型的多个独立请求合并成批，可通过并行处理明显提升性能并降低成本：

```python Batch theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
responses = model.batch([
    "Why do parrots have colorful feathers?",
    "How do airplanes fly?",
    "What is quantum computing?"
])
for response in responses:
    print(response)
```

> [!NOTE]
>
> 此处说的是聊天模型的 [`batch()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch) 方法，它在客户端并行发起模型调用。
>
> 这与 [OpenAI](https://platform.openai.com/docs/guides/batch) 或 [Anthropic](https://platform.claude.com/docs/en/build-with-claude/batch-processing#message-batches-api) 等推理供应商提供的批处理 API 不同。

默认情况下，[`batch()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch) 会在整批完成后才返回结果。若希望每条输入一完成就收到输出，请用 [`batch_as_completed()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch_as_completed) 流式接收结果：

```python Yield batch responses upon completion theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for response in model.batch_as_completed([
    "Why do parrots have colorful feathers?",
    "How do airplanes fly?",
    "What is quantum computing?"
]):
    print(response)
```

> [!NOTE]
>
> 使用 [`batch_as_completed()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch_as_completed) 时，结果可能不会按输入顺序到达。每条结果都带有输入索引，必要时可用来恢复原顺序。

> [!TIP]
>
> 使用 [`batch()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch) 或 [`batch_as_completed()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch_as_completed) 处理大量输入时，可在 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig) 字典中设置 [`max_concurrency`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)，控制最大并行调用数。
>
> ```python Batch with max concurrency theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model.batch(
>     list_of_inputs,
>     config={
>         'max_concurrency': 5,  # Limit to 5 parallel calls
>     }
> )
> ```
>
> 完整属性列表见 [`RunnableConfig` API 参考](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。

批量调用的详情见 [API 参考](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch)。

***

## 工具调用 {#tool-calling}

模型可以请求调用工具，从数据库获取数据、搜索网页或运行代码等。一个工具由两部分组成：

1. 模式（schema）：包括工具名称、描述和／或参数定义，通常使用 JSON Schema。
2. 要执行的函数或协程（coroutine，即可以暂停并在之后恢复执行的方法）。

> [!NOTE]
>
> 有时也称为「函数调用」（function calling）。这里与「工具调用」（tool calling）含义相同。

下面是用户和模型之间工具调用的基本流程：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant U as User
    participant M as Model
    participant T as Tools

    U->>M: "What's the weather in SF and NYC?"
    M->>M: Analyze request & decide tools needed

    par Parallel Tool Calls
        M->>T: get_weather("San Francisco")
        M->>T: get_weather("New York")
    end

    par Tool Execution
        T-->>M: SF weather data
        T-->>M: NYC weather data
    end

    M->>M: Process results & generate response
    M->>U: "SF: 72°F sunny, NYC: 68°F cloudy"
```

通过 [`bind_tools`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind_tools) 把自己定义的工具绑定到模型。后续调用中，模型即可按需选择其中的工具。

有些模型供应商提供在服务器端执行的内置工具，例如网页搜索或代码解释器。可以通过模型参数或调用参数启用它们，例如 [`ChatOpenAI`](https://docs.langchain.com/oss/python/integrations/chat/openai) 和 [`ChatAnthropic`](https://docs.langchain.com/oss/python/integrations/chat/anthropic)。详见对应[供应商的参考文档](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

> [!TIP]
>
> 工具的具体创建方式及其他选项见[工具指南](https://docs.langchain.com/oss/python/langchain/tools.md)。

```python Binding user tools theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool

@tool
def get_weather(location: str) -> str:
    """Get the weather at a location."""
    return f"It's sunny in {location}."


model_with_tools = model.bind_tools([get_weather])  # [!code highlight]

response = model_with_tools.invoke("What's the weather like in Boston?")
for tool_call in response.tool_calls:
    # View tool calls made by the model
    print(f"Tool: {tool_call['name']}")
    print(f"Args: {tool_call['args']}")
```

绑定用户自定义工具后，模型会在响应中返回执行工具的**请求**。在[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)之外独立使用模型时，需要由你执行请求的工具，再把结果交回模型供后续推理。如果用的是[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)，智能体循环会替你处理工具执行的循环。

以下是工具调用的几种常见用法。

> **工具执行循环**
>
> 模型返回工具调用后，你需要执行工具并将结果传回模型。这样就形成一轮轮交互，模型可以利用工具结果生成最终响应。LangChain [智能体](https://docs.langchain.com/oss/python/langchain/agents.md)提供了代为完成这一编排的抽象。
>
> 以下是一个简单示例：
>
> ```python Tool execution loop theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Bind (potentially multiple) tools to the model
> tools = [get_weather]
> tools_by_name = {tool.name: tool for tool in tools}
> model_with_tools = model.bind_tools(tools)
>
> # Step 1: Model generates tool calls
> messages = [{"role": "user", "content": "What's the weather in Boston?"}]
> ai_msg = model_with_tools.invoke(messages)
> messages.append(ai_msg)
>
> # Step 2: Execute tools and collect results
> for tool_call in ai_msg.tool_calls:
>     # Execute the tool with the generated arguments
>     tool = tools_by_name[tool_call["name"]]
>     tool_result = tool.invoke(tool_call)
>     messages.append(tool_result)
>
> # Step 3: Pass results back to model for final response
> final_response = model_with_tools.invoke(messages)
> print(final_response.text)
> # "The current weather in Boston is 72°F and sunny."
> ```
>
> 工具返回的每条 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 都有一个与原始工具调用匹配的 `tool_call_id`，帮助模型把结果与请求对应起来。

> **强制工具调用**
>
> 默认情况下，模型会按用户输入自行选择绑定的工具。但你也可以强制模型调用某个指定工具，或者至少从给定列表中调用任意一个：
>
> ```python Force use of any tool theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model_with_tools = model.bind_tools([tool_1], tool_choice="any")
> ```
>
> ```python Force use of specific tools theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model_with_tools = model.bind_tools([tool_1], tool_choice="tool_1")
> ```
>
> **警告：** 强制调用时，即使没有合适的工具，模型也会调用一个已绑定的工具。如果工具过滤器或路由器漏掉了当前请求需要的工具，模型可能会改用会改变状态的工具。例如，用户只是想查询工单状态，模型却调用了关闭工单的工具。只有确认所需工具已绑定时才强制调用，否则让模型自行选择。

> **并行工具调用**
>
> 许多模型支持在适当时并行调用多个工具，以便同时从不同来源获取信息。
>
> ```python Parallel tool calls theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> tools = [get_weather]
> tools_by_name = {tool.name: tool for tool in tools}
> model_with_tools = model.bind_tools(tools)
>
> response = model_with_tools.invoke(
>     "What's the weather in Boston and Tokyo?"
> )
>
>
> # The model may generate multiple tool calls
> print(response.tool_calls)
> # [
> #   {'name': 'get_weather', 'args': {'location': 'Boston'}, 'id': 'call_1'},
> #   {'name': 'get_weather', 'args': {'location': 'Tokyo'}, 'id': 'call_2'},
> # ]
>
>
> # Execute all tools (can be done in parallel with async)
> results = []
> for tool_call in response.tool_calls:
>     tool = tools_by_name[tool_call["name"]]
>     result = tool.invoke(tool_call)
>     results.append(result)
> ```
>
> 模型会根据请求的各项操作是否彼此独立，决定是否并行执行。
>
> > [!TIP]
> >
> > 大多数支持工具调用的模型默认启用并行调用。一些供应商，例如 [OpenAI](https://docs.langchain.com/oss/python/integrations/chat/openai) 和 [Anthropic](https://docs.langchain.com/oss/python/integrations/chat/anthropic)，允许设 `parallel_tool_calls=False` 禁用该功能：
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > model.bind_tools([get_weather], parallel_tool_calls=False)
> > ```

> **流式工具调用**
>
> 流式返回响应时，工具调用由 [`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk) 片段逐步构成。无需等到完整响应生成，就可以看到工具调用的形成过程。
>
> ```python Streaming tool calls theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> for chunk in model_with_tools.stream(
>     "What's the weather in Boston and Tokyo?"
> ):
>     # Tool call chunks arrive progressively
>     for tool_chunk in chunk.tool_call_chunks:
>         if name := tool_chunk.get("name"):
>             print(f"Tool: {name}")
>         if id_ := tool_chunk.get("id"):
>             print(f"ID: {id_}")
>         if args := tool_chunk.get("args"):
>             print(f"Args: {args}")
>
> # Output:
> # Tool: get_weather
> # ID: call_SvMlU1TVIZugrFLckFE2ceRE
> # Args: {"lo
> # Args: catio
> # Args: n": "B
> # Args: osto
> # Args: n"}
> # Tool: get_weather
> # ID: call_QMZdy6qInx13oWKE7KhuhOLR
> # Args: {"lo
> # Args: catio
> # Args: n": "T
> # Args: okyo
> # Args: "}
> ```
>
> 可以累积片段，组成完整的工具调用：
>
> ```python Accumulate tool calls theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> gathered = None
> for chunk in model_with_tools.stream("What's the weather in Boston?"):
>     gathered = chunk if gathered is None else gathered + chunk
>     print(gathered.tool_calls)
> ```

***

## 结构化输出 {#structured-output}

可以让模型依据给定模式返回响应，方便解析并用于后续处理。LangChain 支持多种模式类型和约束结构化输出的方法。

> [!TIP]
>
> 更多说明见[结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md)。


<details><summary>Pydantic</summary>


[Pydantic 模型](https://docs.pydantic.dev/latest/concepts/models/#basic-model-usage)的功能最全面，支持字段验证、描述和嵌套结构。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from pydantic import BaseModel, Field

class Movie(BaseModel):
    """A movie with details."""
    title: str = Field(description="The title of the movie")
    year: int = Field(description="The year the movie was released")
    director: str = Field(description="The director of the movie")
    rating: float = Field(description="The movie's rating out of 10")

model_with_structure = model.with_structured_output(Movie)
response = model_with_structure.invoke("Provide details about the movie Inception")
print(response)  # Movie(title="Inception", year=2010, director="Christopher Nolan", rating=8.8)
```

</details>



<details><summary>TypedDict</summary>


如果不需要运行时验证，Python 的 `TypedDict` 是比 Pydantic 模型更简单的选择。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict, Annotated

class MovieDict(TypedDict):
    """A movie with details."""
    title: Annotated[str, ..., "The title of the movie"]
    year: Annotated[int, ..., "The year the movie was released"]
    director: Annotated[str, ..., "The director of the movie"]
    rating: Annotated[float, ..., "The movie's rating out of 10"]

model_with_structure = model.with_structured_output(MovieDict)
response = model_with_structure.invoke("Provide details about the movie Inception")
print(response)  # {'title': 'Inception', 'year': 2010, 'director': 'Christopher Nolan', 'rating': 8.8}
```

</details>



<details><summary>JSON Schema</summary>


使用 [JSON Schema](https://json-schema.org/understanding-json-schema/about) 可以获得更充分的控制与互操作性。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import json

json_schema = {
    "title": "Movie",
    "description": "A movie with details",
    "type": "object",
    "properties": {
        "title": {
            "type": "string",
            "description": "The title of the movie"
        },
        "year": {
            "type": "integer",
            "description": "The year the movie was released"
        },
        "director": {
            "type": "string",
            "description": "The director of the movie"
        },
        "rating": {
            "type": "number",
            "description": "The movie's rating out of 10"
        }
    },
    "required": ["title", "year", "director", "rating"]
}

model_with_structure = model.with_structured_output(
    json_schema,
    method="json_schema",
)
response = model_with_structure.invoke("Provide details about the movie Inception")
print(response)  # {'title': 'Inception', 'year': 2010, ...}
```

</details>


> [!NOTE]
>
> **使用结构化输出时的注意事项**
>
> * **`method` 参数**：一些供应商支持不同的结构化输出方法：
>   * `'json_schema'`：使用供应商专门提供的结构化输出功能。
>   * `'function_calling'`：强制发起一个符合给定模式的[工具调用](#tool-calling)，以得到结构化输出。
>   * `'json_mode'`：部分供应商提供的早期方案，早于 `'json_schema'`。它能生成有效的 JSON，但必须在提示词中描述模式。
> * **包含原始响应**：设置 `include_raw=True` 后，同时获得解析后的输出和原始 AI 消息。
> * **验证**：Pydantic 模型会自动验证。使用 `TypedDict` 和 JSON Schema 时，需要手动验证。
> * **拒绝**：如果模型拒绝回答，结构化输出将抛出 `ModelRefusalError`。详见[处理模型拒绝](#handle-a-model-refusal)及[结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md#model-refusal)。
>
> 受支持的方法和配置选项见相应[供应商的集成页面](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

> **示例：同时返回消息和已解析结构**
>
> 有时需要同时返回原始 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 对象及解析结果，以获取[ token 数量](#token-usage)等响应元数据。调用 [`with_structured_output`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/with_structured_output) 时，设置 [`include_raw=True`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/with_structured_output) 即可：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from pydantic import BaseModel, Field
>
> class Movie(BaseModel):
>     """A movie with details."""
>     title: str = Field(description="The title of the movie")
>     year: int = Field(description="The year the movie was released")
>     director: str = Field(description="The director of the movie")
>     rating: float = Field(description="The movie's rating out of 10")
>
> model_with_structure = model.with_structured_output(Movie, include_raw=True)  # [!code highlight]
> response = model_with_structure.invoke("Provide details about the movie Inception")
> response
> # {
> #     "raw": AIMessage(...),
> #     "parsed": Movie(title=..., year=..., ...),
> #     "parsing_error": None,
> # }
> ```

> **示例：嵌套结构**
>
> 模式可以嵌套：
>
> ```python Pydantic BaseModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from pydantic import BaseModel, Field
>
> class Actor(BaseModel):
>     name: str
>     role: str
>
> class MovieDetails(BaseModel):
>     title: str
>     year: int
>     cast: list[Actor]
>     genres: list[str]
>     budget: float | None = Field(None, description="Budget in millions USD")
>
> model_with_structure = model.with_structured_output(MovieDetails)
> ```
>
> ```python TypedDict theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing_extensions import Annotated, TypedDict
>
> class Actor(TypedDict):
>     name: str
>     role: str
>
> class MovieDetails(TypedDict):
>     title: str
>     year: int
>     cast: list[Actor]
>     genres: list[str]
>     budget: Annotated[float | None, ..., "Budget in millions USD"]
>
> model_with_structure = model.with_structured_output(MovieDetails)
> ```

### 处理模型拒绝 {#handle-a-model-refusal}

供应商通常把模型拒绝（例如因安全策略产生的拒绝）作为成功响应返回，而不是报错。常规模型调用返回含有 [`refusal` 内容块](https://docs.langchain.com/oss/python/langchain/messages#content-block-reference)的消息。`with_structured_output` 则会抛出 `langchain_core.exceptions` 中的 [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)，而非解析错误。异常中的 `raw_message` 保存了原始拒绝响应。 在所用集成与版本支持结束原因映射的情况下，消息的 `response_metadata["normalized_finish_reason"]` 为 `"refusal"`，详见[结束原因](/docs/messages/#finish-reason)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.exceptions import ModelRefusalError

model_with_structure = model.with_structured_output(Movie)

try:
    response = model_with_structure.invoke("Provide details about the movie Inception")
except ModelRefusalError as error:
    print(error)  # Model refused to produce the requested output (category='cyber'): ...
    refused = error.raw_message
```

设置 `include_raw=True` 时，`with_structured_output` 不会抛出异常，而是把它作为 `parsing_error` 返回：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model_with_structure = model.with_structured_output(Movie, include_raw=True)
response = model_with_structure.invoke("Provide details about the movie Inception")
if isinstance(response["parsing_error"], ModelRefusalError):
    refused = response["raw"]
```

LangChain 能识别 OpenAI、Anthropic 和 Gemini 模型的拒绝响应。对智能体而言，如果添加了 [`ModelRefusalMiddleware`](https://docs.langchain.com/oss/python/langchain/middleware/built-in#model-refusal)，`create_agent` 的 `response_format` 会抛出 `ModelRefusalError`。详见[结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md#model-refusal)和[处理拒绝](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#handle-a-refusal)。

> [!NOTE]
>
> 拒绝处理要求 `langchain-core>=1.7.5`；如果使用 Gemini，还要求 `langchain-google-genai>=4.4.3`。如果把 `langchain-core` 升至 1.7.5 或更高版本，请同时升级到 `langchain-openai>=1.7.4`。更早版本在 Responses API 拒绝结构化输出时，会抛出通用 `ValueError`，而非 `OpenAIRefusalError`。

***

## 进阶主题 {#advanced-topics}

### 模型能力描述（model profile） {#model-profiles}

> [!NOTE]
>
> 模型能力描述要求 `langchain>=1.1`。

LangChain 聊天模型可以通过 `profile` 属性提供一个字典，记录支持的特性和能力：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model.profile
# {
#   "max_input_tokens": 400000,
#   "image_inputs": True,
#   "reasoning_output": True,
#   "tool_calling": True,
#   ...
# }
```

完整的字段列表见 [API 参考](https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile)。

大部分模型能力数据来自 [models.dev](https://github.com/sst/models.dev)。这是一个提供模型能力数据的开源项目。LangChain 会补充自己所需的字段，并随着上游更新维护这些补充数据。

应用可以根据模型能力描述动态调整行为。例如：

1. [摘要中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#summarization)可以根据模型上下文窗口的大小触发摘要。
2. `create_agent` 可以自动推断[结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md)策略，比如检查模型是否原生支持结构化输出。
3. 可以根据模型支持的[模态](#multimodal)及最大输入 token 数限制输入。
4. [Deep Agents Code](https://docs.langchain.com/oss/deepagents/code) 的[交互式模型切换器](https://docs.langchain.com/oss/deepagents/code/providers.md#which-models-appear-in-the-switcher)只显示能力描述中支持 `tool_calling` 和文本输入输出的模型，并在详情中显示上下文窗口大小及各项能力标记。

> **更新或覆盖模型能力数据**
>
> 如果模型能力数据缺失、过时或有误，可以修改。
>
> **方法 1：快速修复**
>
> 实例化聊天模型时，可以传入任意有效的模型能力描述：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> custom_profile = {
>     "max_input_tokens": 100_000,
>     "tool_calling": True,
>     "structured_output": True,
>     # ...
> }
> model = init_chat_model("...", profile=custom_profile)
> ```
>
> `profile` 也是普通的 `dict`，可以原地更新。如果同一个模型实例被多处共享，可使用 `model_copy`，避免修改共享状态。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> new_profile = model.profile | {"key": "value"}
> model.model_copy(update={"profile": new_profile})
> ```
>
> **方法 2：在上游修复数据**
>
> 数据主要来自 [models.dev](https://models.dev/)。它会与 LangChain [集成包](https://docs.langchain.com/oss/python/integrations/providers/overview.md)的额外字段及覆盖值合并，并随相应的包发布。
>
> 可按以下流程更新模型能力数据：
>
> 1. 如有需要，在 [models.dev 的 GitHub 仓库](https://github.com/sst/models.dev)提交拉取请求，更新 [models.dev](https://models.dev/) 的源数据。
> 2. 如有需要，在 LangChain 相应的[集成包](https://docs.langchain.com/oss/python/integrations/providers/overview.md)提交拉取请求，更新 `langchain_<package>/data/profile_augmentations.toml` 中的补充字段和覆盖值。
> 3. 使用 [`langchain-model-profiles`](https://pypi.org/project/langchain-model-profiles/) 命令行工具，从 [models.dev](https://models.dev/)拉取最新数据，合并补充内容并更新模型能力数据：
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U langchain-model-profiles
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-model-profiles
> ```
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> langchain-profiles refresh --provider <provider> --data-dir <data_dir>
> ```
>
> 此命令会：
>
> * 从 models.dev 下载 `<provider>` 的最新数据。
> * 合并 `<data_dir>` 中 `profile_augmentations.toml` 的补充内容。
> * 把合并后的模型能力数据写入 `<data_dir>` 中的 `_profiles.py`。
>
> 例如，从 [LangChain 单体仓库](https://github.com/langchain-ai/langchain)中的 [`libs/partners/anthropic`](https://github.com/langchain-ai/langchain/tree/master/libs/partners/anthropic) 目录运行：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv run --with langchain-model-profiles langchain-profiles refresh --provider anthropic --data-dir langchain_anthropic/data
> ```

> [!WARNING]
>
> 模型能力描述目前属于 Beta 功能，格式可能变化。

### 多模态 {#multimodal}

部分模型能处理和返回图像、音频、视频等非文本数据。可以使用[内容块（content block）](https://docs.langchain.com/oss/python/langchain/messages.md#message-content)向模型传入非文本数据。

> [!TIP]
>
> 底层支持多模态的 LangChain 聊天模型均支持：
>
> 1. 跨供应商的标准数据格式，见[消息指南](https://docs.langchain.com/oss/python/langchain/messages.md)。
> 2. OpenAI [Chat Completions](https://platform.openai.com/docs/api-reference/chat) 格式。
> 3. 该供应商的原生格式。例如，Anthropic 模型接受 Anthropic 原生格式。

详情见消息指南的[多模态](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal)一节。

只有部分模型能在响应中返回多模态数据。请求模型生成此类数据时，返回的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 会包含多模态类型的内容块。

```python Multimodal output theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = model.invoke("Create a picture of a cat")
print(response.content_blocks)
# [
#     {"type": "text", "text": "Here's a picture of a cat"},
#     {"type": "image", "base64": "...", "mime_type": "image/jpeg"},
# ]
```

特定供应商的详情见[集成目录](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

### 推理 {#reasoning}

许多模型能经过多个推理步骤得出结论，也就是把复杂问题拆成更容易处理的小步骤。

**如果底层模型支持**，可以查看模型提供的推理内容，了解它如何得到最终答案。

```python Stream reasoning output theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in model.stream("Why do parrots have colorful feathers?"):
    reasoning_steps = [r for r in chunk.content_blocks if r["type"] == "reasoning"]
    print(reasoning_steps if reasoning_steps else chunk.text)
```

```python Complete reasoning output theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = model.invoke("Why do parrots have colorful feathers?")
reasoning_steps = [b for b in response.content_blocks if b["type"] == "reasoning"]
print(" ".join(step["reasoning"] for step in reasoning_steps))
```

视模型而定，有时可以指定用于推理的力度，也可以要求完全关闭推理。它可以是类别等级（如 `'low'` 或 `'high'`），也可以是以整数表示的 token 预算。

> [!NOTE]
>
> 将 `reasoning_effort` 用作标准参数，要求 `langchain-core>=1.5.2`，并安装对应版本的供应商包：`langchain-anthropic>=1.5.3`、`langchain-openai>=1.4.1`、`langchain-fireworks>=1.5.2`、`langchain-xai>=1.3.0`、`langchain-google-genai>=4.3.1` 或 `langchain-aws>=1.7.0`。

[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI)、[`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic)、[`ChatFireworks`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks)、[`ChatXAI`](https://reference.langchain.com/python/langchain-xai/chat_models/ChatXAI)、[`ChatGoogleGenerativeAI`](https://reference.langchain.com/python/langchain-google-genai/chat_models/ChatGoogleGenerativeAI) 和 [`ChatBedrockConverse`](https://reference.langchain.com/python/langchain-aws/chat_models/bedrock_converse/ChatBedrockConverse) 支持标准的 `reasoning_effort` 参数。与 `temperature` 一样，可在创建模型时设置，也可在单次调用时设置。各供应商的集成会将其转换为对应 API 格式：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-sonnet-4-6")
response = model.invoke(
    "Why do parrots have colorful feathers?",
    reasoning_effort="high",
)
```

支持的力度等级和供应商公布的默认值因模型而异。可查看模型的[能力描述](#model-profiles)，了解它支持的等级及默认值：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model.profile["reasoning_effort_levels"]  # e.g. ['low', 'medium', 'high']
model.profile["reasoning_effort_default"]  # e.g. 'high'
```

部分供应商还接受 `reasoning_effort` 的原生别名。例如，`ChatAnthropic` 接受 `effort`，`ChatGoogleGenerativeAI` 接受 `thinking_level`。各供应商的详情见[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)。

更多细节见[集成目录](https://docs.langchain.com/oss/python/integrations/providers/overview.md)，或查阅相应聊天模型的 [API 参考](https://reference.langchain.com/python/integrations/)。

### 本地模型 {#local-models}

LangChain 支持在自己的硬件上本地运行模型。适用于重视数据隐私、需要调用自定义模型或希望避免云模型费用的场景。

[Ollama](https://docs.langchain.com/oss/python/integrations/chat/ollama) 是在本地运行聊天模型和嵌入模型的简便方式之一。

### 提示词缓存 {#prompt-caching}

许多供应商提供提示词缓存，降低重复处理相同 token 的延迟与费用。缓存有三个层级：

* **供应商隐式缓存**：请求命中缓存时，供应商会自动减免费用，无需配置。例如 [OpenAI](https://docs.langchain.com/oss/python/integrations/chat/openai) 和 [Gemini](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai)。
* **供应商级显式控制**：可以手动添加缓存标记，获得更细粒度的控制或确保节省费用。这些选项与底层供应商 API 的行为对应。例如：
  * [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 的 `prompt_cache_key`。
  * Anthropic 内容块的 [`cache_control`](https://docs.langchain.com/oss/python/integrations/chat/anthropic#prompt-caching)。
  * [Gemini](https://reference.langchain.com/python/langchain-google-genai)。
  * AWS Bedrock 的 [`cachePoint`](https://docs.langchain.com/oss/python/integrations/chat/bedrock#prompt-caching) 内容块。
* **LangChain 中间件**：对于智能体，中间件可帮助 LangChain 优化对稳定系统提示词及工具内容的缓存。例如：
  * Anthropic 的 [`AnthropicPromptCachingMiddleware`](https://docs.langchain.com/oss/python/integrations/middleware/anthropic#prompt-caching)。
  * AWS Bedrock 的 [`BedrockPromptCachingMiddleware`](https://docs.langchain.com/oss/python/integrations/middleware/aws#prompt-caching)。

> [!WARNING]
>
> 提示词缓存往往只在输入 token 数达到最低门槛时才生效。详见[供应商文档](https://docs.langchain.com/oss/python/integrations/chat.md)。

模型响应的[用量元数据](https://docs.langchain.com/oss/python/langchain/messages.md#token-usage)会反映缓存使用情况。

### 服务端工具调用 {#server-side-tool-use}

部分供应商支持服务端[工具调用](#tool-calling)循环。模型可在一轮对话内使用网页搜索、代码解释器等工具，并分析其结果。

模型在服务端调用工具时，响应消息会包含工具调用及其结果。读取响应的[内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)，可以用不依赖供应商的统一格式取得这些调用及结果：

```python Invoke with server-side tool use theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

model = init_chat_model("gpt-5.4-mini")

tool = {"type": "web_search"}
model_with_tools = model.bind_tools([tool])

response = model_with_tools.invoke("What was a positive news story from today?")
print(response.content_blocks)
```

```python Result expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[
    {
        "type": "server_tool_call",
        "name": "web_search",
        "args": {
            "query": "positive news stories today",
            "type": "search"
        },
        "id": "ws_abc123"
    },
    {
        "type": "server_tool_result",
        "tool_call_id": "ws_abc123",
        "status": "success"
    },
    {
        "type": "text",
        "text": "Here are some positive news stories from today...",
        "annotations": [
            {
                "end_index": 410,
                "start_index": 337,
                "title": "article title",
                "type": "citation",
                "url": "..."
            }
        ]
    }
]
```

这属于一轮对话。与客户端[工具调用](#tool-calling)不同，无需回传相应的 [`ToolMessage`](https://docs.langchain.com/oss/python/langchain/messages.md#tool-message) 对象。

有关可用工具和用法，详见相应供应商的[集成页面](https://docs.langchain.com/oss/python/integrations/chat.md)。

### 模型异常 {#model-exceptions}

各主要集成包遇到身份验证错误、速率限制和超时等常见模型故障时，会抛出 `langchain_core.exceptions` 中的标准异常类型。这些异常同时继承自 LangChain 的基础类型，也继承自对应供应商 SDK 的异常类型，因此两种类型都能用来捕获：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model
from langchain_core.exceptions import ModelTimeoutError

model = init_chat_model("openai:gpt-5.6-luna", timeout=0.0001)

try:
    response = model.invoke("Hello")
except ModelTimeoutError:
    print("caught")
```

每类异常都带有 `is_retryable` 属性，[重试中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#model-retry)默认会按该属性决定是否重试。

> **异常类型**
>
> * [`ModelAuthenticationError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelAuthenticationError)：API 密钥缺失、无效或已过期（不重试）。
> * [`ModelPermissionDeniedError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelPermissionDeniedError)：凭证缺少权限（不重试）。
> * [`ModelInvalidRequestError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelInvalidRequestError)：供应商拒绝请求（不重试）。
> * [`ModelNotFoundError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelNotFoundError)：未找到请求的模型（不重试）。
> * [`ModelRateLimitError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError)：超过供应商速率限制（可重试）。
> * [`ModelAPIError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelAPIError)：供应商服务器故障（可重试）。
> * [`ModelConnectionError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelConnectionError)：无法连接供应商（可重试）。
> * [`ModelTimeoutError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelTimeoutError)：请求超时（可重试）。
> * [`ContextOverflowError`](https://reference.langchain.com/python/langchain-core/exceptions/ContextOverflowError)：输入超过模型上下文上限（不重试）。

### 速率限制 {#rate-limiting}

许多聊天模型供应商会限制一定时间内的调用次数。触发速率限制时，供应商一般会返回相应错误；需要等一段时间再发送更多请求。

为便于控制请求速率，可在初始化聊天模型集成时传入 `rate_limiter` 参数。

> **初始化并使用限速器**
>
> LangChain 内置了可选的 [`InMemoryRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter)。这个限速器是线程安全的，同一进程内的多个线程可以共享它。
>
> ```python Define a rate limiter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.rate_limiters import InMemoryRateLimiter
>
> rate_limiter = InMemoryRateLimiter(
>     requests_per_second=0.1,  # 1 request every 10s
>     check_every_n_seconds=0.1,  # Check every 100ms whether allowed to make a request
>     max_bucket_size=10,  # Controls the maximum burst size.
> )
>
> model = init_chat_model(
>     model="gpt-6.1-sol",
>     model_provider="openai",
>     rate_limiter=rate_limiter  # [!code highlight]
> )
> ```
>
> > [!WARNING]
> >
> > 此限速器仅限制单位时间内的请求数；如果还需要按请求大小限速，它无法满足这项需求。

### 基础 URL 和代理设置 {#base-url-and-proxy-settings}

对于实现了 OpenAI Chat Completions API 的供应商，可以配置自定义基础 URL。

> [!WARNING]
>
> `model_provider="openai"`（或直接使用 `ChatOpenAI`）以 OpenAI 官方 API 规范为准。路由器和代理提供的供应商特有字段，可能不会被提取或保留。
>
> OpenRouter 和 LiteLLM 建议优先使用专门的集成：
>
> * [通过 `ChatOpenRouter` 使用 OpenRouter](https://docs.langchain.com/oss/python/integrations/chat/openrouter)（`langchain-openrouter`）。
> * [通过 `ChatLiteLLM` / `ChatLiteLLMRouter` 使用 LiteLLM](https://docs.langchain.com/oss/python/integrations/chat)（`langchain-litellm`）。

> **自定义基础 URL**
>
> 许多模型供应商提供兼容 OpenAI 的 API，例如 [Together AI](https://www.together.ai/) 和 [vLLM](https://github.com/vllm-project/vllm)。调用 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model) 时，可设置相应的 `base_url` 来连接这些供应商：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model = init_chat_model(
>     model="MODEL_NAME",
>     model_provider="openai",
>     base_url="BASE_URL",
>     api_key="YOUR_API_KEY",
> )
> ```
>
> > [!NOTE]
> >
> > 直接实例化聊天模型类时，不同供应商的参数名可能不同。详情见相应的[参考文档](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

> **配置 HTTP 代理**
>
> 对于需要 HTTP 代理的部署，部分模型集成支持代理配置：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_openai import ChatOpenAI
>
> model = ChatOpenAI(
>     model="gpt-6.1-sol",
>     openai_proxy="http://proxy.example.com:8080"
> )
> ```
>
> > [!NOTE]
> >
> > 代理支持因集成而异。可用选项见相应模型供应商的[参考文档](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

### 对数概率 {#log-probabilities}

部分模型可以在初始化时设置 `logprobs`，让响应返回各 token 的对数概率，表示相应 token 出现的可能性：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model = init_chat_model(
    model="gpt-6.1-sol",
    model_provider="openai"
).bind(logprobs=True)

response = model.invoke("Why do parrots talk?")
print(response.response_metadata["logprobs"])
```

### Token 用量 {#token-usage}

多家模型供应商会在调用响应中返回 token 用量数据。如有该数据，它会包含在模型生成的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 对象中。更多详情见[消息指南](https://docs.langchain.com/oss/python/langchain/messages.md)。

> [!NOTE]
>
> 部分供应商 API 要求主动启用流式场景下的 token 用量数据，其中包括 OpenAI 和 Azure OpenAI 的 Chat Completions API。详情见集成指南中的[流式用量元数据](https://docs.langchain.com/oss/python/integrations/chat/openai#streaming-usage-metadata)。

可通过回调或上下文管理器统计应用中多个模型的 token 总用量，如下所示：


<details><summary>回调处理器</summary>


```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model
from langchain_core.callbacks import UsageMetadataCallbackHandler

model_1 = init_chat_model(model="gpt-5.4-mini")
model_2 = init_chat_model(model="claude-haiku-4-5-20251001")

callback = UsageMetadataCallbackHandler()
result_1 = model_1.invoke("Hello", config={"callbacks": [callback]})
result_2 = model_2.invoke("Hello", config={"callbacks": [callback]})
print(callback.usage_metadata)
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    'gpt-5.4-mini': {
        'input_tokens': 8,
        'output_tokens': 10,
        'total_tokens': 18,
        'input_token_details': {'audio': 0, 'cache_read': 0},
        'output_token_details': {'audio': 0, 'reasoning': 0}
    },
    'claude-haiku-4-5-20251001': {
        'input_tokens': 8,
        'output_tokens': 21,
        'total_tokens': 29,
        'input_token_details': {'cache_read': 0, 'cache_creation': 0}
    }
}
```

</details>



<details><summary>上下文管理器</summary>


```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model
from langchain_core.callbacks import get_usage_metadata_callback

model_1 = init_chat_model(model="gpt-5.4-mini")
model_2 = init_chat_model(model="claude-haiku-4-5-20251001")

with get_usage_metadata_callback() as cb:
    model_1.invoke("Hello")
    model_2.invoke("Hello")
    print(cb.usage_metadata)
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    'gpt-5.4-mini': {
        'input_tokens': 8,
        'output_tokens': 10,
        'total_tokens': 18,
        'input_token_details': {'audio': 0, 'cache_read': 0},
        'output_token_details': {'audio': 0, 'reasoning': 0}
    },
    'claude-haiku-4-5-20251001': {
        'input_tokens': 8,
        'output_tokens': 21,
        'total_tokens': 29,
        'input_token_details': {'cache_read': 0, 'cache_creation': 0}
    }
}
```

</details>


### 调用配置 {#invocation-config}

调用模型时，可以通过 `config` 参数传入 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig) 字典作为附加配置。它可在运行时控制执行行为、回调以及元数据记录。

常用配置选项如下：

```python Invocation with config theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = model.invoke(
    "Tell me a joke",
    config={
        "run_name": "joke_generation",      # Custom name for this run
        "tags": ["humor", "demo"],          # Tags for categorization
        "metadata": {"user_id": "123"},     # Custom metadata
        "callbacks": [my_callback_handler], # Callback handlers
    }
)
```

这些配置尤其适合：

* 使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪调试。
* 实现自定义日志或监控。
* 控制生产环境的资源使用。
* 跨复杂流水线跟踪调用。

> **关键配置项**
>
> **`run_name`**，字符串。
>
> 用于在日志和追踪记录中标识这次调用。子调用不继承该值。
>
> **`tags`**，字符串数组。
>
> 所有子调用都会继承这些标签，可在调试工具里按标签筛选和组织记录。
>
> **`metadata`**，对象。
>
> 用于记录额外上下文的自定义键值对，所有子调用都会继承。
>
> **`max_concurrency`**，数值。
>
> 使用 [`batch()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch) 或 [`batch_as_completed()`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.batch_as_completed) 时，控制最大并行调用数。
>
> **`callbacks`**，数组。
>
> 在执行期间监听事件并作出响应的处理器。
>
> **`recursion_limit`**，数值。
>
> 链的最大递归深度，用于防止复杂流水线陷入无限循环。

> [!TIP]
>
> 完整属性列表见 [`RunnableConfig` API 参考](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。

### 可配置模型 {#configurable-models}

可通过 [`configurable_fields`](https://reference.langchain.com/python/langchain_core/language_models/#langchain_core.language_models.chat_models.BaseChatModel.configurable_fields) 创建能在运行时配置的模型。如果未指定模型值，默认会将 `'model'` 和 `'model_provider'` 设为可配置。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

configurable_model = init_chat_model(temperature=0)

configurable_model.invoke(
    "what's your name",
    config={"configurable": {"model": "gpt-5-nano"}},  # Run with GPT-5-Nano
)
configurable_model.invoke(
    "what's your name",
    config={"configurable": {"model": "claude-sonnet-4-6"}},  # Run with Claude
)
```

> **带默认值的可配置模型**
>
> 创建可配置模型时，可以设置模型的默认值、指定哪些参数可配置，并为其添加前缀：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> first_model = init_chat_model(
>         model="gpt-5.4-mini",
>         temperature=0,
>         configurable_fields=("model", "model_provider", "temperature", "max_tokens"),
>         config_prefix="first",  # Useful when you have a chain with multiple models
> )
>
> first_model.invoke("what's your name")
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> first_model.invoke(
>     "what's your name",
>     config={
>         "configurable": {
>             "first_model": "claude-sonnet-4-6",
>             "first_temperature": 0.5,
>             "first_max_tokens": 100,
>         }
>     },
> )
> ```
>
> 有关 `configurable_fields` 和 `config_prefix` 的更多详情，见 [`init_chat_model` API 参考](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)。

> **以声明式方式使用可配置模型**
>
> 可以对可配置模型调用 `bind_tools`、`with_structured_output`、`with_configurable` 等声明式方法，也可以像对待普通实例化的聊天模型对象一样，把它接入调用链。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from pydantic import BaseModel, Field
>
>
> class GetWeather(BaseModel):
>     """Get the current weather in a given location"""
>
>         location: str = Field(description="The city and state, e.g. San Francisco, CA")
>
>
> class GetPopulation(BaseModel):
>     """Get the current population in a given location"""
>
>         location: str = Field(description="The city and state, e.g. San Francisco, CA")
>
>
> model = init_chat_model(temperature=0)
> model_with_tools = model.bind_tools([GetWeather, GetPopulation])
>
> model_with_tools.invoke(
>     "what's bigger in 2024 LA or NYC", config={"configurable": {"model": "gpt-5.4-mini"}}
> ).tool_calls
> ```
>
> ```
> [
>     {
>         'name': 'GetPopulation',
>         'args': {'location': 'Los Angeles, CA'},
>         'id': 'call_Ga9m8FAArIyEjItHmztPYA22',
>         'type': 'tool_call'
>     },
>     {
>         'name': 'GetPopulation',
>         'args': {'location': 'New York, NY'},
>         'id': 'call_jh2dEvBaAHRaw5JUDthOs7rt',
>         'type': 'tool_call'
>     }
> ]
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model_with_tools.invoke(
>     "what's bigger in 2024 LA or NYC",
>     config={"configurable": {"model": "claude-sonnet-4-6"}},
> ).tool_calls
> ```
>
> ```
> [
>     {
>         'name': 'GetPopulation',
>         'args': {'location': 'Los Angeles, CA'},
>         'id': 'toolu_01JMufPf4F4t2zLj7miFeqXp',
>         'type': 'tool_call'
>     },
>     {
>         'name': 'GetPopulation',
>         'args': {'location': 'New York City, NY'},
>         'id': 'toolu_01RQBHcE8kEEbYTuuS8WqY1u',
>         'type': 'tool_call'
>     }
> ]
> ```

### 动态选择模型 {#dynamic-model-selection}

动态模型根据当前状态和上下文在运行时选择。这支持更灵活的路由与成本优化。运行时（runtime）指智能体的执行环境，包含在执行全程保持不变的配置和上下文数据，例如用户 ID、会话信息或应用专属配置。状态（state）指在智能体执行过程中流转的数据，包括消息、自定义字段，以及需要跟踪、可能被处理过程修改的信息，例如用户偏好或工具使用统计。

要使用动态模型，可以通过 [`@wrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call) 装饰器创建中间件，替换请求中的模型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_openai import ChatOpenAI
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse


basic_model = ChatOpenAI(model="gpt-5.4-mini")
advanced_model = ChatOpenAI(model="gpt-6.1-sol")

@wrap_model_call
def dynamic_model_selection(request: ModelRequest, handler) -> ModelResponse:
    """Choose model based on conversation complexity."""
    message_count = len(request.state["messages"])

    if message_count > 10:
        # Use an advanced model for longer conversations
        model = advanced_model
    else:
        model = basic_model

    return handler(request.override(model=model))

agent = create_agent(
    model=basic_model,  # Default model
    tools=[],
    middleware=[dynamic_model_selection]
)
```

> [!WARNING]
>
> 使用结构化输出时不支持预先绑定工具的模型，即已经调用过 [`bind_tools`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind_tools) 的模型。若要结合动态模型选择和结构化输出，请确保传给中间件的模型未预绑定。

> [!TIP]
>
> 配置模型的详情见[模型](https://docs.langchain.com/oss/python/langchain/models.md)；动态选择模型的常见做法见[在中间件中动态选择模型](https://docs.langchain.com/oss/python/langchain/middleware.md#dynamic-model)。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/models.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
