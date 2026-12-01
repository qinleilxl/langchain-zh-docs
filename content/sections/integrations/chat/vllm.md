---
title: "vLLM integration"
titleZh: "vLLM 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/vllm"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 vLLM 聊天模型。"
integration:
  name: vLLM
  pypi: langchain-openai
---

# vLLM 集成

vLLM 可部署为兼容 OpenAI API 协议的服务器。使用 OpenAI API 的应用可以直接切换到 vLLM，查询格式无需改动。

## 概览 {#overview}

本文介绍如何通过 `langchain-openai` 软件包使用 vLLM [聊天模型](/oss/langchain/models)。[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 的所有功能和配置请参阅 [API 参考](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI)。

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) | [`langchain_openai`](https://reference.langchain.com/python/langchain-openai) | 测试版 | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain_openai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain_openai?style=flat-square&label=%20) |

### 模型功能 {#model-features}

是否支持工具调用、多模态输入或逐令牌流式输出等功能，取决于托管的具体模型。

## 配置 {#setup}

请参阅 [vLLM 文档](https://docs.vllm.ai/en/latest/)。

要通过 LangChain 使用 vLLM 模型，请安装 `langchain-openai` 集成包。

### 凭据 {#credentials}

身份验证方式取决于推理服务器的具体配置。

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 vLLM 集成可通过 `langchain-openai` 软件包使用：

```python
pip install -qU langchain-openai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：

```python
from langchain.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
```

```python
inference_server_url = "http://localhost:8000/v1"

llm = ChatOpenAI(
    model="mosaicml/mpt-7b",
    api_key="your api key goes here",
    base_url=inference_server_url,
    max_tokens=5,
    temperature=0,
)
```

## 调用 {#invocation}

```python
messages = [
    SystemMessage(
        content="You are a helpful assistant that translates English to Italian."
    ),
    HumanMessage(
        content="Translate the following sentence from English to Italian: I love programming."
    ),
]
llm.invoke(messages)
```

```text
AIMessage(content=' Io amo programmare', additional_kwargs={}, example=False)
```

---

## API 参考 {#api-reference}

有关 `langchain-openai` 提供的所有功能和配置，请参阅 [ChatOpenAI API 参考](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI)。

也可参阅 [vLLM 文档](https://docs.vllm.ai/en/latest/)。
