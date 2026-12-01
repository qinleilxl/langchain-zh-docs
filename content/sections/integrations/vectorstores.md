---
title: "Vector store integrations"
titleZh: "向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/index"
status: "translated"
descriptionZh: "使用 LangChain Python 集成向量存储。"
---

# 向量存储集成

## 概览 {#overview}

向量存储[嵌入](/oss/integrations/embeddings)数据并执行相似性搜索。

```mermaid
flowchart LR

    subgraph "📥 Indexing phase (store)"
        A[📄 Documents] --> B[🔢 Embedding model]
        B --> C[🔘 Embedding vectors]
        C --> D[(Vector store)]
    end

    subgraph "📤 Query phase (retrieval)"
        E[❓ Query text] --> F[🔢 Embedding model]
        F --> G[🔘 Query vector]
        G --> H[🔍 Similarity search]
        H --> D
        D --> I[📄 Top-k results]
    end

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    class A,B,C,D,E,F,G,H,I process
```


> **集成组件**
>
> 箭头表示常见的检索流程。加粗的组件是本页的主题。
>
> **典型检索流程**：[文档加载器](/oss/python/integrations/document_loaders) → [文本切分器](/oss/python/integrations/splitters) → [嵌入模型](/oss/python/integrations/embeddings) → **向量存储（当前页）** → [检索器](/oss/python/integrations/retrievers) → [对话模型](/oss/python/integrations/chat)
>
> **智能体能力**：[工具](/oss/python/integrations/tools) · [中间件](/oss/python/integrations/middleware)
>
> **执行与状态**：[沙箱](/oss/python/integrations/sandboxes) · [后端](/oss/python/integrations/backends) · [检查点存储器](/oss/python/integrations/checkpointers) · [长期记忆存储](/oss/python/integrations/long-term-memory)


### 接口 {#interface}

LangChain 为向量存储提供了一个统一的接口，允许您：

- `add_documents` - 将文档添加到商店。
- `delete` - 通过 ID 删除存储的文档。
- `similarity_search` - 查询语义上相似的文档。

这种抽象允许您在不同实现之间切换，而无需改变应用程序逻辑。

### 初始化 {#initialization}

要初始化向量存储，请为其提供一个嵌入模型：

```python
from langchain_core.vectorstores import InMemoryVectorStore
vector_store = InMemoryVectorStore(embedding=SomeEmbeddingModel())
```

### 添加文档 {#adding-documents}

