---
title: "Microsoft Foundry Chat Models integration"
titleZh: "Microsoft Foundry 聊天模型集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/azure_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 AzureAIOpenAIApiChatModel 聊天模型。"
integration:
  name: AzureAIOpenAIApiChatModel
  pypi: langchain-azure-ai
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: true
---

# Microsoft Foundry 聊天模型集成

本文介绍如何使用 `AzureAIOpenAIApiChatModel` [聊天模型](/oss/langchain/models)。

`AzureAIOpenAIApiChatModel` 类使用 Azure AI Foundry 的 OpenAI 兼容 API。AI Foundry 提供 AzureOpenAI、Cohere、Llama、Phi-3/4、DeepSeek-R1 等聊天模型。关于最新模型以及费用、上下文窗口和支持的输入类型，请参阅 [Azure 文档](https://learn.microsoft.com/azure/ai-studio/how-to/model-catalog-overview)。

Microsoft Foundry 提供对模型和 Azure 服务的项目级访问。如果应用使用 Foundry 项目、Azure 凭据或其他 Foundry 功能，请使用 `langchain-azure-ai` 中的 `AzureAIOpenAIApiChatModel`。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| `ChatOpenAI`    | `langchain-openai` | ✅ | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-openai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-openai?style=flat-square&label=%20) |
| `ChatAnthropic` | `langchain-anthropic` | ✅ | ✅ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-anthropic?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-anthropic?style=flat-square&label=%20) |
| `AzureAIOpenAIApiChatModel` | `langchain-azure-ai` | ✅ | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-azure-ai?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-azure-ai?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅|

## 配置 {#setup}

要使用 `AzureAIOpenAIApiChatModel` 模型，请创建 [Azure 账号](https://azure.microsoft.com/pricing/purchase-options/azure-account)、获取 API 密钥，并安装 `langchain-azure-ai` 集成包。

### 凭据 {#credentials}

请参阅 [Azure 文档](https://learn.microsoft.com/en-us/azure/ai-studio/how-to/develop/sdk-overview?tabs=sync&pivots=programming-language-python)，了解如何创建部署并生成 API 密钥。模型部署完毕后，点击 AI Foundry 中的“获取端点”（Get endpoint）按钮，查看端点和 API 密钥。然后设置环境变量：


<details>
<summary>Shell</summary>

```bash
export AZURE_AI_PROJECT_ENDPOINT="https://<resource>.services.ai.azure.com/api/projects/<project>"
```

</details>


<details>
<summary>Python</summary>

```python
import getpass
import os

if not os.getenv("AZURE_AI_PROJECT_ENDPOINT"):
    os.environ["AZURE_AI_PROJECT_ENDPOINT"] = getpass.getpass(
        "Enter your Azure AI project endpoint: "
    )
```

</details>


如需自动追踪模型调用，也可以设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain `AzureAIOpenAIApiChatModel` 集成由 `langchain-azure-ai` 软件包提供：

```bash pip
pip install -qU langchain-azure-ai
```

```bash uv
uv add langchain-azure-ai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成聊天补全：


<details>
<summary>项目快速入门</summary>

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel

llm = AzureAIOpenAIApiChatModel(
    model="gpt-6.1-sol",  # your Foundry model deployment name
    credential=DefaultAzureCredential(),
)
```

</details>


<details>
<summary>模型参数</summary>

```python
from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel
from azure.identity import DefaultAzureCredential

llm = AzureAIOpenAIApiChatModel(
    model="gpt-4o",
    credential=DefaultAzureCredential(),
    temperature=0,
    max_tokens=None,
    max_retries=2,
)
```

</details>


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
AIMessage(content="J'adore programmer.", additional_kwargs={}, response_metadata={'model': 'gpt-4o-2024-05-13', 'token_usage': {'input_tokens': 31, 'output_tokens': 4, 'total_tokens': 35}, 'finish_reason': 'stop'}, id='run-c082dffd-b1de-4b3f-943f-863836663ddb-0', usage_metadata={'input_tokens': 31, 'output_tokens': 4, 'total_tokens': 35})
```

```python
print(ai_msg.content)
```

```text
J'adore programmer.
```
