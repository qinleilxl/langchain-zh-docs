---
title: "Sap hana cloud vector engine integration"
titleZh: "SAP HANA Cloud 向量引擎集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/sap_hanavector"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 SAP HANA Cloud 向量引擎。"
integration:
  name: Sap hana cloud vector engine
  pypi: langchain-hana
---

# SAP HANA Cloud 向量引擎集成

> [SAP HANA Cloud 向量引擎](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-vector-engine-guide/sap-hana-cloud-sap-hana-database-vector-engine-guide) 是完全集成在 `SAP HANA Cloud` 数据库中的向量存储。

## 配置 {#setup}

安装外部集成包 `langchain-hana`，以及本笔记本用到的其他软件包。

```python
pip install langchain-hana
```

### 凭据 {#credentials}

确保 SAP HANA 实例正在运行。然后从环境变量加载凭据并创建连接：

```python
import os

from dotenv import load_dotenv
from hdbcli import dbapi

load_dotenv()
# Use connection settings from the environment
connection = dbapi.connect(
    address=os.environ.get("HANA_DB_ADDRESS"),
    port=os.environ.get("HANA_DB_PORT"),
    user=os.environ.get("HANA_DB_USER"),
    password=os.environ.get("HANA_DB_PASSWORD")
)
```

有关 SAP HANA 的介绍，请参阅[什么是 SAP HANA？](https://www.sap.com/products/data-cloud/hana/what-is-sap-hana.html)。

## 初始化 {#initialization}

初始化 `HanaDB` 向量存储需要数据库连接和嵌入实例。SAP HANA Cloud 向量引擎支持外部和内部嵌入。

- ### 使用外部嵌入 {#using-external-embeddings}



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

- ### 使用内部嵌入 {#using-internal-embeddings}

也可通过 SAP HANA 的原生 `VECTOR_EMBEDDING()` 函数直接在数据库内计算嵌入。为此请使用内部模型 ID 创建 `HanaInternalEmbeddings` 实例，并将其传给 `HanaDB`。注意，`HanaInternalEmbeddings` 专为 `HanaDB` 设计，不适用于其他向量存储实现。有关内部嵌入的更多信息，请参阅 [SAP HANA VECTOR_EMBEDDING 函数](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-vector-engine-guide/vector-embedding-function-vector)。

> **注意：**确保已在 SAP HANA Cloud 实例中启用 NLP。

```python
from langchain_hana import HanaInternalEmbeddings

embeddings = HanaInternalEmbeddings(internal_embedding_model_id="SAP_NEB.20240715")

# optionally, you can specify a remote source to use models from your deployed SAP AI CORE instance

# embeddings = HanaInternalEmbeddings(
#     internal_embedding_model_id="your-embedding-model-id",
#     remote_source_schema="your-remote-source-schema-name",
#     remote_source="your-remote-source-name",
# )
```

拿到连接和嵌入实例后，将它们连同用于保存向量的表名传给 `HanaDB`，即可创建向量存储：

```python
from langchain_hana import HanaDB

db = HanaDB(
    embedding=embeddings, connection=connection, table_name="MY_TABLE"
)
```

## 管理向量存储 {#manage-vector-store}

创建向量存储后，就可以添加和删除其中的条目。

### 向向量存储添加条目 {#add-items-to-vector-store}

使用 `add_documents` 函数可向向量存储添加条目。

```python
from langchain_core.documents import Document

docs = [Document(page_content="Some text"), Document(page_content="Other docs")]
db.add_documents(docs)
```

添加带元数据的文档。

```python
docs = [
    Document(
        page_content="foo",
        metadata={"start": 100, "end": 150, "doc_name": "foo.txt", "quality": "bad"},
    ),
    Document(
        page_content="bar",
        metadata={"start": 200, "end": 250, "doc_name": "bar.txt", "quality": "good"},
    ),
]
db.add_documents(docs)
```

使用 Map Merge 插入方式添加文档。

> 注意，`use_map_merge` 只能作为关键字参数传入，并且仅适用于 `HanaInternalEmbeddings` 实例。

```python
# a use_map_merge flag can be supplied for faster insertion
db.add_documents(docs, use_map_merge=True)
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

```python
db.delete(filter={"quality": "bad"})
```

## 查询向量存储 {#query-vector-store}

### 直接查询 {#query-directly}

#### 相似性搜索 {#similarity-search}

可以按以下方式执行带元数据过滤的相似性搜索：

```python
docs = db.similarity_search("foobar", k=2, filter={"quality": "bad"})
# With filtering on "quality"=="bad", only one document should be returned
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
    print(doc.metadata)
```

```text
--------------------------------------------------------------------------------
foo
{'start': 100, 'end': 150, 'doc_name': 'foo.txt', 'quality': 'bad'}
```

#### 最大边际相关性（MMR）搜索 {#mmr-search}

以下是带元数据过滤的最大边际相关性（MMR）搜索的执行方法：

```python
docs = db.max_marginal_relevance_search("foobar", k=2, fetch_k=5, filter={"quality": "bad"})
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
    print(doc.metadata)
```

```text
--------------------------------------------------------------------------------
foo
{'start': 100, 'end': 150, 'doc_name': 'foo.txt', 'quality': 'bad'}
```

### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = db.as_retriever()
docs = retriever.invoke("foobar", filter={"quality": "good"})
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
    print(doc.metadata)
```

```text
--------------------------------------------------------------------------------
bar
{'start': 200, 'end': 250, 'doc_name': 'bar.txt', 'quality': 'good'}
```

## 距离相似度算法 {#distance-similarity-algorithm}

`HanaDB` 支持以下距离相似度算法：
- 余弦相似度（默认）
- 欧氏距离（L2）

初始化 `HanaDB` 实例时，可使用 `distance_strategy` 参数指定距离策略。

```python
from langchain_hana.utils import DistanceStrategy
db = HanaDB(
    embedding=embeddings,
    connection=connection,
    distance_strategy=DistanceStrategy.EUCLIDEAN_DISTANCE,
    # distance_strategy=DistanceStrategy.COSINE_SIMILARITY,  # (default)
    table_name="MY_TABLE",
)
```

## 创建 HNSW 索引 {#creating-a-hnsw-index}

向量索引可显著加快前 k 个最近邻向量的查询。可以使用 `create_hnsw_index` 函数创建分层可导航小世界（HNSW）向量索引。

有关在数据库级别创建索引的更多信息，请参阅[官方文档](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-vector-engine-guide/create-vector-index-statement-data-definition)。

```python
db = HanaDB(
    embedding=embeddings, connection=connection, table_name="MY_TABLE"
)
db.create_hnsw_index(
    index_name="MY_TABLE_index",
    m=100,  # Max number of neighbors per graph node (valid range: 4 to 1000)
    ef_construction=200,  # Max number of candidates during graph construction (valid range: 1 to 100000)
    ef_search=500,  # Min number of candidates during the search (valid range: 1 to 100000)
)
```

未指定其他参数时，将使用默认值。

默认值：m=64、ef_construction=128、ef_search=200。

默认索引名为「\<TABLE_NAME>_idx」。

## 高级过滤 {#advanced-filtering}

除了基于值的基本过滤功能，还可使用更复杂的条件。
下表列出可用的过滤运算符。

| 运算符 | 语义 | 操作数支持的数据类型 |
|----------|-------------------------|-----------------------------------|
| `$eq` | 等于（==） | int、float、str、bool、日期对象、None |
| `$ne` | 不等于（!=） | int、float、str、bool、日期对象、None |
| `$lt` | 小于（&lt;） | int、float、str、日期对象 |
| `$lte` | 小于或等于（&lt;=） | int、float、str、日期对象 |
| `$gt` | 大于（>） | int、float、str、日期对象 |
| `$gte` | 大于或等于（>=） | int、float、str、日期对象 |
| `$in` | 包含在给定值集合中（in） | 含同类型值的列表（int、float、str、bool、日期对象） |
| `$nin` | 不包含在给定值集合中（not in） | 含同类型值的列表（int、float、str、bool、日期对象） |
| `$between` | 介于两个边界值之间 | 含两个值的列表（int、float、str、日期对象） |
| `$like` | 按 SQL 的 LIKE 语义匹配文本（使用 % 通配符） | str |
| `$contains` | 筛选包含特定关键词的文档 | 非空 str |
| `$and` | 逻辑与（and），支持两个或更多操作数 | list(filters) |
| `$or` | 逻辑或（or），支持两个或更多操作数 | list(filters) |

```python
# Prepare some test documents
docs = [
    Document(
        page_content="First",
        metadata={"name": "Adam Smith", "is_active": True, "id": 1, "height": 10.0},
    ),
    Document(
        page_content="Second",
        metadata={"name": "Bob Johnson", "is_active": False, "id": 2, "height": 5.7},
    ),
    Document(
        page_content="Third",
        metadata={"name": "Jane Doe", "is_active": True, "id": 3, "height": 2.4},
    ),
]

db = HanaDB(
    connection=connection,
    embedding=embeddings,
    table_name="LANGCHAIN_DEMO_ADVANCED_FILTER",
)

# Delete already existing documents from the table
db.delete(filter={})
db.add_documents(docs)


# Helper function for printing filter results
def print_filter_result(result):
    if len(result) == 0:
        print("<empty result>")
    for doc in result:
        print(doc.metadata)
```

使用 `$ne`、`$gt`、`$gte`、`$lt` 和 `$lte` 过滤。

```python
advanced_filter = {"id": {"$ne": 1}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"id": {"$gt": 1}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"id": {"$gte": 1}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"id": {"$lt": 1}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"id": {"$lte": 1}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))
```

```text
Filter: {'id': {'$ne': 1}}
{'name': 'Jane Doe', 'is_active': True, 'id': 3, 'height': 2.4}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'id': {'$gt': 1}}
{'name': 'Jane Doe', 'is_active': True, 'id': 3, 'height': 2.4}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'id': {'$gte': 1}}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
{'name': 'Jane Doe', 'is_active': True, 'id': 3, 'height': 2.4}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'id': {'$lt': 1}}
<empty result>
Filter: {'id': {'$lte': 1}}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
```

使用 `$between`、`$in` 和 `$nin` 过滤。

```python
advanced_filter = {"id": {"$between": (1, 2)}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"name": {"$in": ["Adam Smith", "Bob Johnson"]}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"name": {"$nin": ["Adam Smith", "Bob Johnson"]}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))
```

```text
Filter: {'id': {'$between': (1, 2)}}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'name': {'$in': ['Adam Smith', 'Bob Johnson']}}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'name': {'$nin': ['Adam Smith', 'Bob Johnson']}}
{'name': 'Jane Doe', 'is_active': True, 'id': 3, 'height': 2.4}
```

使用 `$like` 过滤文本。

```python
advanced_filter = {"name": {"$like": "a%"}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"name": {"$like": "%a%"}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))
```

```text
Filter: {'name': {'$like': 'a%'}}
<empty result>
Filter: {'name': {'$like': '%a%'}}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
{'name': 'Jane Doe', 'is_active': True, 'id': 3, 'height': 2.4}
```

使用 `$contains` 过滤文本。

```python
advanced_filter = {"name": {"$contains": "bob"}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"name": {"$contains": "bo"}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"name": {"$contains": "Adam Johnson"}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"name": {"$contains": "Adam Smith"}}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))
```

```text
Filter: {'name': {'$contains': 'bob'}}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'name': {'$contains': 'bo'}}
<empty result>
Filter: {'name': {'$contains': 'Adam Johnson'}}
<empty result>
Filter: {'name': {'$contains': 'Adam Smith'}}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
```

使用 `$and` 和 `$or` 组合过滤条件。

```python
advanced_filter = {"$or": [{"id": 1}, {"name": "bob"}]}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"$and": [{"id": 1}, {"id": 2}]}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {"$or": [{"id": 1}, {"id": 2}, {"id": 3}]}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))

advanced_filter = {
    "$and": [{"name": {"$contains": "bob"}}, {"name": {"$contains": "johnson"}}]
}
print(f"Filter: {advanced_filter}")
print_filter_result(db.similarity_search("just testing", k=5, filter=advanced_filter))
```

```text
Filter: {'$or': [{'id': 1}, {'name': 'bob'}]}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
Filter: {'$and': [{'id': 1}, {'id': 2}]}
<empty result>
Filter: {'$or': [{'id': 1}, {'id': 2}, {'id': 3}]}
{'name': 'Adam Smith', 'is_active': True, 'id': 1, 'height': 10.0}
{'name': 'Jane Doe', 'is_active': True, 'id': 3, 'height': 2.4}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
Filter: {'$and': [{'name': {'$contains': 'bob'}}, {'name': {'$contains': 'johnson'}}]}
{'name': 'Bob Johnson', 'is_active': False, 'id': 2, 'height': 5.7}
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

## 对结果重排序 {#reranking-results}

可向 `similarity_search` 方法传入 `rerank_config` 字典，对相似性搜索的结果重排序。重排序通过 SAP HANA 的 `CROSS_ENCODE` 函数和交叉编码模型完成。

`rerank_config` 字典支持以下字段：

- **`query`**（str，必填）：重排序使用的查询文本。未提供时，使用原始相似性搜索查询。

- **`model_id`**（str，必填）：重排序所用交叉编码模型的 ID。

- **`top_n`**（int，可选）：重排序后返回的结果数量，默认为 3。

- **`rank_fields`**（list[str]，可选）：参与重排序的元数据字段列表。指定后，将这些字段与内容拼接起来再评分。

> **注意：**使用重排序功能前，请确认 SAP HANA Cloud 实例已启用 NLP。详情请参阅 [SAP HANA 数据库的其他功能](https://help.sap.com/docs/hana-cloud/sap-hana-cloud-administration-guide/sap-hana-database-additional-features?version=hanacloud)。

```python
# Prepare sample documents with metadata
docs = [
    Document(
        page_content="Python is a programming language",
        metadata={"category": "programming", "difficulty": "beginner"},
    ),
    Document(
        page_content="Machine learning uses algorithms to learn patterns",
        metadata={"category": "AI", "difficulty": "intermediate"},
    ),
    Document(
        page_content="Neural networks are inspired by the human brain",
        metadata={"category": "AI", "difficulty": "advanced"},
    ),
]

db = HanaDB(
    connection=connection,
    embedding=embeddings,
    table_name="LANGCHAIN_DEMO_RERANKING",
)

# Delete existing entries and add new documents
db.delete(filter={})
db.add_documents(docs)
```

### 基本重排序 {#basic-reranking}

使用 `rerank_config` 参数执行带重排序的相似性搜索：

```python
# Basic reranking - rerank similarity search results using a cross-encoding model
rerank_config = {
    "model_id": os.environ.get("HANA_DB_RERANK_MODEL_ID"),  # e.g., "SAP_CER.20250701"
    "top_n": 2,
}

results = db.similarity_search(
    "AI technology",
    k=3,
    rerank_config=rerank_config
)

print("Reranked results:")
for doc in results:
    print("-" * 80)
    print(f"Content: {doc.page_content}")
    print(f"Metadata: {doc.metadata}")
```

```text
Reranked results:
--------------------------------------------------------------------------------
Content: Machine learning uses algorithms to learn patterns
Metadata: {'category': 'AI', 'difficulty': 'intermediate'}
--------------------------------------------------------------------------------
Content: Python is a programming language
Metadata: {'category': 'programming', 'difficulty': 'beginner'}
```

### 使用元数据字段重排序 {#reranking-with-metadata-fields}

通过 `rank_fields` 将元数据纳入重排序。如果元数据包含应影响排名的相关信息，此功能很有用：

```python
# Reranking with metadata fields included in the scoring
rerank_config_with_fields = {
    "query": "beginner AI concepts",
    "model_id": os.environ.get("HANA_DB_RERANK_MODEL_ID"),
    "top_n": 2,
    "rank_fields": ["category", "difficulty"],  # Include these metadata fields in reranking
}

results = db.similarity_search(
    "learning algorithms",
    k=3,
    rerank_config=rerank_config_with_fields
)

print("Reranked results with metadata fields:")
for doc in results:
    print("-" * 80)
    print(f"Content: {doc.page_content}")
    print(f"Metadata: {doc.metadata}")
```

```text
Reranked results with metadata fields:
--------------------------------------------------------------------------------
Content: Neural networks are inspired by the human brain
Metadata: {'category': 'AI', 'difficulty': 'advanced'}
--------------------------------------------------------------------------------
Content: Machine learning uses algorithms to learn patterns
Metadata: {'category': 'AI', 'difficulty': 'intermediate'}
```

### 返回重排序分数 {#reranking-with-scores}

使用 `similarity_search_with_score` 返回文档及其重排序分数：

```python
# Get reranking scores with the results
rerank_config = {
    "model_id": os.environ.get("HANA_DB_RERANK_MODEL_ID"),
    "top_n": 3,
}

results_with_scores = db.similarity_search_with_score(
    "neural network architecture",
    k=3,
    rerank_config=rerank_config
)

print("Reranked results with scores:")
for doc, score in results_with_scores:
    print("-" * 80)
    print(f"Score: {score:.4f}")
    print(f"Content: {doc.page_content}")
```

```text
Reranked results with scores:
--------------------------------------------------------------------------------
Score: 0.0435
Content: Neural networks are inspired by the human brain
--------------------------------------------------------------------------------
Score: 0.0146
Content: Python is a programming language
--------------------------------------------------------------------------------
Score: 0.0145
Content: Machine learning uses algorithms to learn patterns
```

### 使用 HanaReranker 独立重排序 {#standalone-reranking-with-hanareranker}

如需更细致地控制重排序，可以直接使用 `HanaReranker` 类作为文档压缩器。这适用于对任何来源的文档重排序，无论它们是否来自相似性搜索：

```python
from langchain_hana import HanaReranker

# Create a standalone reranker
reranker = HanaReranker(
    connection=connection,
    model_id=os.environ.get("HANA_DB_RERANK_MODEL_ID"),
)

# Documents to rerank (can come from any source)
documents = [
    Document(page_content="Python programming basics"),
    Document(page_content="Advanced machine learning techniques"),
    Document(page_content="Introduction to neural networks"),
    Document(page_content="Deep learning applications"),
    Document(page_content="Reinforcement learning strategies"),
    Document(page_content="Natural language processing techniques"),
]

# Rerank documents based on a query using compress_documents (returns top min(5, len(documents)))
# Reranking scores will be added to the metadata of each document under the key "relevance_score"
reranked_docs = reranker.compress_documents(documents, query="AI and deep learning")

print("Compressed documents:")
for doc in reranked_docs:
    print("-" * 80)
    print(f"Content: {doc.page_content}")
    print(f"Relevance score: {doc.metadata.get('relevance_score'):.4f}")

# Or use the rerank method for more control over top_n
results = reranker.rerank(documents, query="machine learning", top_n=2)
print("\nTop 2 reranked results:")
for idx, score, doc in results:
    print(f"  [{idx}] Score: {score:.4f} - {doc.page_content}")
```

```text
Compressed documents:
--------------------------------------------------------------------------------
Content: Deep learning applications
Relevance score: 0.2188
--------------------------------------------------------------------------------
Content: Advanced machine learning techniques
Relevance score: 0.0748
--------------------------------------------------------------------------------
Content: Introduction to neural networks
Relevance score: 0.0079
--------------------------------------------------------------------------------
Content: Natural language processing techniques
Relevance score: 0.0040
--------------------------------------------------------------------------------
Content: Reinforcement learning strategies
Relevance score: 0.0036

Top 2 reranked results:
  [1] Score: 0.4351 - Advanced machine learning techniques
  [3] Score: 0.0342 - Deep learning applications
```

## 存储向量数据的标准表与自定义表 {#standard-tables-vs-custom-tables-with-vector-data}

默认情况下，为嵌入创建的表包含三列：

- `VEC_TEXT` 列，保存文档文本。
- `VEC_META` 列，保存文档元数据。
- `VEC_VECTOR` 列，保存文档文本的嵌入向量。

```python
# Access the vector DB with a new table
db = HanaDB(
    connection=connection, embedding=embeddings, table_name="LANGCHAIN_DEMO_NEW_TABLE"
)

# Delete already existing entries from the table
db.delete(filter={})

# Add a simple document with some metadata
docs = [
    Document(
        page_content="A simple document",
        metadata={"start": 100, "end": 150, "doc_name": "simple.txt"},
    )
]
db.add_documents(docs)
```

查看 LANGCHAIN_DEMO_NEW_TABLE 表中的列。

```python
cur = connection.cursor()
cur.execute(
    "SELECT COLUMN_NAME, DATA_TYPE_NAME FROM SYS.TABLE_COLUMNS WHERE SCHEMA_NAME = CURRENT_SCHEMA AND TABLE_NAME = 'LANGCHAIN_DEMO_NEW_TABLE'"
)
rows = cur.fetchall()
for row in rows:
    print(row)
cur.close()
```

```text
('VEC_META', 'NCLOB')
('VEC_TEXT', 'NCLOB')
('VEC_VECTOR', 'REAL_VECTOR')
```

查看插入的文档在三个列中的值。

HANA 的 DB-API 驱动默认以 fvecs 字节对象输出向量列，因此这里创建辅助函数，将返回值转换为数值列表。

```python
import struct
# Helper function to parse fvecs format for REAL_VECTOR
def parseFvecs(fvecs):
    dim = struct.unpack_from("<I", fvecs, 0)[0]
    return list(struct.unpack_from("<%sf" % str(dim), fvecs, 4))

cur = connection.cursor()
cur.execute(
    "SELECT * FROM LANGCHAIN_DEMO_NEW_TABLE LIMIT 1"
)
rows = cur.fetchall()
print(rows[0][0])  # The text
print(rows[0][1])  # The metadata
embedding = parseFvecs(rows[0][2])
print(len(embedding), embedding[:3] + ['...'] + embedding[-3:])  # The vector
cur.close()
```

```text
A simple document
{"start": 100, "end": 150, "doc_name": "simple.txt"}
768 [-0.01989901065826416, 0.02785174734890461, 0.0020877711940556765, '...', 0.0183248370885849, 0.009469633921980858, 0.04312701150774956]
```

自定义表至少要有三列，语义与标准表一致：

- 类型为 `NCLOB` 或 `NVARCHAR` 的列，保存生成嵌入所用的文本或上下文。
- 类型为 `NCLOB` 或 `NVARCHAR` 的列，保存元数据。
- 类型为 `REAL_VECTOR` 或 `HALF_VECTOR` 的列，保存嵌入向量。

表可以包含其他列。插入新文档时，这些额外的列必须允许 NULL 值。

```python
# Create a new table "MY_OWN_TABLE_ADD" with three "standard" columns and one additional column
my_own_table_name = "MY_OWN_TABLE_ADD"
cur = connection.cursor()
cur.execute(
    (
        f"CREATE TABLE {my_own_table_name} ("
        "SOME_OTHER_COLUMN NVARCHAR(42), "
        "MY_TEXT NVARCHAR(2048), "
        "MY_METADATA NVARCHAR(1024), "
        "MY_VECTOR REAL_VECTOR )"
    )
)

# Create a HanaDB instance with the own table
db = HanaDB(
    connection=connection,
    embedding=embeddings,
    table_name=my_own_table_name,
    content_column="MY_TEXT",
    metadata_column="MY_METADATA",
    vector_column="MY_VECTOR",
)

# Add a simple document with some metadata
docs = [
    Document(
        page_content="Some other text",
        metadata={"start": 400, "end": 450, "doc_name": "other.txt"},
    )
]
db.add_documents(docs)

# Check if data has been inserted into our own table
cur.execute(f"SELECT SOME_OTHER_COLUMN, MY_TEXT, MY_METADATA, TO_NVARCHAR(MY_VECTOR) AS MY_VECTOR FROM {my_own_table_name} LIMIT 1")
rows = cur.fetchall()
print(rows[0][0])  # Value of column "SOME_OTHER_COLUMN". Should be NULL/None
print(rows[0][1])  # The text
print(rows[0][2])  # The metadata
embedding = parseFvecs(rows[0][3])
print(len(embedding), embedding[:3] + ['...'] + embedding[-3:])  # The vector

cur.close()
```

```text
None
Some other text
{"start": 400, "end": 450, "doc_name": "other.txt"}
768 [0.016170687973499298, -0.01129427831619978, -0.0005921399570070207, '...', 0.017849743366241455, 0.0003932560794055462, -0.00045805066474713385]
```

添加另一份文档并在自定义表上执行相似性搜索。

```python
docs = [
    Document(
        page_content="Some more text",
        metadata={"start": 800, "end": 950, "doc_name": "more.txt"},
    )
]
db.add_documents(docs)

query = "What's up?"
docs = db.similarity_search(query, k=2)
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
```

```text
--------------------------------------------------------------------------------
Some more text
--------------------------------------------------------------------------------
Some other text
```

### 使用自定义列优化过滤性能 {#filter-performance-optimization-with-custom-columns}

为支持灵活的元数据值，默认将全部元数据以 JSON 形式保存在元数据列中。如果已知一些元数据的键及值类型，也可以在创建目标表时以这些键为列名添加单独的列，再通过 `specific_metadata_columns` 列表将列名传入 HanaDB 构造函数。插入数据时，匹配这些列名的元数据值会被复制到对应的专用列。在按 `specific_metadata_columns` 列表中的键过滤时，将使用专用列，而不是 JSON 元数据列。

```python
# Create a new table "PERFORMANT_CUSTOMTEXT_FILTER" with three "standard" columns and one additional column
my_own_table_name = "PERFORMANT_CUSTOMTEXT_FILTER"
cur = connection.cursor()
cur.execute(
    (
        f"CREATE TABLE {my_own_table_name} ("
        "CUSTOMTEXT NVARCHAR(500), "
        "MY_TEXT NVARCHAR(2048), "
        "MY_METADATA NVARCHAR(1024), "
        "MY_VECTOR REAL_VECTOR )"
    )
)

# Create a HanaDB instance with the own table
db = HanaDB(
    connection=connection,
    embedding=embeddings,
    table_name=my_own_table_name,
    content_column="MY_TEXT",
    metadata_column="MY_METADATA",
    vector_column="MY_VECTOR",
    specific_metadata_columns=["CUSTOMTEXT"],
)

# Add a simple document with some metadata
docs = [
    Document(
        page_content="Some other text",
        metadata={
            "start": 400,
            "end": 450,
            "doc_name": "other.txt",
            "CUSTOMTEXT": "Filters on this value are very performant",
        },
    )
]
db.add_documents(docs)

# Check if data has been inserted into our own table
cur.execute(f"SELECT * FROM {my_own_table_name} LIMIT 1")
rows = cur.fetchall()
print(
    rows[0][0]
)  # Value of column "CUSTOMTEXT". Should be "Filters on this value are very performant"
print(rows[0][1])  # The text
print(
    rows[0][2]
)  # The metadata without the "CUSTOMTEXT" data, as this is extracted into a separate column
embedding = parseFvecs(rows[0][3])
print(len(embedding), embedding[:3] + ['...'] + embedding[-3:])  # The vector

cur.close()
```

```text
Filters on this value are very performant
Some other text
{"start": 400, "end": 450, "doc_name": "other.txt", "CUSTOMTEXT": "Filters on this value are very performant"}
768 [0.016170687973499298, -0.01129427831619978, -0.0005921399570070207, '...', 0.017849743366241455, 0.0003932560794055462, -0.00045805066474713385]
```

LangChain 接口的其余部分无需感知这些专用列。原来的用法保持不变，但运行效率更高。

```python
docs = [
    Document(
        page_content="Some more text",
        metadata={
            "start": 800,
            "end": 950,
            "doc_name": "more.txt",
            "CUSTOMTEXT": "Another customtext value",
        },
    )
]
db.add_documents(docs)

advanced_filter = {"CUSTOMTEXT": {"$like": "%value%"}}
query = "What's up?"
docs = db.similarity_search(query, k=2, filter=advanced_filter)
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
```

```text
--------------------------------------------------------------------------------
Some more text
--------------------------------------------------------------------------------
Some other text
```

## 简单示例 {#a-simple-example}

加载示例文档 state_of_the_union.txt 并将其分块。


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.document_loaders import TextLoader
from langchain_core.documents import Document
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import CharacterTextSplitter

text_documents = TextLoader(
    "../../how_to/state_of_the_union.txt", encoding="UTF-8"
).load()
text_splitter = CharacterTextSplitter(chunk_size=500, chunk_overlap=0)
text_chunks = text_splitter.split_documents(text_documents)
print(f"Number of document chunks: {len(text_chunks)}")
```

```text
Number of document chunks: 88
```

将已加载的文档块添加到表中。在此示例中，首先删除以前运行可能留在表中的内容。

```python
# Delete already existing documents from the table
db.delete(filter={})

# add the loaded document chunks
db.add_documents(text_chunks)
```

执行查询，在上一步添加的文档块中取出最匹配的两个。
搜索默认使用余弦相似度。

```python
query = "What did the president say about Ketanji Brown Jackson"
docs = db.similarity_search(query, k=2)

for doc in docs:
    print("-" * 80)
    print(doc.page_content)
```

```text
--------------------------------------------------------------------------------
One of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court.

And I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.
--------------------------------------------------------------------------------
As I said last year, especially to our younger transgender Americans, I will always have your back as your President, so you can be yourself and reach your God-given potential.

While it often appears that we never agree, that isn’t true. I signed 80 bipartisan bills into law last year. From preventing government shutdowns to protecting Asian-Americans from still-too-common hate crimes to reforming military justice.
```

使用欧氏距离查询相同内容。结果应与使用余弦相似度时相同。

```python
from langchain_hana.utils import DistanceStrategy

db = HanaDB(
    embedding=embeddings,
    connection=connection,
    distance_strategy=DistanceStrategy.EUCLIDEAN_DISTANCE,
    table_name="STATE_OF_THE_UNION",
)

query = "What did the president say about Ketanji Brown Jackson"
docs = db.similarity_search(query, k=2)
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
```

```text
--------------------------------------------------------------------------------
One of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court.

And I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.
--------------------------------------------------------------------------------
As I said last year, especially to our younger transgender Americans, I will always have your back as your President, so you can be yourself and reach your God-given potential.

While it often appears that we never agree, that isn’t true. I signed 80 bipartisan bills into law last year. From preventing government shutdowns to protecting Asian-Americans from still-too-common hate crimes to reforming military justice.
```

### 最大边际相关性（MMR）搜索 {#maximal-marginal-relevance-search-mmr}

`Maximal marginal relevance`（最大边际相关性）同时优化文档与查询的相似性，以及入选文档之间的多样性。先从数据库检索前 20（fetch_k）项，再由 MMR 算法选出最合适的 2（k）项。

```python
docs = db.max_marginal_relevance_search(query, k=2, fetch_k=20)
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
```

```text
--------------------------------------------------------------------------------
One of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court.

And I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.
--------------------------------------------------------------------------------
Groups of citizens blocking tanks with their bodies. Everyone from students to retirees teachers turned soldiers defending their homeland.

In this struggle as President Zelenskyy said in his speech to the European Parliament “Light will win over darkness.” The Ukrainian Ambassador to the United States is here tonight.

Let each of us here tonight in this Chamber send an unmistakable signal to Ukraine and to the world.
```

### 创建 HNSW 向量索引 {#creating-an-hnsw-vector-index}

向量索引可显著加快前 k 个最近邻向量的查询。可以使用 `create_hnsw_index` 函数创建分层可导航小世界（HNSW）向量索引。

```python
# HanaDB instance uses cosine similarity as default:
db_cosine = HanaDB(
    embedding=embeddings, connection=connection, table_name="STATE_OF_THE_UNION"
)

# Attempting to create the HNSW index with default parameters
db_cosine.create_hnsw_index()  # If no other parameters are specified, the default values will be used
# Default values: m=64, ef_construction=128, ef_search=200
# The default index name will be: STATE_OF_THE_UNION_COSINE_idx


# Creating a HanaDB instance with L2 distance as the similarity function and defined values
db_l2 = HanaDB(
    embedding=embeddings,
    connection=connection,
    table_name="STATE_OF_THE_UNION",
    distance_strategy=DistanceStrategy.EUCLIDEAN_DISTANCE,  # Specify L2 distance
)

# This will create an index based on L2 distance strategy.
db_l2.create_hnsw_index(
    index_name="STATE_OF_THE_UNION_L2_index",
    m=100,  # Max number of neighbors per graph node (valid range: 4 to 1000)
    ef_construction=200,  # Max number of candidates during graph construction (valid range: 1 to 100000)
    ef_search=500,  # Min number of candidates during the search (valid range: 1 to 100000)
)

# Use L2 index to perform MMR
docs = db_l2.max_marginal_relevance_search(query, k=2, fetch_k=20)
for doc in docs:
    print("-" * 80)
    print(doc.page_content)
```

```text
--------------------------------------------------------------------------------
One of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court.

And I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.
--------------------------------------------------------------------------------
Groups of citizens blocking tanks with their bodies. Everyone from students to retirees teachers turned soldiers defending their homeland.

In this struggle as President Zelenskyy said in his speech to the European Parliament “Light will win over darkness.” The Ukrainian Ambassador to the United States is here tonight.

Let each of us here tonight in this Chamber send an unmistakable signal to Ukraine and to the world.
```

**要点：**

- **相似度函数**：索引默认使用**余弦相似度**。如果要使用不同的函数，例如 `L2` 距离，需要在初始化 `HanaDB` 实例时指定。
- **默认参数**：在 `create_hnsw_index` 函数中，如果未自定义 `m`、`ef_construction`、`ef_search` 等参数，将自动使用默认值，例如 `m=64`、`ef_construction=128`、`ef_search=200`。这些值让用户无需手动干预，就能创建具有合理性能的索引。
