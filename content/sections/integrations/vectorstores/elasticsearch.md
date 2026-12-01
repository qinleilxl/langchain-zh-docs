---
title: "Elasticsearch integration"
titleZh: "Elasticsearch 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/elasticsearch"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Elasticsearch 向量存储。"
integration:
  name: ElasticsearchStore
  pypi: langchain-elasticsearch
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

# Elasticsearch 向量存储集成

> [Elasticsearch](https://www.elastic.co/elasticsearch/) 是分布式 RESTful 搜索和分析引擎，支持向量搜索和词法搜索，基于 Apache Lucene 库构建。

本笔记本介绍如何使用 `Elasticsearch` 向量存储的相关功能。

## 配置 {#setup}

要使用 `Elasticsearch` 向量搜索，必须安装 `langchain-elasticsearch` 软件包。

```python
pip install -qU langchain-elasticsearch
```

### 凭据 {#credentials}

主要有两种方式可以配置 Elasticsearch 实例：

1. Elastic Cloud：托管 Elasticsearch 服务。可注册[免费试用](https://cloud.elastic.co/registration?utm_source=langchain&utm_content=documentation)。

如果连接的 Elasticsearch 实例不需要登录凭据，
（原文此处写的是在启用安全设置的情况下启动 Docker 实例），向构造函数传入 Elasticsearch URL、索引名称
以及嵌入对象即可。

2. 本地安装 Elasticsearch：可以在本地运行 Elasticsearch。最简单的方式是使用 Elasticsearch 官方 Docker 镜像。详情请参阅 [Elasticsearch Docker 文档](https://www.elastic.co/guide/en/elasticsearch/reference/current/docker.html)。

### 在本地运行 Elasticsearch {#running-elasticsearch-locally}

在本地运行 Elasticsearch 以进行开发和测试时，最简便的方式是使用 [start-local](https://github.com/elastic/start-local) 脚本。这个脚本用一条命令通过 Docker 配置 Elasticsearch（可同时配置 Kibana）。

```bash
curl -fsSL https://elastic.co/start-local | sh
```

此操作会创建 `elastic-start-local` 文件夹，其中包含配置文件和启动脚本。启动 Elasticsearch：

```bash
cd elastic-start-local
./start.sh
```

访问 `http://localhost:9200` 即可使用 Elasticsearch。`elastic` 用户的密码和 API 密钥会自动生成，并保存在 `elastic-start-local` 文件夹中的 `.env` 文件里。

如果只需要 Elasticsearch，不需要 Kibana，可以使用 `--esonly` 选项：

```bash
curl -fsSL https://elastic.co/start-local | sh -s -- --esonly
```


> [!NOTE]
>
> start-local 仅适用于本地测试，不应在生产环境中使用。生产环境的安装方法见 [Elasticsearch 官方文档](https://www.elastic.co/guide/en/elasticsearch/reference/current/install-elasticsearch.html)。


### 启用身份验证 {#running-with-authentication}

建议在生产环境中启用安全设置。使用登录凭据连接时，可提供 `es_api_key`，或同时提供 `es_user` 和 `es_password`。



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
from langchain_elasticsearch import ElasticsearchStore

elastic_vector_search = ElasticsearchStore(
    es_url="http://localhost:9200",
    index_name="langchain_index",
    embedding=embeddings,
    es_user="elastic",
    es_password="changeme",
)
```

#### 如何获取默认用户 elastic 的密码？ {#how-to-obtain-a-password-for-the-default-elastic-user}

若要获取 Elastic Cloud 上默认用户 elastic 的密码：

1. 登录 [cloud.elastic.co](https://cloud.elastic.co) 上的 Elastic Cloud 控制台。
2. 依次打开「Security」和「Users」。
3. 找到「elastic」用户并点击「Edit」。
4. 点击「Reset password」。
5. 按界面提示重置密码。

#### 如何获取 API 密钥？ {#how-to-obtain-an-api-key}

获取 API 密钥：

1. 登录 [cloud.elastic.co](https://cloud.elastic.co) 上的 Elastic Cloud 控制台。
2. 打开 Kibana，依次进入「Stack Management」和「API Keys」。
3. 点击「Create API key」。
4. 输入 API 密钥的名称，点击「Create」。
5. 复制 API 密钥，粘贴到 `api_key` 参数中。

### 使用 Elastic Cloud {#elastic-cloud}

要连接 Elastic Cloud 上的 Elasticsearch 实例，可以使用 `es_cloud_id` 或 `es_url` 参数。

```python
elastic_vector_search = ElasticsearchStore(
    es_cloud_id="<cloud_id>",
    index_name="test_index",
    embedding=embeddings,
    es_user="elastic",
    es_password="changeme",
)
```

如需使用功能完善的模型调用自动追踪，可以取消注释下方代码，设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 初始化 {#initialization}

Elasticsearch 通过 [Docker](#running-elasticsearch-locally) 在本地 localhost:9200 运行。有关连接 Elastic Cloud 上的 Elasticsearch 实例的更多信息，请参阅上面的[启用身份验证](#running-with-authentication)。

```python
from langchain_elasticsearch import ElasticsearchStore

vector_store = ElasticsearchStore(
    "langchain-demo", embedding=embeddings, es_url="http://localhost:9201"
)
```

## 管理向量存储 {#manage-vector-store}

### 向向量存储添加条目 {#add-items-to-vector-store}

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

```python
['21cca03c-9089-42d2-b41c-3d156be2b519',
 'a6ceb967-b552-4802-bb06-c0e95fce386e',
 '3a35fac4-e5f0-493b-bee0-9143b41aedae',
 '176da099-66b1-4d6a-811b-dfdfe0808d30',
 'ecfa1a30-3c97-408b-80c0-5c43d68bf5ff',
 'c0f08baa-e70b-4f83-b387-c6e0a0f36f73',
 '489b2c9c-1925-43e1-bcf0-0fa94cf1cbc4',
 '408c6503-9ba4-49fd-b1cc-95584cd914c5',
 '5248c899-16d5-4377-a9e9-736ca443ad4f',
 'ca182769-c4fc-4e25-8f0a-8dd0a525955c']
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

```python
vector_store.delete(ids=[uuids[-1]])
```

```text
True
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，通常会在链或智能体运行时查询向量存储。这些示例也展示了如何在搜索时使用过滤条件。

### 直接查询 {#query-directly}

#### 相似性搜索 {#similarity-search}

可以按以下方式执行带元数据过滤的相似性搜索：

```python
results = vector_store.similarity_search(
    query="LangChain provides abstractions to make working with LLMs easy",
    k=2,
    filter=[{"term": {"metadata.source.keyword": "tweet"}}],
)
for res in results:
    print(f"* {res.page_content} [{res.metadata}]")
```

```text
* Building an exciting new project with LangChain - come check it out! [{'source': 'tweet'}]
* LangGraph is the best framework for building stateful, agentic applications! [{'source': 'tweet'}]
```

#### 带分数的相似性搜索 {#similarity-search-with-score}

如果想执行相似性搜索并获取对应的分数，可以运行：

```python
results = vector_store.similarity_search_with_score(
    query="Will it be hot tomorrow",
    k=1,
    filter=[{"term": {"metadata.source.keyword": "news"}}],
)
for doc, score in results:
    print(f"* [SIM={score:3f}] {doc.page_content} [{doc.metadata}]")
```

```text
* [SIM=0.765887] The weather forecast for tomorrow is cloudy and overcast, with a high of 62 degrees. [{'source': 'news'}]
```

### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = vector_store.as_retriever(
    search_type="similarity_score_threshold", search_kwargs={"score_threshold": 0.2}
)
retriever.invoke("Stealing from the bank is a crime")
```

```text
[Document(metadata={'source': 'news'}, page_content='Robbers broke into the city bank and stole $1 million in cash.'),
 Document(metadata={'source': 'news'}, page_content='The stock market is down 500 points today due to fears of a recession.'),
 Document(metadata={'source': 'website'}, page_content='Is the new iPhone worth the price? Read this review to find out.'),
 Document(metadata={'source': 'tweet'}, page_content='Building an exciting new project with LangChain - come check it out!')]
```

## 距离相似度算法 {#distance-similarity-algorithm}

Elasticsearch 支持以下向量距离相似度算法：

- 余弦相似度（`cosine`）
- 欧氏距离（`euclidean`）
- 点积（`dot_product`）

余弦相似度算法是默认值。

可通过 similarity 参数指定需要的相似度算法。

**注意**：取决于所用的检索策略，相似度算法可能不能在查询时更改。创建字段的索引映射时需要完成设置。要更改算法，需删除索引并使用正确的 distance_strategy 重新创建。

```python
db = ElasticsearchStore.from_documents(
    docs,
    embeddings,
    es_url="http://localhost:9200",
    index_name="test",
    distance_strategy="COSINE",
    # distance_strategy="EUCLIDEAN_DISTANCE"
    # distance_strategy="DOT_PRODUCT"
)
```

## 检索策略 {#retrieval-strategies}

与仅支持向量的数据库相比，Elasticsearch 的优势是支持多种检索策略。下面配置 `ElasticsearchStore` 使用一些最常见的策略。

默认情况下，`ElasticsearchStore` 使用 `DenseVectorStrategy`（在 0.2.0 版之前称为 `ApproxRetrievalStrategy`）。

### DenseVectorStrategy 稠密向量策略 {#densevectorstrategy}

此策略返回与查询向量最相似的前 k 个向量。初始化 `ElasticsearchStore` 时设置 `k` 参数，默认值为 10。

```python
from langchain_elasticsearch import DenseVectorStrategy

db = ElasticsearchStore.from_documents(
    docs,
    embeddings,
    es_url="http://localhost:9200",
    index_name="test",
    strategy=DenseVectorStrategy(),
)

docs = db.similarity_search(
    query="What did the president say about Ketanji Brown Jackson?", k=10
)
```

#### 示例：稠密向量与关键词混合检索 {#example-hybrid-retrieval-with-dense-vector-and-keyword-search}

以下示例展示如何配置 ElasticsearchStore，将近似语义搜索与关键词搜索结合进行混合检索。

使用倒数排名融合（RRF）平衡两种检索方法的分数。

要启用混合检索，请在 `DenseVectorStrategy` 构造函数中设置 `hybrid=True`。

```python
db = ElasticsearchStore.from_documents(
    docs,
    embeddings,
    es_url="http://localhost:9200",
    index_name="test",
    strategy=DenseVectorStrategy(hybrid=True),
)
```

启用混合检索后，查询会同时进行近似语义搜索和关键词搜索。

查询会使用 rrf（倒数排名融合）平衡不同检索方法的分数。

**注意**：RRF 要求 Elasticsearch 8.9.0 或更高版本。

```python
{
    "retriever": {
        "rrf": {
            "retrievers": [
                {
                    "standard": {
                        "query": {
                            "bool": {
                                "filter": [],
                                "must": [{"match": {"text": {"query": "foo"}}}],
                            }
                        },
                    },
                },
                {
                    "knn": {
                        "field": "vector",
                        "filter": [],
                        "k": 1,
                        "num_candidates": 50,
                        "query_vector": [1.0, ..., 0.0],
                    },
                },
            ]
        }
    }
}
```

#### 示例：使用 Elasticsearch 中部署的嵌入模型搜索稠密向量 {#example-dense-vector-search-with-embedding-model-in-elasticsearch}

以下示例展示如何配置 `ElasticsearchStore`，使用部署在 Elasticsearch 中的嵌入模型检索稠密向量。

要使用此功能，请在 `DenseVectorStrategy` 构造函数中通过 `query_model_id` 参数指定 model_id。

**注意**：此功能要求模型已部署并运行在 Elasticsearch ML 节点上。如何使用 `eland` 部署模型，请参阅[示例笔记本](https://github.com/elastic/elasticsearch-labs/blob/main/notebooks/integrations/hugging-face/loading-model-from-hugging-face.ipynb)。

```python
DENSE_SELF_DEPLOYED_INDEX_NAME = "test-dense-self-deployed"

# Note: This does not have an embedding function specified
# Instead, we will use the embedding model deployed in Elasticsearch
db = ElasticsearchStore(
    es_cloud_id="<your cloud id>",
    es_user="elastic",
    es_password="<your password>",
    index_name=DENSE_SELF_DEPLOYED_INDEX_NAME,
    query_field="text_field",
    vector_query_field="vector_query_field.predicted_value",
    strategy=DenseVectorStrategy(model_id="sentence-transformers__all-minilm-l6-v2"),
)

# Setup an Ingest Pipeline to perform the embedding
# of the text field
db.client.ingest.put_pipeline(
    id="test_pipeline",
    processors=[
        {
            "inference": {
                "model_id": "sentence-transformers__all-minilm-l6-v2",
                "field_map": {"query_field": "text_field"},
                "target_field": "vector_query_field",
            }
        }
    ],
)

# creating a new index with the pipeline,
# not relying on langchain to create the index
db.client.indices.create(
    index=DENSE_SELF_DEPLOYED_INDEX_NAME,
    mappings={
        "properties": {
            "text_field": {"type": "text"},
            "vector_query_field": {
                "properties": {
                    "predicted_value": {
                        "type": "dense_vector",
                        "dims": 384,
                        "index": True,
                        "similarity": "l2_norm",
                    }
                }
            },
        }
    },
    settings={"index": {"default_pipeline": "test_pipeline"}},
)

db.from_texts(
    ["hello world"],
    es_cloud_id="<cloud id>",
    es_user="elastic",
    es_password="<cloud password>",
    index_name=DENSE_SELF_DEPLOYED_INDEX_NAME,
    query_field="text_field",
    vector_query_field="vector_query_field.predicted_value",
    strategy=DenseVectorStrategy(model_id="sentence-transformers__all-minilm-l6-v2"),
)

# Perform search
db.similarity_search("hello world", k=10)
```

### SparseVectorStrategy 稀疏向量策略（ELSER） {#sparsevectorstrategy-elser}

此策略用 Elasticsearch 的稀疏向量检索返回前 k 个结果。目前仅支持自有的 ELSER 嵌入模型。

**注意**：此功能要求 ELSER 模型已部署并运行在 Elasticsearch ML 节点上。

要使用此功能，请在 `ElasticsearchStore` 构造函数中指定 `SparseVectorStrategy`（0.2.0 版之前称为 `SparseVectorRetrievalStrategy`），并提供模型 ID。

```python
from langchain_elasticsearch import SparseVectorStrategy

# Note that this example doesn't have an embedding function. This is because we infer the tokens at index time and at query time within Elasticsearch.
# This requires the ELSER model to be loaded and running in Elasticsearch.
db = ElasticsearchStore.from_documents(
    docs,
    es_cloud_id="<cloud id>",
    es_user="elastic",
    es_password="<cloud password>",
    index_name="test-elser",
    strategy=SparseVectorStrategy(model_id=".elser_model_2"),
)

db.client.indices.refresh(index="test-elser")

results = db.similarity_search(
    "What did the president say about Ketanji Brown Jackson", k=4
)
print(results[0])
```

### DenseVectorScriptScoreStrategy 脚本评分策略 {#densevectorscriptscorestrategy}

此策略使用 Elasticsearch 的脚本评分查询进行精确向量检索（也称为穷举搜索），返回前 k 个结果。0.2.0 版之前，此策略称为 `ExactRetrievalStrategy`。

要使用此功能，请在 `ElasticsearchStore` 构造函数中指定 `DenseVectorScriptScoreStrategy`。

```python
from langchain_elasticsearch import SparseVectorStrategy

db = ElasticsearchStore.from_documents(
    docs,
    embeddings,
    es_url="http://localhost:9200",
    index_name="test",
    strategy=DenseVectorScriptScoreStrategy(),
)
```

### BM25Strategy 全文关键词策略 {#bm25strategy}

此外还可使用全文关键词搜索。

要使用此功能，请在 `ElasticsearchStore` 构造函数中指定 `BM25Strategy`。

```python
from langchain_elasticsearch import BM25Strategy

db = ElasticsearchStore.from_documents(
    docs,
    es_url="http://localhost:9200",
    index_name="test",
    strategy=BM25Strategy(),
)
```

### BM25RetrievalStrategy 检索策略 {#bm25retrievalstrategy}

此策略支持使用纯 BM25 进行搜索，不使用向量搜索。

要使用此功能，请在 `ElasticsearchStore` 构造函数中指定 `BM25RetrievalStrategy`。

注意，下方示例没有指定嵌入选项，表示搜索不会使用嵌入。

```python
from langchain_elasticsearch import ElasticsearchStore

db = ElasticsearchStore(
    es_url="http://localhost:9200",
    index_name="test_index",
    strategy=ElasticsearchStore.BM25RetrievalStrategy(),
)

db.add_texts(
    ["foo", "foo bar", "foo bar baz", "bar", "bar baz", "baz"],
)

results = db.similarity_search(query="foo", k=10)
print(results)
```

## 自定义查询 {#customise-the-query}

搜索时可通过 `custom_query` 参数调整从 Elasticsearch 检索文档所用的查询。需要更复杂的查询来支持字段的线性加权时，此选项很有用。

```python
# Example of a custom query that's just doing a BM25 search on the text field.
def custom_query(query_body: dict, query: str):
    """Custom query to be used in Elasticsearch.
    Args:
        query_body (dict): Elasticsearch query body.
        query (str): Query string.
    Returns:
        dict: Elasticsearch query body.
    """
    print("Query Retriever created by the retrieval strategy:")
    print(query_body)
    print()

    new_query_body = {"query": {"match": {"text": query}}}

    print("Query that's actually used in Elasticsearch:")
    print(new_query_body)
    print()

    return new_query_body


results = db.similarity_search(
    "What did the president say about Ketanji Brown Jackson",
    k=4,
    custom_query=custom_query,
)
print("Results:")
print(results[0])
```

## 自定义文档构建过程 {#customize-the-document-builder}

搜索时可通过 `doc_builder` 参数调整如何用从 Elasticsearch 检索到的数据构建 Document。对于未通过 LangChain 创建的索引，此选项尤其有用。

```python
from typing import Dict

from langchain_core.documents import Document


def custom_document_builder(hit: Dict) -> Document:
    src = hit.get("_source", {})
    return Document(
        page_content=src.get("content", "Missing content!"),
        metadata={
            "page_number": src.get("page_number", -1),
            "original_filename": src.get("original_filename", "Missing filename!"),
        },
    )


results = db.similarity_search(
    "What did the president say about Ketanji Brown Jackson",
    k=4,
    doc_builder=custom_document_builder,
)
print("Results:")
print(results[0])
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

## 常见问题 {#faq}

## 将文档编入 Elasticsearch 索引时出现超时错误，该如何处理？ {#question-im-getting-timeout-errors-when-indexing-documents-into-elasticsearch-how-do-i-fix-this}

一个可能的原因是 Elasticsearch 为文档编制索引需要更长时间。ElasticsearchStore 使用 Elasticsearch 批量 API。可以调整这个 API 的一些默认设置，以减少超时错误。

使用 SparseVectorRetrievalStrategy 时，也推荐这样做。

默认值如下：

- 默认 `chunk_size`：500
- 默认 `max_chunk_bytes`：100 MB

要调整设置，可向 ElasticsearchStore 的 `add_texts` 方法传入 `chunk_size` 和 `max_chunk_bytes` 参数。

```python
vector_store.add_texts(
    texts,
    bulk_kwargs={
        "chunk_size": 50,
        "max_chunk_bytes": 200000000
    }
)
```

## 升级到 ElasticsearchStore {#upgrading-to-elasticsearchstore}

如果项目已在 LangChain 中使用 Elasticsearch，可能还在使用已弃用的 `ElasticVectorSearch` 和 `ElasticKNNSearch`。新的 `ElasticsearchStore` 实现更灵活、更易用，本笔记本将介绍如何升级。

## 新功能 {#whats-new}

新实现集中在单个 `ElasticsearchStore` 类中，可通过不同策略执行近似稠密向量、精确稠密向量、稀疏向量（ELSER）、BM25 和混合检索。

## 从 ElasticKNNSearch 升级 {#i-am-using-elasticknnsearch}

```python
from langchain_elasticsearch import ElasticsearchStore, DenseVectorStrategy

db = ElasticsearchStore(
  es_url="http://localhost:9200",
  index_name="test_index",
  embedding=embedding,
  # if you use the model_id
  # strategy=DenseVectorStrategy(model_id="test_model")
  # if you use hybrid search
  # strategy=DenseVectorStrategy(hybrid=True)
)

```

## 从 ElasticVectorSearch 升级 {#i-am-using-elasticvectorsearch}

```python
from langchain_elasticsearch import ElasticsearchStore, DenseVectorScriptScoreStrategy

db = ElasticsearchStore(
  es_url="http://localhost:9200",
  index_name="test_index",
  embedding=embedding,
  strategy=DenseVectorScriptScoreStrategy()
)

```

```python
db.client.indices.delete(
    index="test-metadata, test-elser, test-basic",
    ignore_unavailable=True,
    allow_no_indices=True,
)
```

---

## API 参考 {#api-reference}

有关 `ElasticSearchStore` 的所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-elasticsearch/_sync/vectorstores/ElasticsearchStore)。
