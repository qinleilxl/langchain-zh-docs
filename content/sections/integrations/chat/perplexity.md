---
title: "ChatPerplexity integration"
titleZh: "ChatPerplexity 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/perplexity"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatPerplexity 聊天模型。"
integration:
  name: ChatPerplexity
  pypi: langchain-perplexity
  stream: true
  tool_calling: false
  structured_output: true
  multimodal: false
---

# ChatPerplexity 集成

本文介绍如何使用 Perplexity [聊天模型](/oss/langchain/models)。`ChatPerplexity` 的所有功能和配置请参阅 [API 参考](https://reference.langchain.com/python/langchain-perplexity/chat_models/ChatPerplexity)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/xai) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatPerplexity`](https://reference.langchain.com/python/langchain-perplexity/chat_models/ChatPerplexity) | [`langchain-perplexity`](https://reference.langchain.com/python/langchain-perplexity) | 测试版 | [✅](/oss/integrations/chat/perplexity) | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-perplexity?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-perplexity?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming#llm-tokens) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ |

## 配置 {#setup}

要访问 Perplexity 模型，请创建 Perplexity 账号、获取 API 密钥，并安装 `langchain-perplexity` 集成包。

### 凭据 {#credentials}

前往 [Perplexity 网站](https://www.perplexity.ai/) 注册并生成 API 密钥，然后设置 `PPLX_API_KEY` 环境变量：

```python
import getpass
import os

if "PPLX_API_KEY" not in os.environ:
    os.environ["PPLX_API_KEY"] = getpass.getpass("Enter your Perplexity API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_perplexity import ChatPerplexity
```

下列代码假定已设置 `PPLX_API_KEY` 环境变量。如需手动指定 API 密钥并选择其他模型，可用以下代码：

```python
chat = ChatPerplexity(temperature=0, pplx_api_key="YOUR_API_KEY", model="sonar")
```

可查看 [Perplexity 可用模型列表](https://docs.perplexity.ai/getting-started/models)。为方便复现示例，本笔记本可以接收输入并据此动态设置 API 密钥。

```python
chat = ChatPerplexity(temperature=0, model="sonar")
```

```python
system = "You are a helpful assistant."
human = "{input}"
prompt = ChatPromptTemplate.from_messages([("system", system), ("human", human)])

chain = prompt | chat
response = chain.invoke({"input": "Why is the Higgs Boson important?"})
response.content
```

```text
'The Higgs Boson is an elementary subatomic particle that plays a crucial role in the Standard Model of particle physics, which accounts for three of the four fundamental forces governing the behavior of our universe: the strong and weak nuclear forces, electromagnetism, and gravity. The Higgs Boson is important for several reasons:\n\n1. **Final Elementary Particle**: The Higgs Boson is the last elementary particle waiting to be discovered under the Standard Model. Its detection helps complete the Standard Model and further our understanding of the fundamental forces in the universe.\n\n2. **Mass Generation**: The Higgs Boson is responsible for giving mass to other particles, a process that occurs through its interaction with the Higgs field. This mass generation is essential for the formation of atoms, molecules, and the visible matter we observe in the universe.\n\n3. **Implications for New Physics**: While the detection of the Higgs Boson has confirmed many aspects of the Standard Model, it also opens up new possibilities for discoveries beyond the Standard Model. Further research on the Higgs Boson could reveal insights into the nature of dark matter, supersymmetry, and other exotic phenomena.\n\n4. **Advancements in Technology**: The search for the Higgs Boson has led to significant advancements in technology, such as the development of artificial intelligence and machine learning algorithms used in particle accelerators like the Large Hadron Collider (LHC). These advancements have not only contributed to the discovery of the Higgs Boson but also have potential applications in various other fields.\n\nIn summary, the Higgs Boson is important because it completes the Standard Model, plays a crucial role in mass generation, hints at new physics phenomena beyond the Standard Model, and drives advancements in technology.\n'
```

可以照常组织和格式化提示。以下示例让模型讲一个关于猫的笑话。

```python
chat = ChatPerplexity(temperature=0, model="sonar")
prompt = ChatPromptTemplate.from_messages([("human", "Tell me a joke about {topic}")])
chain = prompt | chat
response = chain.invoke({"topic": "cats"})
response.content
```

```text
'Here\'s a joke about cats:\n\nWhy did the cat want math lessons from a mermaid?\n\nBecause it couldn\'t find its "core purpose" in life!\n\nRemember, cats are unique and fascinating creatures, and each one has its own special traits and abilities. While some may see them as mysterious or even a bit aloof, they are still beloved pets that bring joy and companionship to their owners. So, if your cat ever seeks guidance from a mermaid, just remember that they are on their own journey to self-discovery!\n'
```

## Agent API 支持（`use_responses_api`） {#agent-api-support-use_responses_api}

设置 `use_responses_api` 后，`ChatPerplexity` 也可以通过 Perplexity 的 [Agent API](https://docs.perplexity.ai/docs/agent-api/quickstart) 发送请求。它是 Perplexity 版本的 Responses API，用法与 [`ChatOpenAI.use_responses_api`](https://reference.langchain.com/python/langchain-openai/chat_models/ChatOpenAI) 一样：一个类、两个端点，由同一个开关选择。

| 值 | 端点 | 说明 |
| :--- | :--- | :--- |
| `None`（默认） | 自动检测 | 请求使用 Perplexity 内置工具（`web_search`、`fetch_url`、`finance_search`、`people_search`）或包含 Responses 专属字段（`previous_response_id`、`instructions`、`input`、`include`）时走 Agent API，否则走 Chat Completions。 |
| `True` | Agent API | 始终使用 `client.responses.create()`。 |
| `False` | Chat Completions | 始终使用 `client.chat.completions.create()`。 |

Agent API 让 `ChatPerplexity` 可以使用 Perplexity 内置工具（实时网页搜索、获取 URL 内容、金融搜索和人物搜索）以及 Chat Completions 不提供的有状态智能体字段（`previous_response_id`、`instructions`、`include`）。现有 `ChatPerplexity(model="sonar")` 调用的行为不变：纯文本请求默认仍走 Chat Completions。

```python
from langchain_perplexity import ChatPerplexity

chat = ChatPerplexity(
    model="openai/gpt-6.1-sol",
    use_responses_api=True,
)
response = chat.invoke("What did Apple announce at WWDC this week?")
response.content
```

也可以直接传入内置工具，让集成自动选择端点，无需设置开关：

```python
chat = ChatPerplexity(model="openai/gpt-6.1-sol")

response = chat.invoke(
    "Summarize the latest LangChain release notes.",
    tools=[{"type": "web_search"}],
)
response.content
```

通过 Agent API 发出请求时，响应对象包含更丰富的元数据：

- `usage_metadata` 取自 Responses 格式的 `usage` 数据（`input_tokens`、`output_tokens`、`total_tokens`）。
- `response_metadata` 包含传输层字段：`id`、`model`、`status` 和 `object`。
- `additional_kwargs` 会在有数据时提供 Perplexity 专有的输出：`citations`、`images`、`related_questions`、`search_results`、`videos` 和 `reasoning_steps`。
- 模型返回的工具调用会放在 `response.tool_calls` 中，与 `ChatOpenAI` 一样。

> [!WARNING]
>
> Agent API 不接受 Chat Completions 专用的采样和控制参数。当 `ChatPerplexity` 通过 Agent API 发出请求时，无论是显式指定还是自动检测，下列字段都会从请求中删除，并记录一条 `WARNING` 日志：`temperature`、`top_p`、`top_k`、`stop` 和 `metadata`。由于 `_default_params` 会为每次调用注入类的默认 `temperature`，该默认值会被静默忽略；如果值由用户提供，仍会记录警告。
>
> `tool_choice` 不会被静默忽略。通过 Agent API 发出请求时会抛出 `ValueError`，因为下游智能体循环无法在丢失强制工具选择后自行恢复。


此端点支持的全部模型见 [Perplexity Agent API 模型列表](https://docs.perplexity.ai/docs/agent-api/models)，例如 `openai/gpt-6.1-sol`、`anthropic/claude-sonnet-4-6` 和 `google/gemini-3-1-pro`。

## 通过 `ChatPerplexity` 使用 Perplexity 专有参数 {#using-perplexity-specific-parameters-through-chatperplexity}

也可以通过 ChatPerplexity 类使用 Perplexity 专有参数。例如，如下所示在 `extra_body` 参数中传入 `search_domain_filter`、`return_images`、`return_related_questions` 或 `search_recency_filter`：

```python
chat = ChatPerplexity(temperature=0.7, model="sonar")
response = chat.invoke(
    "Tell me a joke about cats", extra_body={"search_recency_filter": "week"}
)
response.content
```

```text
"Sure, here's a cat joke for you:\n\nWhy are cats bad storytellers?\n\nBecause they only have one tale. (Pun alert!)\n\nSource: OneLineFun.com [4]"
```

### 读取搜索结果元数据 {#accessing-the-search-results-metadata}

Perplexity 通常会提供一个列表（“search_results”），列出它参考的网页。
无需传入任何特殊参数，该列表会写入
`response.additional_kwargs["search_results"]`。

```python
chat = ChatPerplexity(temperature=0, model="sonar")

response = chat.invoke(
    "What is the tallest mountain in South America?",
)

# Main answer
print(response.content)

# First two supporting search results
response.additional_kwargs["search_results"][:2]
```

```text
The tallest mountain in South America is Aconcagua. It has a summit elevation of approximately 6,961 meters (22,838 feet), making it not only the highest peak in South America but also the highest mountain in the Americas, the Western Hemisphere, and the Southern Hemisphere[1]\[2]\[4].

Aconcagua is located in the Principal Cordillera of the Andes mountain range, in Mendoza Province, Argentina, near the border with Chile[1]\[2]\[4]. It is of volcanic origin but is not an active volcano[4]. The mountain is part of Aconcagua Provincial Park and features several glaciers, including the large Ventisquero Horcones Inferior glacier[1].

In summary, Aconcagua stands as the tallest mountain in South America at about 6,961 meters (22,838 feet) in height.
```

```text
[{'title': 'Aconcagua - Wikipedia',
  'url': 'https://en.wikipedia.org/wiki/Aconcagua',
  'date': None},
 {'title': 'The 10 Highest Mountains in South America - Much Better Adventures',
  'url': 'https://www.muchbetteradventures.com/magazine/highest-mountains-south-america/',
  'date': '2023-07-05'}]
```

## `ChatPerplexity` 也支持流式输出 {#chatperplexity-also-supports-streaming-functionality}

```python
chat = ChatPerplexity(temperature=0.7, model="sonar")

stream = chat.stream_events("Give me a list of famous tourist attractions in Pakistan", version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

```text
Here is a list of some famous tourist attractions in Pakistan:

1. **Minar-e-Pakistan**: A 62-meter high minaret in Lahore that represents the history of Pakistan.
2. **Badshahi Mosque**: A historic mosque in Lahore with a capacity of 10,000 worshippers.
3. **Shalimar Gardens**: A beautiful garden in Lahore with landscaped grounds and a series of cascading pools.
4. **Pakistan Monument**: A national monument in Islamabad representing the four provinces and three districts of Pakistan.
5. **National Museum of Pakistan**: A museum in Karachi showcasing the country's cultural history.
6. **Faisal Mosque**: A large mosque in Islamabad that can accommodate up to 300,000 worshippers.
7. **Clifton Beach**: A popular beach in Karachi offering water activities and recreational facilities.
8. **Kartarpur Corridor**: A visa-free border crossing and religious corridor connecting Gurdwara Darbar Sahib in Pakistan to Gurudwara Sri Kartarpur Sahib in India.
9. **Mohenjo-daro**: An ancient Indus Valley civilization site in Sindh, Pakistan, dating back to around 2500 BCE.
10. **Hunza Valley**: A picturesque valley in Gilgit-Baltistan known for its stunning mountain scenery and unique culture.

These attractions showcase the rich history, diverse culture, and natural beauty of Pakistan, making them popular destinations for both local and international tourists.
```

## `ChatPerplexity` 为 Tier 3 及以上用户提供结构化输出 {#chatperplexity-supports-structured-outputs-for-tier-3-users}

```python
from pydantic import BaseModel


class AnswerFormat(BaseModel):
    first_name: str
    last_name: str
    year_of_birth: int
    num_seasons_in_nba: int


chat = ChatPerplexity(temperature=0.7, model="sonar-pro")
structured_chat = chat.with_structured_output(AnswerFormat)
response = structured_chat.invoke(
    "Tell me about Michael Jordan. Return your answer "
    "as JSON with keys first_name (str), last_name (str), "
    "year_of_birth (int), and num_seasons_in_nba (int)."
)
response
```

```text
AnswerFormat(first_name='Michael', last_name='Jordan', year_of_birth=1963, num_seasons_in_nba=15)
```
