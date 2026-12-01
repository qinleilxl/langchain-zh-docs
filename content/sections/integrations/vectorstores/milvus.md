---
title: "Milvus integration"
titleZh: "Milvus 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/milvus"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Milvus 向量存储。"
integration:
  name: Milvus
  pypi: langchain-milvus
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

# Milvus 向量存储集成

> [Milvus](https://milvus.io/docs/overview.md) 是用于存储、索引和管理大量嵌入向量的数据库。这些向量可以由深度神经网络和其他机器学习（ML）模型生成。

本笔记本介绍如何使用 Milvus 向量数据库的相关功能。

## 配置 {#setup}

要使用此集成，请执行 `pip install -qU langchain-milvus` 安装 `langchain-milvus`。

```python
pip install -qU langchain-milvus
```

### 凭据 {#credentials}

使用 `Milvus` 向量存储不需要凭据。

## 初始化 {#initialization}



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

### 使用 Milvus Lite {#milvus-lite}

最简便的原型设计方式是使用 Milvus Lite，所有数据都保存在本地向量数据库文件中。它仅支持 Flat 索引。

```python
from langchain_milvus import Milvus

URI = "./milvus_example.db"

vector_store = Milvus(
    embedding_function=embeddings,
    connection_args={"uri": URI},
    index_params={"index_type": "FLAT", "metric_type": "L2"},
)
```

### 使用 Milvus Server {#milvus-server}

如果数据量较大，例如超过一百万个向量，建议在 [Docker](https://milvus.io/docs/install_standalone-docker.md#Start-Milvus) 或 [Kubernetes](https://milvus.io/docs/install_cluster-milvusoperator.md) 上部署性能更强的 Milvus 服务器。

Milvus 服务器支持多种[索引类型](https://milvus.io/docs/index.md?tab=floating)。可以根据具体需求使用不同索引，以提升检索能力和速度。

以 Milvus Standalone 为例，可以运行以下命令启动 Docker 容器：

```python
!curl -sfL https://raw.githubusercontent.com/milvus-io/milvus/master/scripts/standalone_embed.sh -o standalone_embed.sh

!bash standalone_embed.sh start
```

```text
Password:
```

下面创建一个 Milvus 数据库：

```python
from pymilvus import Collection, MilvusException, connections, db, utility

conn = connections.connect(host="127.0.0.1", port=19530)

# Check if the database exists
db_name = "milvus_demo"
try:
    existing_databases = db.list_database()
    if db_name in existing_databases:
        print(f"Database '{db_name}' already exists.")

        # Use the database context
        db.using_database(db_name)

        # Drop all collections in the database
        collections = utility.list_collections()
        for collection_name in collections:
            collection = Collection(name=collection_name)
            collection.drop()
            print(f"Collection '{collection_name}' has been dropped.")

        db.drop_database(db_name)
        print(f"Database '{db_name}' has been deleted.")
    else:
        print(f"Database '{db_name}' does not exist.")
        database = db.create_database(db_name)
        print(f"Database '{db_name}' created successfully.")
except MilvusException as e:
    print(f"An error occurred: {e}")
```

```text
Database 'milvus_demo' does not exist.
Database 'milvus_demo' created successfully.
```

注意下面的 URI 已改变。实例初始化后，可打开 [127.0.0.1:9091/webui](http://127.0.0.1:9091/webui) 查看本地网页界面。

以下示例展示如何使用 Milvus 数据库服务创建向量存储实例：

```python
from langchain_milvus import BM25BuiltInFunction, Milvus

URI = "http://localhost:19530"

vectorstore = Milvus(
    embedding_function=embeddings,
    connection_args={"uri": URI, "token": "root:Milvus", "db_name": "milvus_demo"},
    index_params={"index_type": "FLAT", "metric_type": "L2"},
    consistency_level="Strong",
    drop_old=False,  # set to True if seeking to drop the collection with that name if it exists
)
```

> 若使用完全托管的 Milvus 云服务 Zilliz Cloud，请调整 URI 和令牌，分别对应 Zilliz Cloud 的[公共端点](https://docs.zilliz.com/docs/byoc/quick-start#free-cluster-details)和 [API 密钥](https://docs.zilliz.com/docs/byoc/quick-start#free-cluster-details)。

### 使用 Milvus 集合分隔数据 {#compartmentalize-the-data-with-milvus-collections}

可以在同一个 Milvus 实例的不同集合中保存互不相关的文档。

创建新集合的方法如下：

```python
from langchain_core.documents import Document

vector_store_saved = Milvus.from_documents(
    [Document(page_content="foo!")],
    embeddings,
    collection_name="langchain_example",
    connection_args={"uri": URI},
)
```

读取已保存集合的方法如下：

```python
vector_store_loaded = Milvus(
    embeddings,
    connection_args={"uri": URI},
    collection_name="langchain_example",
)
```

## 管理向量存储 {#manage-vector-store}

创建向量存储后，就可以添加和删除其中的条目。

### 向向量存储添加条目 {#add-items-to-vector-store}

使用 `add_documents` 函数可向向量存储添加条目。

```python
from uuid import uuid4

from langchain_core.documents import Document

document_1 = Document(
    page_content="I had chocolate chip pancakes and scrambled eggs for breakfast this morning.",
    metadata={"source": "tweet"},
)

document_2 = Document(
    page_content="The weather forecast for tomorrow is cloudy and overcast, with a high of 62 degrees.",
    metadata={"source": "news"},
)

document_3 = Document(
    page_content="Building an exciting new project with LangChain - come check it out!",
    metadata={"source": "tweet"},
)

document_4 = Document(
    page_content="Robbers broke into the city bank and stole $1 million in cash.",
    metadata={"source": "news"},
)

document_5 = Document(
    page_content="Wow! That was an amazing movie. I can't wait to see it again.",
    metadata={"source": "tweet"},
)

document_6 = Document(
    page_content="Is the new iPhone worth the price? Read this review to find out.",
    metadata={"source": "website"},
)

document_7 = Document(
    page_content="The top 10 soccer players in the world right now.",
    metadata={"source": "website"},
)

document_8 = Document(
    page_content="LangGraph is the best framework for building stateful, agentic applications!",
    metadata={"source": "tweet"},
)

document_9 = Document(
    page_content="The stock market is down 500 points today due to fears of a recession.",
    metadata={"source": "news"},
)

document_10 = Document(
    page_content="I have a bad feeling I am going to get deleted :(",
    metadata={"source": "tweet"},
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

### 从向量存储删除条目 {#delete-items-from-vector-store}

```python
vector_store.delete(ids=[uuids[-1]])
```

```text
(insert count: 0, delete count: 1, upsert count: 0, timestamp: 0, success count: 0, err count: 0, cost: 0)
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，通常会在链或智能体运行时查询它。

### 直接查询 {#query-directly}

#### 相似性搜索 {#similarity-search}

可以按以下方式执行带元数据过滤的相似性搜索：

```python
results = vector_store.similarity_search(
    "LangChain provides abstractions to make working with LLMs easy",
    k=2,
    expr='source == "tweet"',
)
for res in results:
    print(f"* {res.page_content} [{res.metadata}]")
```

```text
* Building an exciting new project with LangChain - come check it out! [{'pk': '9905001c-a4a3-455e-ab94-72d0ed11b476', 'source': 'tweet'}]
* LangGraph is the best framework for building stateful, agentic applications! [{'pk': '1206d237-ee3a-484f-baf2-b5ac38eeb314', 'source': 'tweet'}]
```

#### 带分数的相似性搜索 {#similarity-search-with-score}

也可以搜索并同时返回分数：

```python
results = vector_store.similarity_search_with_score(
    "Will it be hot tomorrow?", k=1, expr='source == "news"'
)
for res, score in results:
    print(f"* [SIM={score:3f}] {res.page_content} [{res.metadata}]")
```

```text
* [SIM=21192.628906] bar [{'pk': '2', 'source': 'https://example.com'}]
```

使用 `Milvus` 向量存储时，所有可用的搜索选项请参阅 [API 参考](https://reference.langchain.com/python/langchain-milvus/vectorstores/milvus/Milvus)。

### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = vector_store.as_retriever(search_type="mmr", search_kwargs={"k": 1})
retriever.invoke("Stealing from the bank is a crime", filter={"source": "news"})
```

```text
[Document(metadata={'pk': 'eacc7256-d7fa-4036-b1f7-83d7a4bee0c5', 'source': 'news'}, page_content='Robbers broke into the city bank and stole $1 million in cash.')]
```

## 混合搜索 {#hybrid-search}

最常见的混合搜索将稠密向量和稀疏向量结合，分别通过语义向量相似性和精确关键词匹配检索候选项。两路结果合并并重新排序，然后交给 LLM 生成最终答案。该方法兼顾匹配精度和语义理解，适用于多种查询场景。

### 全文搜索 {#full-text-search}

从 [Milvus 2.5](https://milvus.io/blog/introduce-milvus-2-5-full-text-search-powerful-metadata-filtering-and-more.md) 起，Milvus 原生支持基于 Sparse-BM25 的全文搜索，将 BM25 算法表示为稀疏向量。Milvus 接收原始文本，并自动将其转换为稀疏向量、存入指定字段，无需手动生成稀疏嵌入。

对于全文搜索，Milvus VectorStore 接受 `builtin_function` 参数，可传入 `BM25BuiltInFunction` 实例。这与通常向 `VectorStore` 传入稠密嵌入的语义搜索有所不同。

下面演示如何在 Milvus 中进行混合搜索：用 OpenAI 稠密嵌入进行语义搜索，并用 BM25 进行全文搜索。

```python
from langchain_milvus import BM25BuiltInFunction, Milvus
from langchain_openai import OpenAIEmbeddings

vectorstore = Milvus.from_documents(
    documents=documents,
    embedding=OpenAIEmbeddings(),
    builtin_function=BM25BuiltInFunction(),
    # `dense` is for OpenAI embeddings, `sparse` is the output field of BM25 function
    vector_field=["dense", "sparse"],
    connection_args={
        "uri": URI,
    },
    consistency_level="Strong",
    drop_old=True,
)
```

> - 使用 `BM25BuiltInFunction` 时请注意：Milvus Standalone 和 Milvus Distributed 已支持全文搜索，Milvus Lite 尚未支持，但已列入后续计划。完全托管的 Milvus 服务 Zilliz Cloud 也将提供此功能。详情请联系 [support@zilliz.com](mailto:support@zilliz.com)。

上面的代码定义 `BM25BuiltInFunction` 实例，并将其传给 `Milvus` 对象。`BM25BuiltInFunction` 是 Milvus 中 [`Function`](https://milvus.io/docs/manage-collections.md#Function) 的轻量封装类。可以配合 `OpenAIEmbeddings` 初始化支持稠密和稀疏向量混合搜索的 Milvus 向量存储实例。

`BM25BuiltInFunction` 不需要客户端传入语料库或执行训练；Milvus 服务器会自动处理，所以不用管理词表或语料库。还可以自定义[分析器](https://milvus.io/docs/analyzer-overview.md#Analyzer-Overview)，在 BM25 中采用自定义文本处理方式。

### 对候选结果重排序 {#rerank-the-candidates}

第一阶段检索后，需要重新排列候选项以获得更好的结果。详情请参阅[重排序](https://milvus.io/docs/reranking.md#Reranking)。

下面是加权重排序的示例：

```python
query = "What are the novels Lila has written and what are their contents?"

vectorstore.similarity_search(
    query, k=1, ranker_type="weighted", ranker_params={"weights": [0.6, 0.4]}
)
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

### 按用户隔离检索 {#per-user-retrieval}

构建检索应用时，通常需要考虑多个用户。应用保存的可能是多个不同用户的数据，这些用户不应看到彼此的数据。

Milvus 建议使用 [partition_key](https://milvus.io/docs/multi_tenancy.md#Partition-key-based-multi-tenancy) 实现多租户。示例如下：
> Milvus Lite 不支持分区键功能。要使用此功能，需要启动前面介绍的 Milvus 服务器。

```python
from langchain_core.documents import Document

docs = [
    Document(page_content="i worked at kensho", metadata={"namespace": "harrison"}),
    Document(page_content="i worked at facebook", metadata={"namespace": "ankush"}),
]
vectorstore = Milvus.from_documents(
    docs,
    embeddings,
    connection_args={"uri": URI},
    drop_old=True,
    partition_key_field="namespace",  # Use the "namespace" field as the partition key
)
```

用分区键进行搜索时，请在搜索请求的布尔表达式中写入下面任一种条件：

`search_kwargs={"expr": '<partition_key> == "xxxx"'}`

`search_kwargs={"expr": '<partition_key> == in ["xxx", "xxx"]'}`

请将 `<partition_key>` 替换为指定作为分区键的字段名称。

Milvus 根据指定的分区键选择分区、按分区键过滤实体，然后在过滤后的实体中搜索。

```python
# This will only get documents for Ankush
vectorstore.as_retriever(search_kwargs={"expr": 'namespace == "ankush"'}).invoke(
    "where did i work?"
)
```

```python
[Document(page_content='i worked at facebook', metadata={'namespace': 'ankush'})]
```

```python
# This will only get documents for Harrison
vectorstore.as_retriever(search_kwargs={"expr": 'namespace == "harrison"'}).invoke(
    "where did i work?"
)
```

```python
[Document(page_content='i worked at kensho', metadata={'namespace': 'harrison'})]
```

---

## API 参考 {#api-reference}

有关 `Milvus` 向量存储所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-milvus/vectorstores/milvus/Milvus)。
