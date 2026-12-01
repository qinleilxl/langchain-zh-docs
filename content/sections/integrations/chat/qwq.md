---
title: "ChatQwQ integration"
titleZh: "ChatQwQ 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/qwq"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatQwQ 聊天模型。"
integration:
  name: ChatQwQ
  pypi: langchain-qwq
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# ChatQwQ 集成

`ChatQwQ` 将 Qwen 思考模型接入 LangChain 的[聊天模型接口](/oss/langchain/models)。`langchain-qwq` 软件包还提供 [`ChatQwen`](/oss/integrations/chat/qwen)，它通过构造函数参数提供思考模式控制选项。

> [!WARNING]
>
> 阿里云于 2026 年 10 月 10 日在北京与新加坡区域下线了 `qwq-plus`。详情见[模型下线公告](https://www.alibabacloud.com/en/notice/model_studionotice_on_the_decommissioning_of_certain_historical_mainline_models_731)。
>
> `ChatQwQ` 仍默认使用 `qwq-plus`。请显式设置 `model` 并按下文所示开启思考模式。软件包名称和导入语句不变。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | 下载量 | 版本 |
| :--- | :--- |  :---: | :---: | :---: |
| [`ChatQwQ`](https://pypi.org/project/langchain-qwq/) | [`langchain-qwq`](https://pypi.org/project/langchain-qwq/) | 测试版 | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-qwq?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-qwq?style=flat-square&label=%20) |

### 模型功能 {#model-features}

下表功能适用于本文使用的通义千问 Plus 文本模型。模型功能及可用性因端点和区域而异。

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming#llm-tokens) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ |

## 配置 {#setup}

请使用有权调用选定模型的阿里云百炼账号。本指南示例需要 Python 3.10 或更新版本。

### 凭据 {#credentials}

在[阿里云 API 密钥页面](https://account.alibabacloud.com/login/login.htm?oauth_callback=https%3A%2F%2Fbailian.console.alibabacloud.com%2F%3FapiKey%3D1&lang=en#/api-key)生成 API 密钥，然后设置 `DASHSCOPE_API_KEY`：

```python
import getpass
import os

if not os.getenv("DASHSCOPE_API_KEY"):
    os.environ["DASHSCOPE_API_KEY"] = getpass.getpass("Enter your DashScope API key: ")
```

默认基础 URL 为 `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`。请设置 `DASHSCOPE_API_BASE` 或传入 `base_url` 来使用所在区域的端点。该端点必须同时支持所用的 API 密钥和模型。

### 安装 {#installation}

安装 `langchain-qwq` 软件包：

```bash
pip install -qU "langchain-qwq>=0.4.0"
```

## 实例化 {#instantiation}

选择受支持的 Qwen 模型，通过 `extra_body` 开启思考模式：

```python
from langchain_qwq import ChatQwQ

llm = ChatQwQ(
    model="qwen-plus-2025-12-01",
    extra_body={"enable_thinking": True},
    max_tokens=3_000,
    timeout=None,
    max_retries=2,
)
```

也可以使用 `ChatQwen` 的 `enable_thinking` 参数：

```python
from langchain_qwq import ChatQwen

qwen = ChatQwen(model="qwen-plus-2025-12-01", enable_thinking=True)
response = qwen.invoke("What is 17 multiplied by 19?")
print(response.content_blocks)
```

有关受支持的模型和思考模式设置，请参阅[阿里云思考模式文档](https://www.alibabacloud.com/help/en/model-studio/deep-thinking)。

## 调用 {#invocation}

以下示例使用 `ChatQwQ` 的 `llm` 实例：

```python
messages = [
    (
        "system",
        "You are a helpful assistant that translates English to French. "
        "Translate the user sentence.",
    ),
    ("human", "I love programming."),
]
ai_msg = llm.invoke(messages)
print(ai_msg.content_blocks)
```

如果提供商返回推理内容，`additional_kwargs` 也包含其 `reasoning_content` 字段：

```python
print(ai_msg.additional_kwargs.get("reasoning_content", ""))
```

`content_blocks` 提供 LangChain 统一格式的文本和推理内容。访问这一属性不需要 `output_version="v1"`，此集成也不支持该配置。

## 流式输出回复 {#stream-responses}

模型生成回复时，流式调用会逐次返回消息片段：

```python
for chunk in llm.stream("What is 17 multiplied by 19?"):
    print(chunk.content_blocks)
```

如需异步调用，请使用 `ainvoke`：

```python
import asyncio

from langchain_qwq import ChatQwQ


async def main() -> None:
    model = ChatQwQ(
        model="qwen-plus-2025-12-01",
        extra_body={"enable_thinking": True},
    )
    response = await model.ainvoke("What is 17 multiplied by 19?")
    print(response.content_blocks)


asyncio.run(main())
```

在已有事件循环运行的笔记本中，请使用 `await main()` 而非 `asyncio.run(main())`。

## 工具调用 {#tool-calling}

工具调用让模型可以请求执行某个函数并提供参数。`bind_tools` 会把工具定义发给模型，但不会执行工具。

### 配合 `bind_tools` 使用 {#use-with-bind_tools}

```python
from langchain.tools import tool
from langchain_qwq import ChatQwQ


@tool
def multiply(first_int: int, second_int: int) -> int:
    """Multiply two integers together."""
    return first_int * second_int


llm = ChatQwQ(
    model="qwen-plus-2025-12-01",
    extra_body={"enable_thinking": True},
)
llm_with_tools = llm.bind_tools([multiply])
msg = llm_with_tools.invoke("Use multiply to calculate 5 times forty two.")
print(msg.tool_calls)
```

> [!NOTE]
>
> 完整缓冲工具参数需要 `langchain-qwq>=0.4.0`。


`ChatQwQ` 会缓冲工具参数，直到提供商完成生成或正常结束流。有效的 JSON 会保留原样，格式不正确的 JSON 要等参数完整拼接后才尝试修复。文本和推理内容仍会立即输出。出错或取消时，不会输出未完成的工具调用。这一行为适用于同步与异步流式调用，也适用于回调。

## 结构化输出 {#structured-output}

`ChatQwQ` 通过函数调用返回结构化结果，并使用 Pydantic 模式对解析后的结果进行验证：

```python
from langchain_qwq import ChatQwQ
from pydantic import BaseModel


class Person(BaseModel):
    name: str
    age: int


model = ChatQwQ(
    model="qwen-plus-2025-12-01",
    extra_body={"enable_thinking": True},
)
structured = model.with_structured_output(Person, method="function_calling")
person = structured.invoke("Extract the person: Alice is 30 years old.")
print(person)
```

向 `ChatQwQ` 传入 `method="json_mode"` 或 `method="json_schema"` 也会选择函数调用。这两个设置不会在该封装中启用原生 JSON 模式。

## 视觉支持 {#vision-support}

本文的文本模型不接受图像或视频。对于视觉任务，请通过 `ChatQwen` 选择兼容的模型和端点。发送[多模态消息](/oss/langchain/messages#multimodal)前，请确认提供商支持相应的输入格式。

## 另请参阅 {#see-also}

- [软件包文档](https://pypi.org/project/langchain-qwq/)
- [ChatQwen 集成](/oss/integrations/chat/qwen)
- [聊天模型](/oss/langchain/models)
