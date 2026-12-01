---
title: "Gemini Enterprise Agent Platform integration"
titleZh: "Gemini Enterprise Agent Platform 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/google_vertex_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Gemini Enterprise Agent Platform 的嵌入模型。"
integration:
  name: Gemini Enterprise Agent Platform
  pypi: langchain-google-vertexai
---

# Gemini Enterprise Agent Platform 嵌入集成

> [!WARNING]
>
> **已弃用**
>
> 此集成已弃用，将在后续版本中移除。请改用 [`GoogleGenerativeAIEmbeddings`](/oss/integrations/embeddings/google_generative_ai)。详情见[发布说明和迁移指南](https://github.com/langchain-ai/langchain-google/discussions/1422)。

本页介绍如何使用 LangChain 接入 Gemini Enterprise Agent Platform 上的嵌入模型。有关 `VertexAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-vertexai/embeddings/VertexAIEmbeddings)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 提供方 | 软件包 |
|:--------:|:-------:|
| [Google](/oss/integrations/providers/google) | [`langchain-google-vertexai`](https://reference.langchain.com/python/langchain-google-vertexai/embeddings/VertexAIEmbeddings) |

## 配置 {#setup}

要访问 Gemini Enterprise Agent Platform 上的嵌入模型，需要：

- 创建 Google Cloud 账号。
- 安装 `langchain-google-vertexai` 集成包。

### 凭据 {#credentials}

前往 [Google Cloud](https://cloud.google.com/free/) 注册账号，然后设置 `GOOGLE_APPLICATION_CREDENTIALS` 环境变量。

关于凭据，请参阅：

- [应用默认凭据（ADC）](https://cloud.google.com/docs/authentication/application-default-credentials#GAC)
- [Google Auth Python 模块](https://googleapis.dev/python/google-auth/latest/reference/google.auth.html#module-google.auth)

**验证 Notebook 环境（可选，仅限 Colab）**

如果在 Google Colab 中运行此 Notebook，请执行下面的单元格完成身份验证。

```python
import sys

if "google.colab" in sys.modules:
    from google.colab import auth

    auth.authenticate_user()
```

**设置 Google Cloud 项目信息并初始化 Gemini Enterprise Agent Platform SDK**

要使用 Gemini Enterprise Agent Platform，必须已有 Google Cloud 项目，并[启用 Gemini Enterprise Agent Platform API](https://console.cloud.google.com/flows/enableapi?apiid=aiplatform.googleapis.com)。

有关详细步骤，请参阅[配置项目和开发环境](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/start/cloud-environment)。

```python
PROJECT_ID = "[your-project-id]"  # @param {type:"string"}
LOCATION = "us-central1"  # @param {type:"string"}

import vertexai

vertexai.init(project=PROJECT_ID, location=LOCATION)
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Gemini Enterprise Agent Platform embeddings 集成由 `langchain-google-vertexai` 包提供：

```python
pip install -qU langchain-google-vertexai
```

## 实例化 {#instantiation}

现在可以实例化模型并生成嵌入：

> 请查阅[支持的模型列表](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/embeddings/get-text-embeddings#supported-models)。

```python
from langchain_google_vertexai import VertexAIEmbeddings

# Initialize the a specific Embeddings Model version
embeddings = VertexAIEmbeddings(model_name="gemini-embedding-001")
```

## 索引与检索 {#indexing-and-retrieval}

检索增强生成（RAG）流程通常使用嵌入模型为数据建立索引，也用它生成后续检索所用的查询向量。详细步骤见 [RAG 教程](/oss/deepagents/rag)。

下面使用前面初始化的 `embeddings` 对象建立索引并执行检索。本例会把一份示例文档存入 `InMemoryVectorStore`，再从中检索这份文档。

```python
# Create a vector store with a sample text
from langchain_core.vectorstores import InMemoryVectorStore

text = "LangChain is the framework for building context-aware reasoning applications"

vectorstore = InMemoryVectorStore.from_texts(
    [text],
    embedding=embeddings,
)

# Use the vectorstore as a retriever
retriever = vectorstore.as_retriever()

# Retrieve the most similar text
retrieved_documents = retriever.invoke("What is LangChain?")

# show the retrieved document's content
retrieved_documents[0].page_content
```

```text
'LangChain is the framework for building context-aware reasoning applications'
```

## 直接使用 {#direct-usage}

向量存储和检索器在底层分别调用 `embeddings.embed_documents(...)` 和 `embeddings.embed_query(...)`，为 `from_texts` 写入的文本和检索时传给 `invoke` 的查询生成嵌入。

也可以根据需要直接调用这些方法来获取嵌入。

### 嵌入单条文本 {#embed-single-texts}

使用 `embed_query` 为单条文本或单份文档生成嵌入：

```python
single_vector = embeddings.embed_query(text)
print(str(single_vector)[:100])  # Show the first 100 characters of the vector
```

```text
[-0.02831101417541504, 0.022063178941607475, -0.07454229146242142, 0.006448323838412762, 0.001955120
```

### 嵌入多条文本 {#embed-multiple-texts}

使用 `embed_documents` 为多条文本生成嵌入：

```python
text2 = (
    "LangGraph is a library for building stateful, multi-actor applications with LLMs"
)
two_vectors = embeddings.embed_documents([text, text2])
for vector in two_vectors:
    print(str(vector)[:100])  # Show the first 100 characters of the vector
```

```text
[-0.01092718355357647, 0.01213780976831913, -0.05650627985596657, 0.006737854331731796, 0.0085973171
[0.010135706514120102, 0.01234869472682476, -0.07284046709537506, 0.00027134662377648056, 0.01546290
```

---

## API 参考 {#api-reference}

有关 `VertexAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-vertexai/embeddings/VertexAIEmbeddings)。
