---
title: "ChatOllama integration"
titleZh: "ChatOllama 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/ollama"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatOllama 聊天模型。"
integration:
  name: ChatOllama
  pypi: langchain-ollama
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatOllama 集成

使用 [Ollama](https://ollama.com/) 可以在本地运行 `gpt-oss` 等开放权重的大语言模型（LLM）。

Ollama 将模型权重、配置和数据打包，由 Modelfile 定义。它还会优化安装和配置细节，包括 GPU 的使用。

受支持的模型及变体见 [Ollama 模型库](https://ollama.com/search)。

> [!TIP]
>
> **API 参考**
>
> 有关所有功能和配置选项的详细说明，请参阅 [`ChatOllama`](https://reference.langchain.com/python/langchain-ollama/chat_models/ChatOllama) 的 API 参考。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/chat/ollama) | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatOllama`](https://reference.langchain.com/python/langchain-ollama/chat_models/ChatOllama) | [`langchain-ollama`](https://reference.langchain.com/python/langchain-ollama) | ❌ | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-ollama?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-ollama?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools/) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: |:----------------------------------------------------:| :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ |                          ✅                           | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ |

## 配置 {#setup}

[下载安装 Ollama](https://ollama.ai/download)，再按照 [Ollama 配置说明](https://github.com/ollama/ollama?tab=readme-ov-file#ollama)启动本地实例。

拉取聊天和工具调用示例使用的模型：

```bash
ollama pull gpt-oss:20b
```

`ollama pull` 和 `ChatOllama(model=...)` 应使用相同的模型标签。下文的图像、对数概率及自定义角色示例都给出了各自模型的拉取命令。

- 使用 `ollama list` 列出已下载的模型。
- 使用 `ollama run gpt-oss:20b` 在终端中聊天。
- 使用 `ollama help` 查看可用命令。

可选：设置下列环境变量，使用 [LangSmith](/langsmith/observability) 追踪模型调用：

```python
import getpass
import os

os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain Ollama 集成由 `langchain-ollama` 软件包提供：

```bash
pip install -qU langchain-ollama
```

## 实例化 {#instantiation}

实例化配置阶段下载的模型：

```python
from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="gpt-oss:20b",
    temperature=0,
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

读取回复中的内容块：

```python
print(ai_msg.content_blocks)
```

## 工具调用 {#tool-calling}

将 `bind_tools()` 用于支持[工具调用](https://ollama.com/search?&c=tools)的 Ollama 模型，例如配置阶段使用的 `gpt-oss:20b`。

使用 [`@tool`](https://reference.langchain.com/python/langchain-core/tools/convert/tool) 装饰器创建工具。详情见[自定义工具属性](/oss/langchain/tools#customize-tool-properties)。

```python
from typing import List

from langchain.messages import AIMessage
from langchain.tools import tool
from langchain_ollama import ChatOllama


@tool
def validate_user(user_id: int, addresses: List[str]) -> bool:
    """Validate user using historical addresses.

    Args:
        user_id (int): the user ID.
        addresses (List[str]): Previous addresses as a list of strings.
    """
    return True


llm = ChatOllama(
    model="gpt-oss:20b",
    validate_model_on_init=True,
    temperature=0,
).bind_tools([validate_user])

result = llm.invoke(
    "Could you validate user 123? They previously lived at "
    "123 Fake St in Boston MA and 234 Pretend Boulevard in "
    "Houston TX."
)

if isinstance(result, AIMessage) and result.tool_calls:
    print(result.tool_calls)
```

```text
[{'name': 'validate_user', 'args': {'addresses': ['123 Fake St, Boston, MA', '234 Pretend Boulevard, Houston, TX'], 'user_id': '123'}, 'id': 'aef33a32-a34b-4b37-b054-e0d85584772f', 'type': 'tool_call'}]
```

## 多模态 {#multimodal}

选用具有图像能力的模型，例如 [Gemma 3](https://ollama.com/library/gemma3)。请在运行此示例前拉取 `4b` 变体：

```bash
ollama pull gemma3:4b
```

```bash
pip install pillow
```

```python
import base64
from io import BytesIO

from IPython.display import HTML, display
from PIL import Image


def convert_to_base64(pil_image):
    """
    Convert PIL images to Base64 encoded strings

    :param pil_image: PIL image
    :return: Re-sized Base64 string
    """

    buffered = BytesIO()
    pil_image.save(buffered, format="JPEG")  # You can change the format if needed
    img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")
    return img_str


def plt_img_base64(img_base64):
    """
    Display base64 encoded string as image

    :param img_base64:  Base64 string
    """
    # Create an HTML img tag with the base64 string as the source
    image_html = f'<img src="data:image/jpeg;base64,{img_base64}" />'
    # Display the image by rendering the HTML
    display(HTML(image_html))


file_path = "../../../static/img/ollama_example_img.jpg"
pil_image = Image.open(file_path)

image_b64 = convert_to_base64(pil_image)
plt_img_base64(image_b64)
```

```html
<img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJ..." />
```

```python
from langchain.messages import HumanMessage
from langchain_ollama import ChatOllama

llm = ChatOllama(model="gemma3:4b", temperature=0)


def prompt_func(data):
    text = data["text"]
    image = data["image"]

    image_part = {
        "type": "image_url",
        "image_url": f"data:image/jpeg;base64,{image}",
    }

    content_parts = []

    text_part = {"type": "text", "text": text}

    content_parts.append(image_part)
    content_parts.append(text_part)

    return [HumanMessage(content=content_parts)]


from langchain_core.output_parsers import StrOutputParser

chain = prompt_func | llm | StrOutputParser()

query_chain = chain.invoke(
    {"text": "What is the Dollar-based gross retention rate?", "image": image_b64}
)

print(query_chain)
```

## 对数概率 {#log-probabilities}

`ChatOllama` 通过 `logprobs` 和 `top_logprobs` 参数提供逐令牌对数概率。对数概率表示生成过程中每一步的令牌有多大可能被选中。

拉取以下示例使用的模型：

```bash
ollama pull llama3.1
```

### 基本用法 {#basic-usage}

```python
from langchain_ollama import ChatOllama

llm = ChatOllama(model="llama3.1", logprobs=True)

response = llm.invoke("What color is the sky?")
logprobs = response.response_metadata["logprobs"]
for entry in logprobs[:5]:
    print(f"Token: {entry['token']!r:>15}  logprob: {entry['logprob']:.4f}")
```

```text
Token:           'The'  logprob: -0.1094
Token:       ' answer'  logprob: -1.7309
Token:             ','  logprob: -1.5854
Token:           ' of'  logprob: -0.4066
Token:       ' course'  logprob: -0.0000
```

### 每个位置概率最高的 K 个候选令牌 {#top-k-alternatives-per-token}

使用 `top_logprobs` 返回每个位置最有可能的候选令牌：

```python
llm = ChatOllama(model="llama3.1", logprobs=True, top_logprobs=3)

response = llm.invoke("The capital of France is")
logprobs = response.response_metadata["logprobs"]
for entry in logprobs[:3]:
    print(f"Chosen: {entry['token']!r}")
    if entry.get("top_logprobs"):
        for alt in entry["top_logprobs"]:
            print(f"    {alt['token']!r:>12}  logprob: {alt['logprob']:.4f}")
```

```text
Chosen: 'Paris'
         'Paris'  logprob: -0.5567
           'The'  logprob: -0.9152
            '**'  logprob: -4.0410
Chosen: '.'
             '.'  logprob: -0.3831
    '<|eot_id|>'  logprob: -1.5511
             '!'  logprob: -2.3379
```

## 推理模型与自定义消息角色 {#reasoning-models-and-custom-message-roles}

部分模型（例如 IBM 的 [Granite 3.2](https://ollama.com/library/granite3.2)）支持使用自定义消息角色来启用推理。

要使用 Granite 3.2 的推理功能，请传入一条角色为 `"control"`、内容为 `"thinking"` 的消息。由于 `"control"` 不是标准消息角色，请用 [ChatMessage](https://reference.langchain.com/python/langchain-core/messages/chat/ChatMessage) 对象实现：

```bash
ollama pull granite3.2:8b
```

```python
from langchain.messages import HumanMessage
from langchain_core.messages import ChatMessage
from langchain_ollama import ChatOllama

llm = ChatOllama(model="granite3.2:8b")

messages = [
    ChatMessage(role="control", content="thinking"),
    HumanMessage("What is 3^3?"),
]

response = llm.invoke(messages)
print(response.content)
```

```text
Here is my thought process:
The user is asking for the value of 3 raised to the power of 3, which is a basic exponentiation operation.

Here is my response:

3^3 (read as "3 to the power of 3") equals 27.

This calculation is performed by multiplying 3 by itself three times: 3*3*3 = 27.
```

模型会给出推理过程以及最终答复。

## API 参考 {#api-reference}

有关 `ChatOllama` 所有功能与配置选项的详细文档，请参阅 [API 参考](https://reference.langchain.com/python/langchain-ollama/chat_models/ChatOllama)。