添加`Document`(https://reference.langchain.com/python/langchain-core/documents/base/Document)对象(保留`page_content`和可选元数据):

```python
vector_store.add_documents(documents=[doc1, doc2], ids=["id1", "id2"])
```

### 删除文档 {#deleting-documents}

通过指定 ID 删除：

```python
vector_store.delete(ids=["id1"])
```

### 相似度搜索 {#similarity-search}

使用 `similarity_search` 发出语义查询，该查询返回最接近的嵌入式文档：

```python
similar_docs = vector_store.similarity_search("your query here")
```

许多向量存储支持参数，如：

* `k` — 返回的结果数
* `filter` — 基于元数据的条件过滤

### 相似度指标与索引 {#similarity-metrics-indexing}

嵌入相似性可以用以下方法计算：

* ** 美甲相似度**
* ** 欧几里德距离**
* ** 单片机**

高效的搜索通常采用索引方法，如HNSW(层次导航小世界),尽管具体细节取决于向量存储。

### 按元数据筛选 {#metadata-filtering}

按元数据(例如源、日期)过滤可以改进搜索结果：

```python
vector_store.similarity_search(
  "query",
  k=3,
  filter={"source": "tweets"}
)
```


> [!NOTE]
>
> metadata-based 过滤的支持因实现而异。
> 检查您选择的向量存储的文档以了解详细信息。



## 常用集成 {#top-integrations}

**选择嵌入模型:**

<details>
<summary>OpenAI</summary>


```bash pip
pip install -qU langchain-openai
```

```bash uv
uv add langchain-openai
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

```bash
pip install -qU langchain-azure-ai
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

```bash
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

```bash
pip install -qU langchain-google-vertexai
```
```python
from langchain_google_vertexai import VertexAIEmbeddings

embeddings = VertexAIEmbeddings(model="text-embedding-005")
```


</details>


<details>
<summary>AWS</summary>

```bash
pip install -qU langchain-aws
```
```python
from langchain_aws import BedrockEmbeddings

embeddings = BedrockEmbeddings(model_id="amazon.titan-embed-text-v2:0")
```


</details>


<details>
<summary>HuggingFace</summary>

```bash
pip install -qU langchain-huggingface
```
```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-mpnet-base-v2")
```


</details>


<details>
<summary>Ollama</summary>

```bash
pip install -qU langchain-ollama
```
```python
from langchain_ollama import OllamaEmbeddings

embeddings = OllamaEmbeddings(model="nomic-embed-text")
```


</details>


<details>
<summary>Cohere</summary>

```bash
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
<summary>Mistral AI</summary>

```bash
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

```bash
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

```bash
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

```bash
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

有关详细信息，请参阅[Voyage AI文档](https://www.mongodb.com/docs/voyageai/models/text-embeddings/)。


</details>


<details>
<summary>IBM watsonx</summary>

```bash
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
<summary>Fake</summary>

```bash
pip install -qU langchain-core
```
```python
from langchain_core.embeddings import DeterministicFakeEmbedding

embeddings = DeterministicFakeEmbedding(size=4096)
```


</details>


<details>
<summary>xAI</summary>

```bash
pip install -qU langchain-xai
```
```python
import getpass
import os

if not os.environ.get("XAI_API_KEY"):
  os.environ["XAI_API_KEY"] = getpass.getpass("Enter API key for xAI: ")

from langchain.chat_models import init_chat_model

model = init_chat_model("grok-2", model_provider="xai")
```


</details>


<details>
<summary>Perplexity</summary>

```bash
pip install -qU langchain-perplexity
```
```python
import getpass
import os

if not os.environ.get("PPLX_API_KEY"):
  os.environ["PPLX_API_KEY"] = getpass.getpass("Enter API key for Perplexity: ")

from langchain.chat_models import init_chat_model

model = init_chat_model("llama-3.1-sonar-small-128k-online", model_provider="perplexity")
```


</details>


<details>
<summary>DeepSeek</summary>

```bash
pip install -qU langchain-deepseek
```
```python
import getpass
import os

if not os.environ.get("DEEPSEEK_API_KEY"):
  os.environ["DEEPSEEK_API_KEY"] = getpass.getpass("Enter API key for DeepSeek: ")

from langchain.chat_models import init_chat_model

model = init_chat_model("deepseek-chat", model_provider="deepseek")
```


</details>



**选择向量存储:**

<details>
<summary>内存</summary>


```bash pip
pip install -qU langchain-core
```

```bash uv
uv add langchain-core
```


```python
from langchain_core.vectorstores import InMemoryVectorStore

vector_store = InMemoryVectorStore(embeddings)
```


</details>


<details>
<summary>Amazon OpenSearch</summary>


```bash pip
pip install -qU boto3
```

```python
from opensearchpy import RequestsHttpConnection

service = "es"  # must set the service as 'es'
region = "us-east-2"
credentials = boto3.Session(
    aws_access_key_id="xxxxxx", aws_secret_access_key="xxxxx"
).get_credentials()
awsauth = AWS4Auth("xxxxx", "xxxxxx", region, service, session_token=credentials.token)

vector_store = OpenSearchVectorSearch.from_documents(
    docs,
    embeddings,
    opensearch_url="host url",
    http_auth=awsauth,
    timeout=300,
    use_ssl=True,
    verify_certs=True,
    connection_class=RequestsHttpConnection,
    index_name="test-index",
)
```


</details>


<details>
<summary>Amazon S3 Vectors</summary>


```bash pip
pip install -qU langchain-aws
```
```bash uv
uv add langchain-aws
```



```python
from langchain_aws.vectorstores import AmazonS3Vectors

vector_store = AmazonS3Vectors(
    vector_bucket_name="my-vector-bucket",
    index_name="my-index",
    embedding=embeddings,
)
```

S3 vector bucket 必须已经存在。有关详细信息，请参阅 [AmazonS3 Vectors 指南](/oss/integrations/vectorstores/s3_vectors)。


</details>


<details>
<summary>Astra DB</summary>


```bash pip
pip install -qU langchain-astradb
```

```bash uv
uv add langchain-astradb
```


```python
from langchain_astradb import AstraDBVectorStore

vector_store = AstraDBVectorStore(
    embedding=embeddings,
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    collection_name="astra_vector_langchain",
    token=ASTRA_DB_APPLICATION_TOKEN,
    namespace=ASTRA_DB_NAMESPACE,
)
```


</details>


<details>
<summary>Azure Cosmos DB NoSQL</summary>


```bash pip
pip install -qU langchain-azure-cosmosdb azure-cosmos
```

```bash uv
uv add langchain-azure-cosmosdb azure-cosmos
```



```python
from langchain_azure_cosmosdb import AzureCosmosDBNoSqlVectorSearch

vector_search = AzureCosmosDBNoSqlVectorSearch.from_documents(
    documents=docs,
    embedding=openai_embeddings,
    cosmos_client=cosmos_client,
    database_name=database_name,
    container_name=container_name,
    vector_embedding_policy=vector_embedding_policy,
    full_text_policy=full_text_policy,
    indexing_policy=indexing_policy,
    cosmos_container_properties=cosmos_container_properties,
    cosmos_database_properties={},
    full_text_search_enabled=True,
)
```


</details>


<details>
<summary>Azure Cosmos DB Mongo vCore</summary>


```bash pip
pip install -qU langchain-azure-cosmosdb pymongo
```

```bash uv
uv add langchain-azure-cosmosdb pymongo
```



```python
from langchain_azure_cosmosdb import AzureCosmosDBMongoVCoreVectorSearch

vectorstore = AzureCosmosDBMongoVCoreVectorSearch.from_documents(
    docs,
    openai_embeddings,
    collection=collection,
    index_name=INDEX_NAME,
)
```


</details>


<details>
<summary>Chroma</summary>


```bash pip
pip install -qU langchain-chroma
```

```bash uv
uv add langchain-chroma
```


```python
from langchain_chroma import Chroma

vector_store = Chroma(
    collection_name="example_collection",
    embedding_function=embeddings,
    persist_directory="./chroma_langchain_db",  # Where to save data locally, remove if not necessary
)
```


</details>


<details>
<summary>CockroachDB</summary>


```bash pip
pip install -qU langchain-cockroachdb
```

```bash uv
uv add langchain-cockroachdb
```


```python
from langchain_cockroachdb import AsyncCockroachDBVectorStore, CockroachDBEngine

CONNECTION_STRING = "cockroachdb://user:pass@host:26257/db?sslmode=verify-full"

engine = CockroachDBEngine.from_connection_string(CONNECTION_STRING)
await engine.ainit_vectorstore_table(
    table_name="vectors",
    vector_dimension=1536,
)

vector_store = AsyncCockroachDBVectorStore(
    engine=engine,
    embeddings=embeddings,
    collection_name="vectors",
)
```


</details>


<details>
<summary>Elasticsearch</summary>


安装该包，再使用 [start-local](https://github.com/elastic/start-local) 脚本在本地启动 Elasticsearch：

```bash
pip install -qU langchain-elasticsearch
curl -fsSL https://elastic.co/start-local | sh
```

这将创建一个 `elastic-start-local` 文件夹。要启动 Elasticsearch:

```bash
cd elastic-start-local
./start.sh
```

Elasticsearch 将在 `http://localhost:9200` 可用。 `elastic` 用户和 API 密钥的密码存储在 `.env` 文件夹中的 `elastic-start-local` 文件中。

```python
from langchain_elasticsearch import ElasticsearchStore

vector_store = ElasticsearchStore(
    index_name="langchain-demo",
    embedding=embeddings,
    es_url="http://localhost:9200",
)
```


</details>


<details>
<summary>Google AlloyDB</summary>


```bash pip
pip install -qU langchain-google-alloydb-pg
```

```bash uv
uv add langchain-google-alloydb-pg
```


```python
from langchain_google_alloydb_pg import AlloyDBEngine, AlloyDBVectorStore

engine = AlloyDBEngine.from_instance(
    project_id="my-project",
    region="us-central1",
    cluster="my-cluster",
    instance="my-instance",
    database="my-database",
)

vector_store = AlloyDBVectorStore.create_sync(
    engine=engine,
    table_name="my_vectors",
    embedding_service=embeddings
)
```


</details>


<details>
<summary>Milvus</summary>


```bash pip
pip install -qU langchain-milvus
```

```bash uv
uv add langchain-milvus
```


```python
from langchain_milvus import Milvus

URI = "./milvus_example.db"

vector_store = Milvus(
    embedding_function=embeddings,
    connection_args={"uri": URI},
    index_params={"index_type": "FLAT", "metric_type": "L2"},
)
```


</details>


<details>
<summary>MongoDB</summary>

```bash
pip install -qU langchain-mongodb
```
```python
from langchain_mongodb import MongoDBAtlasVectorSearch

vector_store = MongoDBAtlasVectorSearch(
    embedding=embeddings,
    collection=MONGODB_COLLECTION,
    index_name=ATLAS_VECTOR_SEARCH_INDEX_NAME,
    relevance_score_fn="cosine",
)
```

有关详细信息，请参阅[MongoDBLangChain集成文档](https://www.mongodb.com/docs/atlas/ai-integrations/langchain/#vector-store)。


</details>


<details>
<summary>PGVector</summary>


```bash pip
pip install -qU langchain-postgres
```

```bash uv
uv add langchain-postgres
```


```python
from langchain_postgres import PGVector

vector_store = PGVector(
    embeddings=embeddings,
    collection_name="my_docs",
    connection="postgresql+psycopg://..."
)
```


</details>


<details>
<summary>PGVectorStore</summary>


```bash pip
pip install -qU langchain-postgres
```

```bash uv
uv add langchain-postgres
```


```python
from langchain_postgres import PGEngine, PGVectorStore

pg_engine = PGEngine.from_connection_string(
    url="postgresql+psycopg://..."
)

vector_store = PGVectorStore.create_sync(
    engine=pg_engine,
    table_name='test_table',
    embedding_service=embedding
)
```


</details>


<details>
<summary>Pinecone</summary>


```bash pip
pip install -qU langchain-pinecone
```

```bash uv
uv add langchain-pinecone
```


```python
from langchain_pinecone import PineconeVectorStore
from pinecone import Pinecone

pc = Pinecone(api_key=...)
index = pc.Index(index_name)

vector_store = PineconeVectorStore(embedding=embeddings, index=index)
```


</details>


<details>
<summary>Qdrant</summary>


```bash pip
pip install -qU langchain-qdrant
```

```bash uv
uv add langchain-qdrant
```


```python
from qdrant_client.models import Distance, VectorParams
from langchain_qdrant import QdrantVectorStore
from qdrant_client import QdrantClient

client = QdrantClient(":memory:")

vector_size = len(embeddings.embed_query("sample text"))

if not client.collection_exists("test"):
    client.create_collection(
        collection_name="test",
        vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE)
    )
vector_store = QdrantVectorStore(
    client=client,
    collection_name="test",
    embedding=embeddings,
)
```


</details>


<details>
<summary>Redis</summary>


```bash pip
pip install -qU langchain-redis
```

```bash uv
uv add langchain-redis
```


```python
import os
from langchain_redis import RedisConfig, RedisVectorStore

config = RedisConfig(
    index_name="my_vectors",
    redis_url=os.getenv("REDIS_URL", "redis://localhost:6379"),
    distance_metric="COSINE"
)

vector_store = RedisVectorStore(embeddings=embeddings, config=config)
```


</details>


<details>
<summary>Oracle AI Database</summary>


```bash pip
pip install -qU langchain-oracledb
```

```bash uv
uv add langchain-oracledb
```


> [!WARNING]
>
> `langchain-community` 包不再维护。从 `langchain_community` 导入的示例可能已过时或损坏。请谨慎使用。



```python
import oracledb
from langchain_oracledb.vectorstores import OracleVS
from langchain_oracledb.vectorstores.oraclevs import create_index
from langchain_community.vectorstores.utils import DistanceStrategy

username = "<username>"
password = "<password>"
dsn = "<hostname>:<port>/<service_name>"

connection = oracledb.connect(user=username, password=password, dsn=dsn)

vector_store = OracleVS(
    client=connection,
    embedding_function=embedding_model,
    table_name="VECTOR_SEARCH_DEMO",
    distance_strategy=DistanceStrategy.EUCLIDEAN_DISTANCE
)
```


</details>


<details>
<summary>turbopuffer</summary>


```bash pip
pip install -qU langchain-turbopuffer
```

```bash uv
uv add langchain-turbopuffer
```


```python
from langchain_turbopuffer import TurbopufferVectorStore
from turbopuffer import Turbopuffer

tpuf = Turbopuffer(region="gcp-us-central1")
ns = tpuf.namespace("langchain-test")

vector_store = TurbopufferVectorStore(embedding=embeddings, namespace=ns)
```


</details>


<details>
<summary>Valkey</summary>


```bash pip
pip install -qU "langchain-aws[valkey]"
```

```bash uv
uv add langchain-aws --extra valkey
```


```python
from langchain_aws.vectorstores import ValkeyVectorStore

vector_store = ValkeyVectorStore(
    embedding=embeddings,
    valkey_url="valkey://localhost:6379",
    index_name="my_index"
)
```


</details>


<details>
<summary>Weaviate</summary>


```bash pip
pip install -qU langchain-weaviate
```

```bash uv
uv add langchain-weaviate
```


```python
import weaviate
from langchain_weaviate import WeaviateVectorStore

# Assumes a local Weaviate instance on http://localhost:8080 with gRPC on 50051.
# See the Weaviate guide for other deployment options (Weaviate Cloud, Docker, etc.).
weaviate_client = weaviate.connect_to_local()

vector_store = WeaviateVectorStore(
    client=weaviate_client,
    index_name="langchain_example",
    text_key="text",
    embedding=embeddings,
)
```


</details>




| Vectorstore | 通过ID删除 | Filtering | 按 Vector 搜索 | 搜索 评分 | Async | Passes Standard Tests | Multi Tenancy | 添加 Documents 中的 ID | 下载次数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [`ValkeyVectorStore`](/oss/integrations/vectorstores/valkey) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="9000000"><a href="https://pypi.org/project/langchain-aws/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-aws/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MongoDBAtlasVectorSearch`](/oss/integrations/vectorstores/mongodb_atlas) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="830000"><a href="https://pypi.org/project/langchain-mongodb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mongodb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`QdrantVectorStore`](/oss/integrations/vectorstores/qdrant) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="669000"><a href="https://pypi.org/project/langchain-qdrant/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-qdrant/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AzureCosmosDBMongoVCoreVectorStore`](/oss/integrations/vectorstores/azure_cosmos_db_mongo_vcore) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="555000"><a href="https://pypi.org/project/langchain-azure-ai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-azure-ai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DatabricksVectorSearch`](/oss/integrations/vectorstores/databricks_vector_search) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="522000"><a href="https://pypi.org/project/databricks-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/databricks-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PineconeVectorStore`](/oss/integrations/vectorstores/pinecone) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="442000"><a href="https://pypi.org/project/langchain-pinecone/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pinecone/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Milvus`](/oss/integrations/vectorstores/milvus) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="254000"><a href="https://pypi.org/project/langchain-milvus/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-milvus/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Weaviate`](/oss/integrations/vectorstores/weaviate) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="224000"><a href="https://pypi.org/project/langchain-weaviate/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-weaviate/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Oracle AI Database`](/oss/integrations/vectorstores/oracle) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="195000"><a href="https://pypi.org/project/langchain-oracledb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oracledb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AstraDBVectorStore`](/oss/integrations/vectorstores/astradb) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="167000"><a href="https://pypi.org/project/langchain-astradb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-astradb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ElasticsearchStore`](/oss/integrations/vectorstores/elasticsearch) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="138000"><a href="https://pypi.org/project/langchain-elasticsearch/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-elasticsearch/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`RedisVectorStore`](/oss/integrations/vectorstores/redis) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="121000"><a href="https://pypi.org/project/langchain-redis/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-redis/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google AlloyDB`](/oss/integrations/vectorstores/google_alloydb) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="52000"><a href="https://pypi.org/project/langchain-google-alloydb-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-alloydb-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AzureCosmosDBNoSqlVectorStore`](/oss/integrations/vectorstores/azure_cosmos_db_no_sql) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="38000"><a href="https://pypi.org/project/langchain-azure-cosmosdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-azure-cosmosdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`InMemoryVectorStore`](/oss/integrations/vectorstores/in_memory) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="-1">N/A</span> |



## 全部向量存储 {#all-vector-stores}


| Vectorstore | 通过ID删除 | Filtering | 按 Vector 搜索 | 搜索 评分 | Async | Passes Standard Tests | Multi Tenancy | 添加 Documents 中的 ID | 下载次数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [`Feature Store on Gemini Enterprise Agent Platform`](/oss/integrations/vectorstores/google_vertex_ai_feature_store) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="29000000"><a href="https://pypi.org/project/langchain-google-vertexai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-vertexai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google bigquery vector search`](/oss/integrations/vectorstores/google_bigquery_vector_search) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="29000000"><a href="https://pypi.org/project/langchain-google-vertexai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-vertexai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Vector Search on Gemini Enterprise Agent Platform`](/oss/integrations/vectorstores/google_vertex_ai_vector_search) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="29000000"><a href="https://pypi.org/project/langchain-google-vertexai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-vertexai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Amazon MemoryDB`](/oss/integrations/vectorstores/memorydb) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="9000000"><a href="https://pypi.org/project/langchain-aws/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-aws/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ValkeyVectorStore`](/oss/integrations/vectorstores/valkey) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="9000000"><a href="https://pypi.org/project/langchain-aws/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-aws/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PGVector`](/oss/integrations/vectorstores/pgvector) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2000000"><a href="https://pypi.org/project/langchain-postgres/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-postgres/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PGVectorStore`](/oss/integrations/vectorstores/pgvectorstore) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2000000"><a href="https://pypi.org/project/langchain-postgres/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-postgres/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MongoDBAtlasVectorSearch`](/oss/integrations/vectorstores/mongodb_atlas) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="830000"><a href="https://pypi.org/project/langchain-mongodb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mongodb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Chroma`](/oss/integrations/vectorstores/chroma) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="820000"><a href="https://pypi.org/project/langchain-chroma/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-chroma/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`QdrantVectorStore`](/oss/integrations/vectorstores/qdrant) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="669000"><a href="https://pypi.org/project/langchain-qdrant/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-qdrant/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AzureCosmosDBMongoVCoreVectorStore`](/oss/integrations/vectorstores/azure_cosmos_db_mongo_vcore) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="555000"><a href="https://pypi.org/project/langchain-azure-ai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-azure-ai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DatabricksVectorSearch`](/oss/integrations/vectorstores/databricks_vector_search) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="522000"><a href="https://pypi.org/project/databricks-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/databricks-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Pinecone (Sparse)`](/oss/integrations/vectorstores/pinecone_sparse) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="442000"><a href="https://pypi.org/project/langchain-pinecone/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pinecone/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PineconeVectorStore`](/oss/integrations/vectorstores/pinecone) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="442000"><a href="https://pypi.org/project/langchain-pinecone/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pinecone/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Milvus`](/oss/integrations/vectorstores/milvus) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="254000"><a href="https://pypi.org/project/langchain-milvus/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-milvus/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Weaviate`](/oss/integrations/vectorstores/weaviate) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="224000"><a href="https://pypi.org/project/langchain-weaviate/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-weaviate/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Oracle AI Database`](/oss/integrations/vectorstores/oracle) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="195000"><a href="https://pypi.org/project/langchain-oracledb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oracledb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AstraDBVectorStore`](/oss/integrations/vectorstores/astradb) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="167000"><a href="https://pypi.org/project/langchain-astradb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-astradb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Neo4j vector index`](/oss/integrations/vectorstores/neo4jvector) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="149000"><a href="https://pypi.org/project/langchain-neo4j/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-neo4j/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ElasticsearchStore`](/oss/integrations/vectorstores/elasticsearch) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="138000"><a href="https://pypi.org/project/langchain-elasticsearch/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-elasticsearch/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`RedisVectorStore`](/oss/integrations/vectorstores/redis) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="121000"><a href="https://pypi.org/project/langchain-redis/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-redis/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google AlloyDB`](/oss/integrations/vectorstores/google_alloydb) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="52000"><a href="https://pypi.org/project/langchain-google-alloydb-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-alloydb-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AzureCosmosDBNoSqlVectorStore`](/oss/integrations/vectorstores/azure_cosmos_db_no_sql) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="38000"><a href="https://pypi.org/project/langchain-azure-cosmosdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-azure-cosmosdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud SQL for postgresql`](/oss/integrations/vectorstores/google_cloud_sql_pg) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="26000"><a href="https://pypi.org/project/langchain-google-cloud-sql-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-cloud-sql-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Sap hana cloud vector engine`](/oss/integrations/vectorstores/sap_hanavector) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="25000"><a href="https://pypi.org/project/langchain-hana/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-hana/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google firestore`](/oss/integrations/vectorstores/google_firestore) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="22000"><a href="https://pypi.org/project/langchain-google-firestore/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-firestore/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SemanticaVectorStore`](https://docs.getsemantica.ai/integrations/langchain) | <span data-sort-value="1">❌</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="14000"><a href="https://pypi.org/project/semantica/" target="_blank"><img src="https://static.pepy.tech/badge/semantica/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google spanner`](/oss/integrations/vectorstores/google_spanner) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="8000"><a href="https://pypi.org/project/langchain-google-spanner/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-spanner/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AsyncCockroachDBVectorStore`](https://github.com/cockroachdb/langchain-cockroachdb/) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="7000"><a href="https://pypi.org/project/langchain-cockroachdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cockroachdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OceanbaseVectorStore`](https://pypi.org/project/langchain-oceanbase/) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="3000"><a href="https://pypi.org/project/langchain-oceanbase/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oceanbase/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`IBM db2 vector store and vector search`](https://github.com/langchain-ai/langchain-ibm/tree/main/libs/langchain-db2) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2000"><a href="https://pypi.org/project/langchain-db2/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-db2/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`InfinoVectorStore`](https://infino.ai/docs) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2000"><a href="https://pypi.org/project/langchain-infino/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-infino/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpensolrVectorStore`](https://opensolr.com/langchain) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2000"><a href="https://pypi.org/project/langchain-opensolr/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opensolr/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`TeradataVectorStore`](https://github.com/Teradata/langchain-teradata) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2000"><a href="https://pypi.org/project/langchain-teradata/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-teradata/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CyborgVectorStore`](https://docs.cyborg.co/versions/latest/integrations/langchain/introduction) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-cyborgdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cyborgdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SingleStoreVectorStore`](https://docs.singlestore.com/cloud/developer-resources/functional-extensions/working-with-vector-data/) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-singlestore/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-singlestore/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`YDB`](https://ydb.tech/) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-ydb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-ydb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CouchbaseSearchVectorStore`](https://docs.couchbase.com/server/current/vector-search/vector-search.html) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="981"><a href="https://pypi.org/project/langchain-couchbase/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-couchbase/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Azure database for postgresql - flexible server`](/oss/integrations/vectorstores/azure_db_for_postgresql) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="953"><a href="https://pypi.org/project/langchain-azure-postgresql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-azure-postgresql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Intel's visual data management system (VDMS)`](https://github.com/IntelLabs/vdms) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="831"><a href="https://pypi.org/project/langchain-vdms/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-vdms/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SQLServer`](https://learn.microsoft.com/en-us/azure/azure-sql/database/ai-artificial-intelligence-intelligent-applications?view=azuresql) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="801"><a href="https://pypi.org/project/langchain-sqlserver/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-sqlserver/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`FalkorDBVector`](https://docs.falkordb.com/genai-tools/langchain.html) | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="786"><a href="https://pypi.org/project/langchain-falkordb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-falkordb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`VastDBVectorStore`](https://github.com/vast-data/vast-vector-store) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="741"><a href="https://pypi.org/project/langchain-vastdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-vastdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Mariadb`](https://mariadb.com/docs/connectors/other/langchain-mariadb/api-reference) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="734"><a href="https://pypi.org/project/langchain-mariadb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mariadb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AMUVectorStore`](https://github.com/sangaraju1988/amu-pgvector#readme) | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="669"><a href="https://pypi.org/project/langchain-amu/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-amu/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MixpeekVectorStore`](https://mixpeek.com/docs/agent-integrations/langchain) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="631"><a href="https://pypi.org/project/langchain-mixpeek/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mixpeek/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SurrealDBVectorStore`](https://surrealdb.com/docs/build/deployment/surrealdb-cloud/getting-started) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="627"><a href="https://pypi.org/project/langchain-surrealdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-surrealdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PolarDBXVectorStore`](https://github.com/polardb/langchain-polardbx) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="615"><a href="https://pypi.org/project/langchain-polardbx/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-polardbx/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`InfinispanVectorStore`](https://github.com/infinispan/langchain-infinispan/blob/main/libs/infinispan/README.md) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="608"><a href="https://pypi.org/project/langchain-infinispan/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-infinispan/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BigtableVectorStore`](https://cloud.google.com/bigtable) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="555"><a href="https://pypi.org/project/langchain-google-bigtable/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-bigtable/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ShannonBaseVectorStore`](https://github.com/apoorva-01/langchain-shannonbase) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="548"><a href="https://pypi.org/project/langchain-shannonbase/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-shannonbase/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`openGauss`](https://github.com/mpb159753/langchain-opengauss) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="547"><a href="https://pypi.org/project/langchain-opengauss/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opengauss/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google memorystore for Redis`](/oss/integrations/vectorstores/google_memorystore_redis) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="467"><a href="https://pypi.org/project/langchain-google-memorystore-redis/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-memorystore-redis/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ChronoVecVectorStore`](https://mchl-labs.github.io/chronovec/integrations/langchain) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="445"><a href="https://pypi.org/project/chronovec/" target="_blank"><img src="https://static.pepy.tech/badge/chronovec/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`turbopuffer`](/oss/integrations/vectorstores/turbopuffer) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="370"><a href="https://pypi.org/project/langchain-turbopuffer/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-turbopuffer/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`TypesenseVectorStore`](https://github.com/typesense/langchain-typesense#readme) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="369"><a href="https://pypi.org/project/langchain-typesense/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-typesense/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`LambdaDB`](https://docs.lambdadb.ai/guides/get-started/quickstart) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="359"><a href="https://pypi.org/project/langchain-lambdadb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-lambdadb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ZeusDB`](https://docs.zeusdb.com/en/latest/) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="359"><a href="https://pypi.org/project/langchain-zeusdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-zeusdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PixeltableVectorStore`](https://docs.pixeltable.com/overview/pixeltable) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="350"><a href="https://pypi.org/project/langchain-pixeltable/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pixeltable/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Gel`](https://github.com/geldata/langchain-gel) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="349"><a href="https://pypi.org/project/langchain-gel/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-gel/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`VectorPandaStore`](https://www.vectorpanda.com/docs/tutorials/langchain) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="349"><a href="https://pypi.org/project/langchain-vectorpanda/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-vectorpanda/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud SQL for mysql`](/oss/integrations/vectorstores/google_cloud_sql_mysql) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="347"><a href="https://pypi.org/project/langchain-google-cloud-sql-mysql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-cloud-sql-mysql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Kinetica vectorstore`](https://github.com/kineticadb/langchain-kinetica) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="347"><a href="https://pypi.org/project/langchain-kinetica/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-kinetica/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Moorcheh`](https://github.com/moorcheh-ai/langchain-moorcheh) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="343"><a href="https://pypi.org/project/langchain-moorcheh/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-moorcheh/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PolarDBPGVector`](https://github.com/polardb/langchain-polardb-pg) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="339"><a href="https://pypi.org/project/langchain-polardb-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-polardb-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Vectara`](https://docs.vectara.com/) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="339"><a href="https://pypi.org/project/langchain-vectara/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-vectara/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`HouyiVectorStore`](https://github.com/houyidb-community/houyidb/blob/main/sdk/python/langchain-houyidb/README.en.md) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="336"><a href="https://pypi.org/project/langchain-houyidb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-houyidb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Actian VectorAI DB`](https://docs.vectoraidb.actian.com) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="326"><a href="https://pypi.org/project/langchain-actian-vectorai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-actian-vectorai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PolignVectorStore`](https://github.com/Polign/polign/tree/main/python/langchain-polign) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="304"><a href="https://pypi.org/project/langchain-polign/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-polign/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Firebolt`](https://docs.firebolt.io/guides/integrations/langchain) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="298"><a href="https://pypi.org/project/langchain-firebolt/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-firebolt/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SereneDB`](https://serenedb.com/docs/clients/langchain-serenedb) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="297"><a href="https://pypi.org/project/langchain-serenedb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-serenedb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DeweyVectorStore`](https://github.com/meetdewey/langchain-dewey) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="286"><a href="https://pypi.org/project/langchain-dewey/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-dewey/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Activeloop Deep lake`](https://docs.deeplake.ai/) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="271"><a href="https://pypi.org/project/langchain-deeplake/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-deeplake/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Vedb for mysql`](https://docs.volcengine.com/docs/6357?lang=en) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="268"><a href="https://pypi.org/project/langchain-volcengine-mysql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-volcengine-mysql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Volcengine rds for mysql`](https://docs.volcengine.com/docs/6313?lang=en) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="268"><a href="https://pypi.org/project/langchain-volcengine-mysql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-volcengine-mysql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`RostamVectorStore`](https://github.com/rostamlabs/rostam/tree/main/clients/langchain-rostam) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="265"><a href="https://pypi.org/project/langchain-rostam/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-rostam/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Alibaba cloud mysql`](https://github.com/wangkuahai/langchain-alibabacloud-mysql) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="260"><a href="https://pypi.org/project/langchain-alibabacloud-mysql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-alibabacloud-mysql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`LindormVectorStore`](https://help.aliyun.com/en/lindorm/user-guide/enable-vector-engine) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="247"><a href="https://pypi.org/project/langchain-lindorm-integration/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-lindorm-integration/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ChDBVectorStore`](https://github.com/chdb-io/langchain-chdb) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="245"><a href="https://pypi.org/project/langchain-chdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-chdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`YantrikDBVectorStore`](https://github.com/yantrikos/langchain-yantrikdb) | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="245"><a href="https://pypi.org/project/langchain-yantrikdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-yantrikdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`RushDBVectorStore`](https://docs.rushdb.com/connect/langchain) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="108"><a href="https://pypi.org/project/langchain-rushdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-rushdb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DXMTVectorDB`](https://github.com/dxmt/dxmt/tree/main/vectordb/clients/langchain-dxmt) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="2">✅</span> | <span data-sort-value="101"><a href="https://pypi.org/project/langchain-dxmt/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-dxmt/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`FAISS`](https://github.com/facebookresearch/faiss) | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="0"></span> | <span data-sort-value="-1">N/A</span> |
| [`InMemoryVectorStore`](/oss/integrations/vectorstores/in_memory) | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="1">❌</span> | <span data-sort-value="2">✅</span> | <span data-sort-value="-1">N/A</span> |
