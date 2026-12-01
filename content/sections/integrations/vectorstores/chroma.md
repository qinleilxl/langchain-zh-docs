---
title: "Chroma integration"
titleZh: "Chroma 集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/chroma"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Chroma 向量存储。"
integration:
  name: Chroma
  pypi: langchain-chroma
---

# Chroma 集成

本笔记本介绍如何开始使用 `Chroma` 向量存储。

> [Chroma](https://docs.trychroma.com/docs/overview/getting-started) 是面向 AI 应用的开源向量数据库，注重开发效率与体验。Chroma 采用 Apache 2.0 许可证。请参阅 [Chroma 文档](https://docs.trychroma.com/reference/python/collection)及 [LangChain 集成的 API 参考](https://reference.langchain.com/python/langchain-chroma/vectorstores/Chroma)。

> [!INFO]
>
> **Chroma Cloud**
>
> Chroma Cloud 支持无服务器的向量搜索和全文搜索，速度快、成本低、易于使用和扩展。可在 30 秒内创建一个数据库，并使用 5 美元的免费额度试用。
>
> [开始使用 Chroma Cloud](https://trychroma.com/signup)


## 配置 {#setup}

要使用 `Chroma` 向量存储，请安装 `langchain-chroma` 集成包。

```python
pip install -qU "langchain-chroma>=0.1.2"
```

### 凭据 {#credentials}

不需要凭据就能使用 `Chroma` 向量存储，只需安装上面的包。

如果你使用 [Chroma Cloud](https://trychroma.com/signup)，请设置环境变量 `CHROMA_TENANT`、`CHROMA_DATABASE` 和 `CHROMA_API_KEY`。

安装 `chromadb` 包时，也会安装 Chroma CLI。它可以帮你设置这些环境变量。先通过 CLI [登录](https://docs.trychroma.com/docs/cli/login)，再执行 [`connect` 命令](https://docs.trychroma.com/docs/cli/db)：

```bash
chroma db connect [db_name] --env-file
```

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥并开启追踪：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 初始化 {#initialization}

### 基本初始化 {#basic-initialization}

以下示例展示如何为 Chroma 配置嵌入函数，再设置本地持久化以保存向量数据。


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

#### 在本地运行（仅用内存） {#running-locally-in-memory}

只需指定集合名称和嵌入提供方来实例化 `Chroma`，就可以在内存中运行 Chroma 服务：

```python
from langchain_chroma import Chroma

vector_store = Chroma(
    collection_name="example_collection",
    embedding_function=embeddings,
)
```

如果不需要持久保存数据，这很适合在用 LangChain 开发 AI 应用时做实验。

#### 在本地运行（持久保存数据） {#running-locally-with-data-persistence}

可传入 `persist_directory` 参数，让数据在程序的多次运行之间保留：

```python
from langchain_chroma import Chroma

vector_store = Chroma(
    collection_name="example_collection",
    embedding_function=embeddings,
    persist_directory="./chroma_langchain_db",
)
```

#### 连接到 Chroma 服务器 {#connecting-to-a-chroma-server}

如果已在本地运行 Chroma 服务器，或已自行[部署](https://docs.trychroma.com/guides/deploy/client-server-mode)，可以用 `host` 参数连接：

例如，用 `chroma run` 在本地启动 Chroma 服务器，再用 `host='localhost'` 连接：

```python
from langchain_chroma import Chroma

vector_store = Chroma(
    collection_name="example_collection",
    embedding_function=embeddings,
    host="localhost",
)
```

对于其他部署方式，可以使用 `port`、`ssl` 和 `headers` 参数自定义连接。

#### Chroma Cloud {#chroma-cloud}

Chroma Cloud 用户也可以使用 LangChain 开发。将 Chroma Cloud API 密钥、租户和数据库名称传给 `Chroma` 实例：

```python
from langchain_chroma import Chroma

vector_store = Chroma(
    collection_name="example_collection",
    embedding_function=embeddings,
    chroma_cloud_api_key=os.getenv("CHROMA_API_KEY"),
    tenant=os.getenv("CHROMA_TENANT"),
    database=os.getenv("CHROMA_DATABASE"),
)
```

### 从客户端初始化 {#initialization-from-client}

也可以从 `Chroma` 客户端初始化。如果需要更方便地访问底层数据库，这种方式尤其有用。

#### 在本地运行（仅用内存） {#running-locally-in-memory-2}

```python
import chromadb

client = chromadb.Client()
```

#### 在本地运行（持久保存数据） {#running-locally-with-data-persistence-2}

```python
import chromadb

client = chromadb.PersistentClient(path="./chroma_langchain_db")
```

#### 连接到 Chroma 服务器 {#connecting-to-a-chroma-server-2}

例如，如果已在本地用 `chroma run` 启动 Chroma 服务器：

```python
import chromadb

client = chromadb.HttpClient(host="localhost", port=8000, ssl=False)
```

#### Chroma Cloud {#chroma-cloud-2}

设置 `CHROMA_API_KEY`、`CHROMA_TENANT` 和 `CHROMA_DATABASE` 后，就可以直接实例化：

```python
import chromadb

client = chromadb.CloudClient()
```

#### 访问 Chroma 数据库 {#access-your-chroma-db}

```python
collection = client.get_or_create_collection("collection_name")
collection.add(ids=["1", "2", "3"], documents=["a", "b", "c"])
```

#### 创建 Chroma 向量存储 {#create-a-chroma-vectorstore}

```python
vector_store_from_client = Chroma(
    client=client,
    collection_name="collection_name",
    embedding_function=embeddings,
)
```

## 管理向量存储 {#manage-vector-store}

创建向量存储后，就可以通过添加和删除项目与之交互。

### 向向量存储添加项目 {#add-items-to-vector-store}

使用 `add_documents` 函数向向量存储添加项目。

```python
from uuid import uuid4

from langchain_core.documents import Document

document_1 = Document(
    page_content="I had chocolate chip pancakes and scrambled eggs for breakfast this morning.",
    metadata={"source": "tweet"},
    id=1,
)

document_2 = Document(
    page_content="The weather forecast for tomorrow is cloudy and overcast, with a high of 62 degrees.",
    metadata={"source": "news"},
    id=2,
)

document_3 = Document(
    page_content="Building an exciting new project with LangChain - come check it out!",
    metadata={"source": "tweet"},
    id=3,
)

document_4 = Document(
    page_content="Robbers broke into the city bank and stole $1 million in cash.",
    metadata={"source": "news"},
    id=4,
)

document_5 = Document(
    page_content="Wow! That was an amazing movie. I can't wait to see it again.",
    metadata={"source": "tweet"},
    id=5,
)

document_6 = Document(
    page_content="Is the new iPhone worth the price? Read this review to find out.",
    metadata={"source": "website"},
    id=6,
)

document_7 = Document(
    page_content="The top 10 soccer players in the world right now.",
    metadata={"source": "website"},
    id=7,
)

document_8 = Document(
    page_content="LangGraph is the best framework for building stateful, agentic applications!",
    metadata={"source": "tweet"},
    id=8,
)

document_9 = Document(
    page_content="The stock market is down 500 points today due to fears of a recession.",
    metadata={"source": "news"},
    id=9,
)

document_10 = Document(
    page_content="I have a bad feeling I am going to get deleted :(",
    metadata={"source": "tweet"},
    id=10,
)

documents = [
    document_1,
    document_2,
    document_3,
    document_4,
    document_5,
    document_6,
    document_7,
    document_8,
    document_9,
    document_10,
]
uuids = [str(uuid4()) for _ in range(len(documents))]

vector_store.add_documents(documents=documents, ids=uuids)
```

### 更新向量存储中的项目 {#update-items-in-vector-store}

将文档添加到向量存储后，可以用 `update_documents` 函数更新已有文档。

```python
updated_document_1 = Document(
    page_content="I had chocolate chip pancakes and fried eggs for breakfast this morning.",
    metadata={"source": "tweet"},
    id=1,
)

updated_document_2 = Document(
    page_content="The weather forecast for tomorrow is sunny and warm, with a high of 82 degrees.",
    metadata={"source": "news"},
    id=2,
)

vector_store.update_document(document_id=uuids[0], document=updated_document_1)
# You can also update multiple documents at once
vector_store.update_documents(
    ids=uuids[:2], documents=[updated_document_1, updated_document_2]
)
```

### 从向量存储删除项目 {#delete-items-from-vector-store}

也可以按以下方式从向量存储中删除项目：

```python
vector_store.delete(ids=uuids[-1])
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，通常需要在链或智能体运行期间查询它。

### 直接查询 {#query-directly}

#### 相似度搜索 {#similarity-search}

按以下方式执行简单的相似度搜索：

```python
results = vector_store.similarity_search(
    "LangChain provides abstractions to make working with LLMs easy",
    k=2,
    filter={"source": "tweet"},
)
for res in results:
    print(f"* {res.page_content} [{res.metadata}]")
```

#### 返回分数的相似度搜索 {#similarity-search-with-score}

要执行相似度搜索并取得相应的分数，请运行：

```python
results = vector_store.similarity_search_with_score(
    "Will it be hot tomorrow?", k=1, filter={"source": "news"}
)
for res, score in results:
    print(f"* [SIM={score:3f}] {res.page_content} [{res.metadata}]")
```

#### 按向量搜索 {#search-by-vector}

也可以按向量搜索：

```python
results = vector_store.similarity_search_by_vector(
    embedding=embeddings.embed_query("I love green eggs and ham!"), k=1
)
for doc in results:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

#### 其他搜索方式 {#other-search-methods}

本笔记本没有介绍所有搜索方法，例如最大边际相关性（MMR）搜索。要查看 `Chroma` 支持的所有搜索功能，请参阅 [API 参考](https://reference.langchain.com/python/langchain-chroma/vectorstores/Chroma)。

### 转成检索器后查询 {#query-by-turning-into-retriever}

也可以将向量存储转换成检索器，以方便在链中使用。有关可选的搜索类型和可传入的关键字参数，请参阅 [Chroma API 参考](https://reference.langchain.com/python/langchain-chroma/vectorstores/Chroma#langchain_chroma.vectorstores.Chroma.as_retriever)。

```python
retriever = vector_store.as_retriever(
    search_type="mmr", search_kwargs={"k": 1, "fetch_k": 5}
)
retriever.invoke("Stealing from the bank is a crime", filter={"source": "news"})
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

有关如何在检索增强生成（RAG）中使用此向量存储，请参阅：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

---

## API 参考 {#api-reference}

有关 `Chroma` 向量存储的所有功能和配置，请参阅 [API 参考](https://reference.langchain.com/python/langchain-chroma/vectorstores/Chroma)。
