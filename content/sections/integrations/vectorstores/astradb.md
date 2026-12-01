---
title: "Astra DB integration"
titleZh: "Astra DB 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/astradb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Astra DB 向量存储。"
integration:
  name: AstraDBVectorStore
  pypi: langchain-astradb
  featured: true
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: true
  async_api: true
  passes_standard_tests: true
  multi_tenancy: true
  ids_in_add_documents: true
---

# Astra DB 向量存储集成

本文介绍如何快速开始将 Astra DB 用作向量存储。

> [DataStax Astra DB](https://docs.datastax.com/en/astra-db-serverless/index.html) 是面向 AI 的无服务器数据库，
> 基于 `Apache Cassandra®` 构建，
> 可通过简单易用的 JSON API 访问。

## 配置 {#setup}

### 依赖 {#dependencies}

该集成需要合作伙伴软件包 `langchain-astradb`：

```python
!pip install \
    "langchain>=0.3.23,<0.4" \
    "langchain-core>=0.3.52,<0.4" \
    "langchain-astradb>=0.6,<0.7"
```

### 凭据 {#credentials}

要使用 Astra DB 向量存储，请先访问 [Astra DB 网站](https://astra.datastax.com)，注册账号并创建新数据库。初始化可能需要几分钟。

数据库初始化后，获取稍后需要使用的[连接凭据](https://docs.datastax.com/en/astra-db-serverless/get-started/quickstart.html#create-a-database-and-store-your-credentials)，包括：

- **`API Endpoint`（API 端点）**，例如 `"https://01234567-89ab-cdef-0123-456789abcdef-us-east1.apps.astra.datastax.com/"`
- **`Database Token`（数据库令牌）**，例如 `"AstraCS:aBcD123......"`

也可以提供 **`keyspace`（键空间）**，它在 LangChain 组件中称为命名空间。可以从数据库控制面板的 `Data Explorer` 选项卡管理。也可在下方的提示中留空，以使用默认键空间。

```python
import getpass

ASTRA_DB_API_ENDPOINT = input("ASTRA_DB_API_ENDPOINT = ").strip()
ASTRA_DB_APPLICATION_TOKEN = getpass.getpass("ASTRA_DB_APPLICATION_TOKEN = ").strip()

desired_keyspace = input("(optional) ASTRA_DB_KEYSPACE = ").strip()
if desired_keyspace:
    ASTRA_DB_KEYSPACE = desired_keyspace
else:
    ASTRA_DB_KEYSPACE = None
```

```text
ASTRA_DB_API_ENDPOINT =  https://01234567-89ab-cdef-0123-456789abcdef-us-east1.apps.astra.datastax.com
ASTRA_DB_APPLICATION_TOKEN =  ········
(optional) ASTRA_DB_KEYSPACE =
```

如需使用功能完善的模型调用自动追踪，可以取消注释下方代码，设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 初始化 {#initialization}

有多种方式可以创建 Astra DB 向量存储：

#### 方法一：显式提供嵌入 {#method-1-explicit-embeddings}

与大多数 LangChain 向量存储一样，可以单独实例化一个 `langchain_core.embeddings.Embeddings` 类，并将它传给 `AstraDBVectorStore` 构造函数。

#### 方法二：服务端计算嵌入（vectorize） {#method-2-server-side-embeddings-vectorize}

也可使用 Astra DB 的[服务端嵌入计算](https://docs.datastax.com/en/astra-db-serverless/databases/embedding-generation.html)功能（vectorize），创建向量存储的服务端基础设施时只需指定嵌入模型。此后的读写操作均由数据库负责计算嵌入。使用这种方式前，必须按照[文档](https://docs.datastax.com/en/astra-db-serverless/databases/embedding-generation.html)在数据库中启用所需的嵌入集成。

#### 方法三：自动检测现有集合 {#method-3-auto-detect-from-a-pre-existing-collection}

如果 Astra DB 中已有[集合](https://docs.datastax.com/en/astra-db-serverless/api-reference/collections.html)，其中可能已通过 Astra 界面或第三方应用等其他方式写入数据，而你只想在 LangChain 中直接查询，可以在向量存储构造函数中启用 `autodetect_collection` 模式，让该类自动识别配置。如果集合没有启用 vectorize，仍需提供一个 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 对象。

#### 关于混合搜索 {#a-note-on-hybrid-search}

Astra DB 向量存储在向量搜索时支持元数据搜索。0.6 版起，还通过数据库原语 [findAndRerank](https://docs.datastax.com/en/astra-db-serverless/api-reference/document-methods/find-and-rerank.html) 提供完整的_混合搜索_支持：分别用向量相似性和关键词（词法）搜索进行检索，再通过重排序模型合并结果。该策略全程在服务端处理，可提高结果准确性，从而改善 RAG 应用的质量。只要混合搜索可用，向量存储就会自动使用它，也可选择手动控制。

#### 更多信息 {#additional-information}

`AstraDBVectorStore` 支持多种配置。完整指南见 [API 参考](https://reference.langchain.com/python/langchain-astradb/vectorstores/AstraDBVectorStore)，其中涵盖异步初始化、非 Astra DB 数据库、自定义索引允许和拒绝列表、手动控制混合搜索等内容。

### 使用显式嵌入初始化（方法一） {#explicit-embedding-initialization-method-1}

使用显式嵌入类实例化向量存储：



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
from langchain_astradb import AstraDBVectorStore

vector_store_explicit_embeddings = AstraDBVectorStore(
    collection_name="astra_vector_langchain",
    embedding=embeddings,
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
    namespace=ASTRA_DB_KEYSPACE,
)
```

### 使用服务端嵌入初始化（vectorize，方法二） {#server-side-embedding-initialization-vectorize-method-2}

以下示例代码假定你已完成：

- 在 Astra DB 组织中启用 OpenAI 集成；
- 为集成添加名为 `"OPENAI_API_KEY"` 的 API 密钥，并将其使用范围限定到当前数据库。

更多信息，包括如何更换提供商或模型，请参阅[文档](https://docs.datastax.com/en/astra-db-serverless/databases/embedding-generation.html)。

```python
from astrapy.info import VectorServiceOptions

openai_vectorize_options = VectorServiceOptions(
    provider="openai",
    model_name="text-embedding-3-small",
    authentication={
        "providerKey": "OPENAI_API_KEY",
    },
)

vector_store_integrated_embeddings = AstraDBVectorStore(
    collection_name="astra_vectorize_langchain",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
    namespace=ASTRA_DB_KEYSPACE,
    collection_vector_service_options=openai_vectorize_options,
)
```

### 自动检测并初始化（方法三） {#auto-detect-initialization-method-3}

如果数据库中已有集合，且 `AstraDBVectorStore` 需要对该集合读写，可使用这种方式。LangChain 组件会检查集合并自动识别配置。

如果集合由 LangChain 以外的工具创建，尤其是已经通过这些工具写入数据，例如通过 Astra DB 网页界面导入数据，建议采用此方式。

自动检测模式不能和_集合_设置（例如相似度度量）同时使用。但若未使用服务端嵌入，仍需向构造函数传入 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 对象。

以下示例将自动检测前面使用方法二（vectorize）创建的同一个集合。因此无需提供 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 对象。

```python
vector_store_autodetected = AstraDBVectorStore(
    collection_name="astra_vectorize_langchain",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
    namespace=ASTRA_DB_KEYSPACE,
    autodetect_collection=True,
)
```

## 管理向量存储 {#manage-vector-store}

创建向量存储后，就可以添加和删除条目。

不论用哪种方法初始化，都可执行这些向量存储操作。如果想测试自己已创建的向量存储，请按需**修改下面的单元格**来选用它。

```python
# If desired, uncomment a different line here:

# vector_store = vector_store_explicit_embeddings
vector_store = vector_store_integrated_embeddings
# vector_store = vector_store_autodetected
```

### 向向量存储添加条目 {#add-items-to-vector-store}

使用 `add_documents` 方法向向量存储添加文档。

_可在调用 `add_documents` 时额外传入匹配的 `ids=[...]` 参数来指定 ID，也可以省略 ID 让存储自动生成。_

```python
from langchain_core.documents import Document

documents_to_insert = [
    Document(
        page_content="ZYX, just another tool in the world, is actually my agent-based superhero",
        metadata={"source": "tweet"},
        id="entry_00",
    ),
    Document(
        page_content="I had chocolate chip pancakes and scrambled eggs "
        "for breakfast this morning.",
        metadata={"source": "tweet"},
        id="entry_01",
    ),
    Document(
        page_content="The weather forecast for tomorrow is cloudy and "
        "overcast, with a high of 62 degrees.",
        metadata={"source": "news"},
        id="entry_02",
    ),
    Document(
        page_content="Building an exciting new project with LangChain "
        "- come check it out!",
        metadata={"source": "tweet"},
        id="entry_03",
    ),
    Document(
        page_content="Robbers broke into the city bank and stole $1 million in cash.",
        metadata={"source": "news"},
        id="entry_04",
    ),
    Document(
        page_content="Thanks to her sophisticated language skills, the agent "
        "managed to extract strategic information all right.",
        metadata={"source": "tweet"},
        id="entry_05",
    ),
    Document(
        page_content="Is the new iPhone worth the price? Read this review to find out.",
        metadata={"source": "website"},
        id="entry_06",
    ),
    Document(
        page_content="The top 10 soccer players in the world right now.",
        metadata={"source": "website"},
        id="entry_07",
    ),
    Document(
        page_content="LangGraph is the best framework for building stateful, "
        "agentic applications!",
        metadata={"source": "tweet"},
        id="entry_08",
    ),
    Document(
        page_content="The stock market is down 500 points today due to "
        "fears of a recession.",
        metadata={"source": "news"},
        id="entry_09",
    ),
    Document(
        page_content="I have a bad feeling I am going to get deleted :(",
        metadata={"source": "tweet"},
        id="entry_10",
    ),
]


vector_store.add_documents(documents=documents_to_insert)
```

```python
['entry_00',
 'entry_01',
 'entry_02',
 'entry_03',
 'entry_04',
 'entry_05',
 'entry_06',
 'entry_07',
 'entry_08',
 'entry_09',
 'entry_10']
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

使用 `delete` 函数按 ID 删除条目。

```python
vector_store.delete(ids=["entry_10", "entry_02"])
```

```text
True
```

## 查询向量存储 {#query-the-vector-store}

向量存储建好并填充数据后，即可查询，例如将查询作为链或智能体的一部分。

### 直接查询 {#query-directly}

#### 相似性搜索 {#similarity-search}

搜索与给定文本相似的文档，也可按需加上元数据过滤条件：

```python
results = vector_store.similarity_search(
    "LangChain provides abstractions to make working with LLMs easy",
    k=3,
    filter={"source": "tweet"},
)
for res in results:
    print(f'* "{res.page_content}", metadata={res.metadata}')
```

```text
* "Building an exciting new project with LangChain - come check it out!", metadata={'source': 'tweet'}
* "LangGraph is the best framework for building stateful, agentic applications!", metadata={'source': 'tweet'}
* "Thanks to her sophisticated language skills, the agent managed to extract strategic information all right.", metadata={'source': 'tweet'}
```

#### 带分数的相似性搜索 {#similarity-search-with-score}

还可以同时返回相似度分数：

```python
results = vector_store.similarity_search_with_score(
    "LangChain provides abstractions to make working with LLMs easy",
    k=3,
    filter={"source": "tweet"},
)
for res, score in results:
    print(f'* [SIM={score:.2f}] "{res.page_content}", metadata={res.metadata}')
```

```text
* [SIM=0.71] "Building an exciting new project with LangChain - come check it out!", metadata={'source': 'tweet'}
* [SIM=0.70] "LangGraph is the best framework for building stateful, agentic applications!", metadata={'source': 'tweet'}
* [SIM=0.61] "Thanks to her sophisticated language skills, the agent managed to extract strategic information all right.", metadata={'source': 'tweet'}
```

#### 指定不同的关键词查询（需支持混合搜索） {#specify-a-different-keyword-query-requires-hybrid-search}

> 注意：仅当集合支持 [find-and-rerank](https://docs.datastax.com/en/astra-db-serverless/api-reference/document-methods/find-and-rerank.html) 命令，且向量存储已经识别出这一点时，下面的单元格才能运行。

当向量存储使用已启用混合搜索的集合并识别到该功能时，默认会在执行搜索时使用混合搜索。

此时，find-and-rerank 流程中的向量相似性检索与词法检索会共用同一个查询文本，_除非你为后者明确提供不同的查询_：

```python
results = vector_store_autodetected.similarity_search(
    "LangChain provides abstractions to make working with LLMs easy",
    k=3,
    filter={"source": "tweet"},
    lexical_query="agent",
)
for res in results:
    print(f'* "{res.page_content}", metadata={res.metadata}')
```

```text
* "Building an exciting new project with LangChain - come check it out!", metadata={'source': 'tweet'}
* "LangGraph is the best framework for building stateful, agentic applications!", metadata={'source': 'tweet'}
* "ZYX, just another tool in the world, is actually my agent-based superhero", metadata={'source': 'tweet'}
```

_上面的示例固定使用已自动检测的向量存储，该向量存储已检查集合并确认混合搜索是否可用。也可以显式向构造函数传入混合搜索参数（更多说明和示例请参阅 API 参考）。_

#### 其他搜索方法 {#other-search-methods}

本笔记本未涵盖多种其他方法，例如 MMR 搜索或按向量搜索。

`AstraDBVectorStore` 支持的所有搜索模式见 [API 参考](https://reference.langchain.com/python/langchain-astradb/vectorstores/AstraDBVectorStore)。

### 转换为检索器后查询 {#query-by-turning-into-retriever}

也可以将向量存储转换为检索器，以便在链中使用。

将向量存储转换为检索器，再使用简单的查询和元数据过滤条件调用：

```python
retriever = vector_store.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={"k": 1, "score_threshold": 0.5},
)
retriever.invoke("Stealing from the bank is a crime", filter={"source": "news"})
```

```text
[Document(id='entry_04', metadata={'source': 'news'}, page_content='Robbers broke into the city bank and stole $1 million in cash.')]
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

更多示例可参阅[使用 Astra DB 的完整 RAG 模板](https://github.com/langchain-ai/langchain/tree/v0.2/templates/rag-astradb)。

## 清理向量存储 {#cleanup-vector-store}

如需彻底删除 Astra DB 实例中的集合，请运行以下代码。

_（保存在集合中的数据将会丢失。）_

```python
vector_store.delete_collection()
```

---

## API 参考 {#api-reference}

有关 `AstraDBVectorStore` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-astradb/vectorstores/AstraDBVectorStore)。
