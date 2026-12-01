---
title: "DatabricksEmbeddings integration"
titleZh: "DatabricksEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/databricks"
status: "translated"
descriptionZh: "使用 LangChain 接入 DatabricksEmbeddings 嵌入模型。"
integration:
  name: DatabricksEmbeddings
  pypi: databricks-langchain
  featured: true
---

# DatabricksEmbeddings 集成

> [Databricks](https://www.databricks.com/) Lakehouse Platform 将数据、分析和 AI 整合到同一平台。

本指南介绍如何开始使用 `DatabricksEmbeddings` [嵌入模型](/oss/integrations/embeddings)。有关此类的全部功能和配置，请参阅 [API 参考](https://api-docs.databricks.com/python/databricks-ai-bridge/latest/databricks_langchain.html#databricks_langchain.DatabricksEmbeddings)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 |
| :--- | :--- |
| [`DatabricksEmbeddings`](https://api-docs.databricks.com/python/databricks-ai-bridge/latest/databricks_langchain.html#databricks_langchain.DatabricksEmbeddings) | [databricks-langchain](/oss/integrations/providers/databricks) |

### 支持的方法 {#supported-methods}

`DatabricksEmbeddings` 支持 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 类的所有方法，包括异步 API。

### 端点要求 {#endpoint-requirement}

`DatabricksEmbeddings` 封装的服务端点必须采用与 OpenAI 兼容的嵌入输入和输出格式（参见[格式参考](https://mlflow.org/docs/latest/llms/deployments/index.html#embeddings)）。只要格式兼容，就可以使用 [Databricks Model Serving](https://docs.databricks.com/en/machine-learning/model-serving/index.html) 托管的任一端点类型：

1. **基础模型**：从经过筛选的先进基础模型中选择，例如 BAAI General Embedding（BGE）。这些端点可在 Databricks 工作区内直接使用，无需配置。
2. **自定义模型**：通过 MLflow 将自定义嵌入模型部署到服务端点，框架可选 LangChain、PyTorch、Transformers 等。
3. **外部模型**：Databricks 端点可以代理 Databricks 之外托管的模型，例如 OpenAI `text-embedding-3` 等专有模型服务。

## 配置 {#setup}

要访问 Databricks 模型，请创建 Databricks 账号并安装所需的软件包。只有在 Databricks 工作区之外运行时才需配置凭据。

### 凭据（仅在 Databricks 工作区外运行时需要） {#credentials-only-if-you-are-outside-databricks}

如果 LangChain 应用运行在 Databricks 内，可以跳过此步骤。

否则，需要将 Databricks 工作区的主机名和个人访问令牌分别设为 `DATABRICKS_HOST` 和 `DATABRICKS_TOKEN` 环境变量。有关如何获取令牌，请参阅[身份验证文档](https://docs.databricks.com/en/dev-tools/auth/index.html#databricks-personal-access-tokens)。

```python
import getpass
import os

os.environ["DATABRICKS_HOST"] = "https://your-workspace.cloud.databricks.com"
if "DATABRICKS_TOKEN" not in os.environ:
    os.environ["DATABRICKS_TOKEN"] = getpass.getpass(
        "Enter your Databricks access token: "
    )
```

### 安装 {#installation}

LangChain 的 Databricks 集成由 `databricks-langchain` 包提供：

```python
pip install -qU databricks-langchain
```

## 实例化 {#instantiation}

```python
from databricks_langchain import DatabricksEmbeddings

embeddings = DatabricksEmbeddings(
    endpoint="databricks-bge-large-en",
    # Specify parameters for embedding queries and documents if needed
    # query_params={...},
    # document_params={...},
)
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
retrieved_document = retriever.invoke("What is LangChain?")

# show the retrieved document's content
retrieved_document[0].page_content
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

### 异步使用 {#async-usage}

也可以使用 `aembed_query` 和 `aembed_documents` 异步生成嵌入：

```python
import asyncio


async def async_example():
    single_vector = await embeddings.aembed_query(text)
    print(str(single_vector)[:100])  # Show the first 100 characters of the vector


asyncio.run(async_example())
```

---

## API 参考 {#api-reference}

有关 `DatabricksEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://api-docs.databricks.com/python/databricks-ai-bridge/latest/databricks_langchain.html#databricks_langchain.DatabricksEmbeddings)。
