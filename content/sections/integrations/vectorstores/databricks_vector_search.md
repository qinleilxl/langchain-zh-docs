---
title: "Databricks vector search integration"
titleZh: "Databricks 向量搜索集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/databricks_vector_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Databricks vector search 向量存储。"
integration:
  name: DatabricksVectorSearch
  pypi: databricks-langchain
  featured: true
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: true
  async_api: true
  passes_standard_tests: false
  multi_tenancy: false
  ids_in_add_documents: true
---

# Databricks 向量搜索集成

[Databricks Vector Search](https://docs.databricks.com/en/generative-ai/vector-search.html) 是无服务器相似性搜索引擎，可将数据的向量表示和元数据存入向量数据库。它可以基于 Unity Catalog 管理的 Delta 表创建自动更新的向量搜索索引，再通过简单的 API 查询索引，返回最相似的向量。

本笔记本介绍如何搭配 Databricks Vector Search 使用 LangChain。

## 配置 {#setup}

要访问 Databricks 模型，需要创建 Databricks 账号、配置凭据（仅在 Databricks 工作区外运行时需要），并安装所需软件包。

### 凭据（仅在 Databricks 外部运行时需要） {#credentials-only-if-you-are-outside-databricks}

如果在 Databricks 内运行 LangChain 应用，可以跳过此步骤。

否则，需要将 Databricks 工作区的主机名和个人访问令牌分别手动写入 `DATABRICKS_HOST` 和 `DATABRICKS_TOKEN` 环境变量。获取访问令牌的方法见[身份验证文档](https://docs.databricks.com/en/dev-tools/auth/index.html#databricks-personal-access-tokens)。

```python
import getpass
import os

os.environ["DATABRICKS_HOST"] = "https://your-databricks-workspace"
if "DATABRICKS_TOKEN" not in os.environ:
    os.environ["DATABRICKS_TOKEN"] = getpass.getpass(
        "Enter your Databricks access token: "
    )
```

### 安装 {#installation}

LangChain 的 Databricks 集成位于 `databricks-langchain` 软件包中。

```python
pip install -qU databricks-langchain
```

### 创建向量搜索端点和索引（如尚未创建） {#create-a-vector-search-endpoint-and-index-if-you-havent-already}

本节使用客户端 SDK 创建 Databricks Vector Search 端点和索引。

如果已有端点和索引，可以跳过本节，直接前往「实例化」一节。

首先实例化 Databricks VectorSearch 客户端：

```python
from databricks.vector_search.client import VectorSearchClient

client = VectorSearchClient()
```

接下来创建新的 VectorSearch 端点。

```python
endpoint_name = "<your-endpoint-name>"

client.create_endpoint(name=endpoint_name, endpoint_type="STANDARD")
```

最后创建可在端点上查询的索引。Databricks Vector Search 有两种索引，`DatabricksVectorSearch` 类均支持。

* **Delta 同步索引**自动与源 Delta 表同步，随表中底层数据的变化自动增量更新索引。

* **直接向量访问索引**支持直接读写向量和元数据。用户负责使用 REST API 或 Python SDK 更新这张表。

对于 Delta 同步索引，可以选择由 Databricks 管理嵌入，也可以通过 LangChain 嵌入类自行管理。

以下代码创建**直接访问**索引。另一种索引的创建方法见 [Databricks 文档](https://docs.databricks.com/en/generative-ai/create-query-vector-search.html)。

```python
index_name = "<your-index-name>"  # Format: "<catalog>.<schema>.<index-name>"

index = client.create_direct_access_index(
    endpoint_name=endpoint_name,
    index_name=index_name,
    primary_key="id",
    # Dimension of the embeddings. Please change according to the embedding model you are using.
    embedding_dimension=3072,
    # A column to store the embedding vectors for the text data
    embedding_vector_column="text_vector",
    schema={
        "id": "string",
        "text": "string",
        "text_vector": "array<float>",
        # Optional metadata columns
        "source": "string",
    },
)

index.describe()
```

## 实例化 {#instantiation}

`DatabricksVectorSearch` 的实例化方式取决于索引使用的是 Databricks 托管嵌入还是自行管理的嵌入。后一种由你选择 LangChain Embeddings 对象。

如果使用 Databricks 托管嵌入的 Delta 同步索引：

```python
from databricks_langchain import DatabricksVectorSearch

vector_store = DatabricksVectorSearch(
    endpoint=endpoint_name,
    index_name=index_name,
)
```

如果使用直接访问索引，或使用自主管理嵌入的 Delta 同步索引，
还需要提供嵌入模型和源表中用于
生成嵌入的文本列：



<details>
<summary>OpenAI</summary>

```shell
pip install -U "langchain-openai"
```

```python
import getpass
import os

if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter API key for OpenAI: ")

from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-large")
```

</details>


<details>
<summary>Azure</summary>

```shell
pip install -U "langchain-openai"
```

```python
import getpass
import os

if not os.environ.get("AZURE_OPENAI_API_KEY"):
    os.environ["AZURE_OPENAI_API_KEY"] = getpass.getpass("Enter API key for Azure: ")

from langchain_openai import AzureOpenAIEmbeddings

embeddings = AzureOpenAIEmbeddings(
    azure_endpoint=os.environ["AZURE_OPENAI_ENDPOINT"],
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
    openai_api_version=os.environ["AZURE_OPENAI_API_VERSION"],
)
```

</details>


<details>
<summary>Google Gemini</summary>

```shell
pip install -qU langchain-google-genai
```

```python
import getpass
import os

if not os.environ.get("GOOGLE_API_KEY"):
    os.environ["GOOGLE_API_KEY"] = getpass.getpass("Enter API key for Google Gemini: ")

from langchain_google_genai import GoogleGenerativeAIEmbeddings

embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")
```

</details>


<details>
<summary>Gemini Enterprise Agent Platform</summary>

```shell
pip install -qU langchain-google-vertexai
```

```python
from langchain_google_vertexai import VertexAIEmbeddings

embeddings = VertexAIEmbeddings(model="text-embedding-005")
```

</details>



<details>
<summary>AWS</summary>

```shell
pip install -qU langchain-aws
```

```python
from langchain_aws import BedrockEmbeddings

embeddings = BedrockEmbeddings(model_id="amazon.titan-embed-text-v2:0")
```

</details>



<details>
<summary>HuggingFace</summary>

```shell
pip install -qU langchain-huggingface
```

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-mpnet-base-v2",
    encode_kwargs={"normalize_embeddings": True},
)
```

</details>



<details>
<summary>Ollama</summary>

```shell
pip install -qU langchain-ollama
```

```python
from langchain_ollama import OllamaEmbeddings

embeddings = OllamaEmbeddings(model="llama3")
```

</details>



<details>
<summary>Cohere</summary>

```shell
pip install -qU langchain-cohere
```

```python
import getpass
import os

if not os.environ.get("COHERE_API_KEY"):
    os.environ["COHERE_API_KEY"] = getpass.getpass("Enter API key for Cohere: ")

from langchain_cohere import CohereEmbeddings

embeddings = CohereEmbeddings(model="embed-english-v3.0")
```

</details>



<details>
<summary>MistralAI</summary>

```shell
pip install -qU langchain-mistralai
```

```python
import getpass
import os

if not os.environ.get("MISTRALAI_API_KEY"):
    os.environ["MISTRALAI_API_KEY"] = getpass.getpass("Enter API key for MistralAI: ")

from langchain_mistralai import MistralAIEmbeddings

embeddings = MistralAIEmbeddings(model="mistral-embed")
```

</details>



<details>
<summary>Nomic</summary>

```shell
pip install -qU langchain-nomic
```

```python
import getpass
import os

if not os.environ.get("NOMIC_API_KEY"):
    os.environ["NOMIC_API_KEY"] = getpass.getpass("Enter API key for Nomic: ")

from langchain_nomic import NomicEmbeddings

embeddings = NomicEmbeddings(model="nomic-embed-text-v1.5")
```

</details>



<details>
<summary>NVIDIA</summary>

```shell
pip install -qU langchain-nvidia-ai-endpoints
```

```python
import getpass
import os

if not os.environ.get("NVIDIA_API_KEY"):
    os.environ["NVIDIA_API_KEY"] = getpass.getpass("Enter API key for NVIDIA: ")

from langchain_nvidia_ai_endpoints import NVIDIAEmbeddings

embeddings = NVIDIAEmbeddings(model="NV-Embed-QA")
```

</details>



<details>
<summary>Voyage AI</summary>

```shell
pip install -qU langchain-voyageai
```

```python
import getpass
import os

if not os.environ.get("VOYAGE_API_KEY"):
    os.environ["VOYAGE_API_KEY"] = getpass.getpass("Enter API key for Voyage AI: ")

from langchain_voyageai import VoyageAIEmbeddings

embeddings = VoyageAIEmbeddings(model="voyage-3")
```

</details>



<details>
<summary>IBM watsonx</summary>

```shell
pip install -qU langchain-ibm
```

```python
import getpass
import os

if not os.environ.get("WATSONX_APIKEY"):
    os.environ["WATSONX_APIKEY"] = getpass.getpass("Enter API key for IBM watsonx: ")

from langchain_ibm import WatsonxEmbeddings

embeddings = WatsonxEmbeddings(
    model_id="ibm/slate-125m-english-rtrvr",
    url="https://us-south.ml.cloud.ibm.com",
    project_id="<WATSONX PROJECT_ID>",
)
```

</details>



<details>
<summary>模拟嵌入</summary>

```shell
pip install -qU langchain-core
```

```python
from langchain_core.embeddings import DeterministicFakeEmbedding

embeddings = DeterministicFakeEmbedding(size=4096)
```

</details>



<details>
<summary>Isaacus</summary>

```shell
pip install -qU langchain-isaacus
```

```python
import getpass
import os

if not os.environ.get("ISAACUS_API_KEY"):
    os.environ["ISAACUS_API_KEY"] = getpass.getpass("Enter API key for Isaacus: ")

from langchain_isaacus import IsaacusEmbeddings

embeddings = IsaacusEmbeddings(model="kanon-2-embedder")
```

</details>



```python
# | output: false
# | echo: false
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-large")
```

```python
vector_store = DatabricksVectorSearch(
    endpoint=endpoint_name,
    index_name=index_name,
    embedding=embeddings,
    # The column name in the index that contains the text data to be embedded
    text_column="document_content",
)
```

## 管理向量存储 {#manage-vector-store}

### 向向量存储添加条目 {#add-items-to-vector-store}

注意：只有**直接访问**索引支持通过 `add_documents` 方法向向量存储添加条目。

```python
from langchain_core.documents import Document

document_1 = Document(page_content="foo", metadata={"source": "https://example.com"})

document_2 = Document(page_content="bar", metadata={"source": "https://example.com"})

document_3 = Document(page_content="baz", metadata={"source": "https://example.com"})

documents = [document_1, document_2, document_3]

vector_store.add_documents(documents=documents, ids=["1", "2", "3"])
```

```python
['1', '2', '3']
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

注意：只有**直接访问**索引支持通过 `delete` 方法从向量存储删除条目。

```python
vector_store.delete(ids=["3"])
```

```text
True
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，通常会在链或智能体运行时查询它。

### 直接查询 {#query-directly}

可以按以下方式执行简单的相似性搜索：

```python
results = vector_store.similarity_search(
    query="thud", k=1, filter={"source": "https://example.com"}
)
for doc in results:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

```text
* foo [{'id': '1'}]
```

注意：相似性搜索默认只返回主键和文本列。要检索文档的自定义元数据，请在初始化向量存储时，通过 `columns` 参数传入额外的列。

```python
vector_store = DatabricksVectorSearch(
    endpoint=endpoint_name,
    index_name=index_name,
    embedding=embeddings,
    text_column="text",
    columns=["source"],
)

results = vector_store.similarity_search(query="thud", k=1)
for doc in results:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

```text
* foo [{'source': 'https://example.com', 'id': '1'}]
```

如果想执行相似性搜索并获取对应的分数，可以运行：

```python
results = vector_store.similarity_search_with_score(
    query="thud", k=1, filter={"source": "https://example.com"}
)
for doc, score in results:
    print(f"* [SIM={score:3f}] {doc.page_content} [{doc.metadata}]")
```

```text
* [SIM=0.414035] foo [{'source': 'https://example.com', 'id': '1'}]
```

### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = vector_store.as_retriever(search_type="mmr", search_kwargs={"k": 1})
retriever.invoke("thud")
```

```text
[Document(metadata={'source': 'https://example.com', 'id': '1'}, page_content='foo')]
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

---

## API 参考 {#api-reference}

有关 DatabricksVectorSearch 的所有功能和配置，请参阅 [API 参考](https://api-docs.databricks.com/python/databricks-ai-bridge/latest/databricks_langchain.html#databricks_langchain.DatabricksVectorSearch)。
