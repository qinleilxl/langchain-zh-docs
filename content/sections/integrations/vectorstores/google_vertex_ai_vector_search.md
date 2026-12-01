---
title: "Vector Search on Gemini Enterprise Agent Platform integration"
titleZh: "Gemini Enterprise Agent Platform 向量搜索集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_vertex_ai_vector_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Gemini Enterprise Agent Platform 的向量搜索服务。"
integration:
  name: Vector Search on Gemini Enterprise Agent Platform
  pypi: langchain-google-vertexai
---

# Gemini Enterprise Agent Platform 向量搜索集成

本文介绍如何在 LangChain 中将 Gemini Enterprise Agent Platform 的向量搜索服务用作向量存储。

## 概述 {#overview}

[Gemini Enterprise Agent Platform 向量搜索](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search/overview) 是可大规模部署、低延迟的全托管相似向量搜索服务。它基于 Google ScaNN（Scalable Nearest Neighbors，可扩展最近邻）技术，支持精确最近邻和近似最近邻（ANN）搜索。

Gemini Enterprise Agent Platform 向量搜索提供两个版本：

- **[向量搜索 2.0](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/overview)**：通过集合存储数据对象，在同一个对象中保存向量、元数据和内容。数据模型统一，操作更简单快捷。
- **[向量搜索 1.0](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search/overview)**：将索引部署到端点，并在 Google Cloud Storage 或 Datastore 中单独保存文档。

根据使用的版本选择下面的相应章节：
- [向量搜索 2.0](#vector-search-2-0)：使用集合时选择此版本。
- [向量搜索 1.0](#vector-search-1-0)：使用索引和端点时选择此版本。

要将 Gemini Enterprise Agent Platform 向量搜索从 1.0 迁移到 2.0，请参阅[迁移指南](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/migration-from-vs-1_0)。

## 安装 {#installation}

安装 LangChain 的 Gemini Enterprise Agent Platform 集成：

```bash
pip install -U langchain-google-vertexai
```

---

## 向量搜索 2.0 {#vector-search-2-0}

向量搜索 2.0 将数据对象保存在集合中。每个数据对象都在统一结构中包含向量、元数据和内容。

## 前提条件 {#prerequisites}

- 一个已启用 Gemini Enterprise Agent Platform API 和向量搜索 API 的 Google Cloud 项目。

```bash
gcloud services enable vectorsearch.googleapis.com aiplatform.googleapis.com --project "{PROJECT_ID}"
```

- 已创建向量搜索集合，参阅[创建集合](#creating-a-collection-v2)。
- 适当的 IAM 权限（`Vertex AI User` 角色或等效角色）。

## 创建集合（V2） {#creating-a-collection-v2}

使用向量搜索 2.0 前，先创建集合。以下演示如何创建与 LangChain 兼容的集合：

```python
from google.cloud import vectorsearch_v1beta

# Configuration
PROJECT_ID = "your-project-id"
LOCATION = "us-central1"
COLLECTION_ID = "langchain-test-collection"

# Create the Vector Search service client
vector_search_service_client = vectorsearch_v1beta.VectorSearchServiceClient()

# Create the collection with schema compatible with LangChain
# IMPORTANT: To enable filtering, you must define filterable fields in data_schema.properties
request = vectorsearch_v1beta.CreateCollectionRequest(
    parent=f"projects/{PROJECT_ID}/locations/{LOCATION}",
    collection_id=COLLECTION_ID,
    collection={
        "display_name": "LangChain Test Collection",
        "description": "Collection for testing LangChain VectorSearchVectorStore with filtering",
        "data_schema": {
            "type": "object",
            "properties": {
                # Define fields you want to filter on
                "source": {"type": "string"},
                "category": {"type": "string"},
                "page": {"type": "number"},
                # Add more fields as needed for your specific use case
            },
        },
        "vector_schema": {
            # Vector field must be named "embedding" to match LangChain's default
            "embedding": {
                "dense_vector": {
                    "dimensions": 768  # For text-embedding-005
                }
            },
        },
    },
)

print(f"Creating collection: {COLLECTION_ID}")
operation = vector_search_service_client.create_collection(request=request)
print(f"Operation started: {operation.operation.name}")
print("Waiting for operation to complete...")

result = operation.result()
print(f"Collection created successfully!")
print(f"Resource name: {result.name}")
```

**重要说明：**
- 向量字段必须命名为 `"embedding"`，以匹配 LangChain 的默认设置，或者显式使用 `vector_field_name` 参数。
- V2 只支持对 `data_schema.properties` 中定义的字段进行过滤。
- 维度应与嵌入模型匹配，例如 text-embedding-005 为 768 维。

## 初始化 {#initialization}

```python
from langchain_google_vertexai import VectorSearchVectorStore, VertexAIEmbeddings

# Initialize embeddings
embeddings = VertexAIEmbeddings(model_name="text-embedding-005")

# Create vector store from a Collection
# Use the same PROJECT_ID, LOCATION, and COLLECTION_ID from collection creation
vector_store = VectorSearchVectorStore.from_components(
    project_id=PROJECT_ID,
    region=LOCATION,
    collection_id=COLLECTION_ID,
    embedding=embeddings,
    api_version="v2",
)
```

**关键参数：**
- `collection_id`：向量搜索集合 ID（必填）。
- `api_version`：必须设为 `"v2"`（必填）。
- `project_id`：GCP 项目 ID（必填）。
- `region`：集合所在的 GCP 区域（必填）。
- `vector_field_name`：集合架构中的向量字段名称，默认为 `"embedding"`。

## 添加文档 {#adding-documents}

```python
from langchain_core.documents import Document

# Create documents
docs = [
    Document(
        page_content="Gemini Enterprise Agent Platform is a managed machine learning platform",
        metadata={"source": "docs", "category": "AI"}
    ),
    Document(
        page_content="LangChain integrates with Vector Search on Gemini Enterprise Agent Platform",
        metadata={"source": "blog", "category": "integration"}
    ),
]

# Add documents to vector store
ids = vector_store.add_documents(docs)
print(f"Added documents with IDs: {ids}")
```

### 添加文本 {#adding-texts}

```python
texts = [
    "Gemini Enterprise Agent Platform provides scalable ML infrastructure",
    "Vector Search enables similarity search at scale",
]

metadatas = [
    {"source": "website", "page": 1},
    {"source": "website", "page": 2},
]

ids = vector_store.add_texts(texts=texts, metadatas=metadatas)
```

## 搜索 {#searching}

### 基本相似性搜索 {#basic-similarity-search}

```python
# Basic similarity search
query = "What is Gemini Enterprise Agent Platform?"
results = vector_store.similarity_search(query, k=5)

for doc in results:
    print(f"Content: {doc.page_content}")
    print(f"Metadata: {doc.metadata}\n")
```

### 带分数的相似性搜索 {#similarity-search-with-scores}

```python
# Get similarity scores along with documents
results_with_scores = vector_store.similarity_search_with_score(
    "What is Gemini Enterprise Agent Platform?",
    k=5
)

for doc, score in results_with_scores:
    print(f"Score: {score}")
    print(f"Content: {doc.page_content}")
    print(f"Metadata: {doc.metadata}\n")
```

### 按向量搜索 {#search-by-vector}

```python
# Search using a pre-computed embedding
embedding = embeddings.embed_query("Feature Store on Gemini Enterprise Agent Platform")

results = vector_store.similarity_search_by_vector_with_score(embedding, k=5)

for doc, score in results:
    print(f"Score: {score}")
    print(f"Content: {doc.page_content}\n")
```

## 过滤 {#filtering}

向量搜索 2.0 使用基于字典的查询语法过滤数据对象：

```python
# Simple equality filter
results = vector_store.similarity_search(
    "AI features",
    k=5,
    filter={"source": {"$eq": "docs"}}
)

# Comparison operators
results = vector_store.similarity_search(
    "recent pages",
    k=5,
    filter={"page": {"$gte": 10}}
)

# Logical AND
results = vector_store.similarity_search(
    "AI documentation",
    k=5,
    filter={
        "$and": [
            {"source": {"$eq": "docs"}},
            {"category": {"$eq": "AI"}}
        ]
    }
)

# Logical OR
results = vector_store.similarity_search(
    "documentation",
    k=5,
    filter={
        "$or": [
            {"source": {"$eq": "docs"}},
            {"source": {"$eq": "blog"}}
        ]
    }
)

# Less than
results = vector_store.similarity_search(
    "early pages",
    k=5,
    filter={"page": {"$lt": 5}}
)
```

**支持的运算符：**
- `$eq`：等于。
- `$ne`：不等于。
- `$lt`：小于。
- `$lte`：小于或等于。
- `$gt`：大于。
- `$gte`：大于或等于。
- `$and`：逻辑与（AND）。
- `$or`：逻辑或（OR）。
- `$not`：逻辑非（NOT）。

更多信息请参阅[向量搜索 2.0 查询文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/query-search/query)。

## 删除操作 {#delete-operations}

### 按 ID 删除 {#delete-by-ids}

```python
# Delete specific documents by ID
ids_to_delete = ["id1", "id2", "id3"]
vector_store.delete(ids=ids_to_delete)
```

### 按元数据过滤条件删除 {#delete-by-metadata-filter}

**注意**：当前的 V2 API 对按元数据过滤条件删除有限制。建议按以下方式操作：
1. 用带过滤条件的 `similarity_search` 获取文档 ID。
2. 根据 ID 删除。

```python
# Recommended: Search first, then delete by IDs
results = vector_store.similarity_search(
    "query",  # Use a broad query
    k=1000,   # Get more results
    filter={"source": {"$eq": "old_docs"}}
)
ids_to_delete = [doc.metadata.get("id") for doc in results if "id" in doc.metadata]
vector_store.delete(ids=ids_to_delete)
```

如果你的环境支持直接按元数据删除，也可使用以下方式：

```python
# Direct deletion by metadata (may have limitations)
try:
    vector_store.delete(metadata={"source": {"$eq": "old_docs"}})
except Exception as e:
    # Fall back to search-then-delete approach
    print(f"Direct deletion failed: {e}")
```

## 高级功能 {#advanced-features}

向量搜索 2.0 提供多种超越传统稠密向量搜索的高级功能。

### 语义搜索 {#semantic-search}

语义搜索使用 Gemini Enterprise Agent Platform 的模型自动根据查询文本生成嵌入。集合必须在向量架构中配置 `vertex_embedding_config`。

```python
# Semantic search with auto-generated embeddings
results = vector_store.semantic_search(
    query="Tell me about animals",
    k=5,
    search_field="embedding",  # Vector field with auto-embedding config
    task_type="RETRIEVAL_QUERY",  # Optimizes embeddings for search queries
    filter={"category": {"$eq": "wildlife"}}  # Optional filtering
)

for doc in results:
    print(f"Content: {doc.page_content}")
    print(f"Metadata: {doc.metadata}\n")
```

**任务类型：**
- `RETRIEVAL_QUERY`：用于搜索查询（默认）。
- `RETRIEVAL_DOCUMENT`：用于文档索引。
- `SEMANTIC_SIMILARITY`：用于语义相似性任务。
- `CLASSIFICATION`：用于分类任务。
- `CLUSTERING`：用于聚类任务。

### 文本搜索 {#text-search}

文本搜索在数据字段上进行关键词或全文匹配，不使用嵌入。

```python
# Keyword search on data fields
results = vector_store.text_search(
    query="Python programming",
    k=10,
    data_field_names=["page_content", "title"]  # Fields to search in
)

for doc in results:
    print(f"Content: {doc.page_content}\n")
```


> [!NOTE]
>
> 文本搜索不支持过滤。如果需要过滤，请使用 `semantic_search()` 或 `similarity_search()`。


### 混合搜索 {#hybrid-search}

混合搜索使用倒数排名融合（RRF）结合语义搜索（自动生成嵌入）与文本搜索（关键词匹配），以优化结果排名。

```python
# Hybrid search: semantic understanding + keyword matching
results = vector_store.hybrid_search(
    query="Men's outfit for beach",
    k=10,
    search_field="embedding",  # Vector field with auto-embedding config
    data_field_names=["page_content"],  # Fields for text search
    task_type="RETRIEVAL_QUERY",
    filter={"price": {"$lt": 100}},  # Optional filter for semantic search
    semantic_weight=1.0,  # Weight for semantic results
    text_weight=1.0  # Weight for keyword results
)

for doc in results:
    print(f"Content: {doc.page_content}\n")
```

**权重参数：**
- 提高 `semantic_weight`：优先考虑语义匹配。
- 提高 `text_weight`：优先考虑关键词的精确匹配。
- 权重相同（默认）：平衡两种结果。

在语义搜索和文本搜索中都排名靠前的商品，会出现在合并结果的最前面。

更多信息请参阅[向量搜索 2.0 文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/overview)。

### 自定义向量字段名 {#custom-vector-field-names}

如果集合架构使用自定义的向量字段名：

```python
vector_store = VectorSearchVectorStore.from_components(
    project_id="your-project-id",
    region="us-central1",
    collection_id="your-collection-id",
    embedding=embeddings,
    api_version="v2",
    vector_field_name="custom_embedding_field",  # Match your schema
)
```

## 更多资源 {#additional-resources}

- [向量搜索 2.0 概述](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/overview)
- [向量搜索 2.0 集合](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/collections/collections)
- [向量搜索 2.0 数据对象](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/data-objects/data-objects)
- [向量搜索 2.0 搜索指南](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/query-search/search)
- [向量搜索 2.0 查询指南](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/query-search/query)
- [向量搜索 2.0 迁移指南](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search-2/migration-from-vs-1_0)

---

## 向量搜索 1.0 {#vector-search-1-0}

本笔记本介绍 `Google Cloud Vector Search on Gemini Enterprise Agent Platform` 向量数据库的相关功能。

> [Gemini Enterprise Agent Platform 向量搜索](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search/overview) 原名 Vertex AI Matching Engine，提供高规模、低延迟的向量数据库。这类向量数据库通常称为向量相似性匹配服务或近似最近邻（ANN）服务。

**注意**：LangChain API 要求已有端点和部署完成的索引。创建索引最多可能需要一小时。

> 创建索引的步骤请参阅[创建索引并部署到端点](#create-index-and-deploy-it-to-an-endpoint)。
如果已有部署好的索引，请跳至[从文本创建向量存储](#create-vector-store-from-texts)。

## 创建索引并部署到端点 {#create-index-and-deploy-it-to-an-endpoint}

- 本节演示如何创建新索引并将其部署到端点。

```python
# TODO : Set values as per your requirements
# Project and Storage Constants
PROJECT_ID = "<my_project_id>"
REGION = "<my_region>"
BUCKET = "<my_gcs_bucket>"
BUCKET_URI = f"gs://{BUCKET}"

# The number of dimensions for the textembedding-gecko@003 is 768
# If other embedder is used, the dimensions would probably need to change.
DIMENSIONS = 768

# Index Constants
DISPLAY_NAME = "<my_matching_engine_index_id>"
DEPLOYED_INDEX_ID = "<my_matching_engine_endpoint_id>"
```

```python
# Create a bucket.
! gsutil mb -l $REGION -p $PROJECT_ID $BUCKET_URI
```

### 将 `VertexAIEmbeddings` 用作嵌入模型 {#use-vertexaiembeddings-as-the-embeddings-model}

```python
from google.cloud import aiplatform
from langchain_google_vertexai import VertexAIEmbeddings
```

```python
aiplatform.init(project=PROJECT_ID, location=REGION, staging_bucket=BUCKET_URI)
```

```python
embedding_model = VertexAIEmbeddings(model_name="text-embedding-005")
```

### 创建空索引 {#create-an-empty-index}

**注意：**创建索引时，应将 index_update_method 指定为 BATCH_UPDATE 或 STREAM_UPDATE。
> 批量索引适合定期集中更新索引的场景，数据可以先积累一段时间，再按周或按月处理。流式索引适合在向数据存储添加数据时同步更新索引，例如书店希望新书入库后尽快显示在网上。两种方式的配置和要求不同，请按场景选择。

配置索引的更多信息请参阅[官方文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search/create-manage-index#create-index-batch)。

```python
# NOTE : This operation can take upto 30 seconds
my_index = aiplatform.MatchingEngineIndex.create_tree_ah_index(
    display_name=DISPLAY_NAME,
    dimensions=DIMENSIONS,
    approximate_neighbors_count=150,
    distance_measure_type="DOT_PRODUCT_DISTANCE",
    index_update_method="STREAM_UPDATE",  # allowed values BATCH_UPDATE , STREAM_UPDATE
)
```

### 创建端点 {#create-an-endpoint}

```python
# Create an endpoint
my_index_endpoint = aiplatform.MatchingEngineIndexEndpoint.create(
    display_name=f"{DISPLAY_NAME}-endpoint", public_endpoint_enabled=True
)
```

### 将索引部署到端点 {#deploy-index-to-the-endpoint}

```python
# NOTE : This operation can take upto 20 minutes
my_index_endpoint = my_index_endpoint.deploy_index(
    index=my_index, deployed_index_id=DEPLOYED_INDEX_ID
)

my_index_endpoint.deployed_indexes
```

## 从文本创建向量存储 {#create-vector-store-from-texts}

注意：如果已经有索引和端点，可以使用下面的代码加载。

```python
# TODO : replace 1234567890123456789 with your actual index ID
my_index = aiplatform.MatchingEngineIndex("1234567890123456789")

# TODO : replace 1234567890123456789 with your actual endpoint ID
my_index_endpoint = aiplatform.MatchingEngineIndexEndpoint("1234567890123456789")
```

```python
from langchain_google_vertexai import (
    VectorSearchVectorStore,
    VectorSearchVectorStoreDatastore,
)
```

[Gemini Enterprise Agent Platform 向量搜索架构图（查看官方原文）](https://docs.langchain.com/oss/python/integrations/vectorstores/google_vertex_ai_vector_search)

### 创建不带过滤条件的简单向量存储 {#create-simple-vectorstore--without-filters}

```python
# Input texts
texts = [
    "The cat sat on",
    "the mat.",
    "I like to",
    "eat pizza for",
    "dinner.",
    "The sun sets",
    "in the west.",
]

# Create a Vector Store
vector_store = VectorSearchVectorStore.from_components(
    project_id=PROJECT_ID,
    region=REGION,
    gcs_bucket_name=BUCKET,
    index_id=my_index.name,
    endpoint_id=my_index_endpoint.name,
    embedding=embedding_model,
    stream_update=True,
)

# Add vectors and mapped text chunks to your vector store
vector_store.add_texts(texts=texts)
```

### 可选：生成向量并将文本块存入 Datastore {#optional--you-can-also-create-vector-and-store-chunks-in-a-datastore}

```python
# NOTE : This operation can take upto 20 mins
vector_store = VectorSearchVectorStoreDatastore.from_components(
    project_id=PROJECT_ID,
    region=REGION,
    index_id=my_index.name,
    endpoint_id=my_index_endpoint.name,
    embedding=embedding_model,
    stream_update=True,
)

vector_store.add_texts(texts=texts, is_complete_overwrite=True)
```

```python
# Try running a simialarity search
vector_store.similarity_search("pizza")
```

### 创建支持按元数据过滤的向量存储 {#create-vectorstore-with-metadata-filters}

```python
# Input text with metadata
record_data = [
    {
        "description": "A versatile pair of dark-wash denim jeans."
        "Made from durable cotton with a classic straight-leg cut, these jeans"
        " transition easily from casual days to dressier occasions.",
        "price": 65.00,
        "color": "blue",
        "season": ["fall", "winter", "spring"],
    },
    {
        "description": "A lightweight linen button-down shirt in a crisp white."
        " Perfect for keeping cool with breathable fabric and a relaxed fit.",
        "price": 34.99,
        "color": "white",
        "season": ["summer", "spring"],
    },
    {
        "description": "A soft, chunky knit sweater in a vibrant forest green. "
        "The oversized fit and cozy wool blend make this ideal for staying warm "
        "when the temperature drops.",
        "price": 89.99,
        "color": "green",
        "season": ["fall", "winter"],
    },
    {
        "description": "A classic crewneck t-shirt in a soft, heathered blue. "
        "Made from comfortable cotton jersey, this t-shirt is a wardrobe essential "
        "that works for every season.",
        "price": 19.99,
        "color": "blue",
        "season": ["fall", "winter", "summer", "spring"],
    },
    {
        "description": "A flowing midi-skirt in a delicate floral print. "
        "Lightweight and airy, this skirt adds a touch of feminine style "
        "to warmer days.",
        "price": 45.00,
        "color": "white",
        "season": ["spring", "summer"],
    },
]
```

```python
# Parse and prepare input data

texts = []
metadatas = []
for record in record_data:
    record = record.copy()
    page_content = record.pop("description")
    texts.append(page_content)
    if isinstance(page_content, str):
        metadata = {**record}
        metadatas.append(metadata)
```

```python
# Inspect metadatas
metadatas
```

```python
# NOTE : This operation can take more than 20 mins
vector_store = VectorSearchVectorStore.from_components(
    project_id=PROJECT_ID,
    region=REGION,
    gcs_bucket_name=BUCKET,
    index_id=my_index.name,
    endpoint_id=my_index_endpoint.name,
    embedding=embedding_model,
)

vector_store.add_texts(texts=texts, metadatas=metadatas, is_complete_overwrite=True)
```

```python
from google.cloud.aiplatform.matching_engine.matching_engine_index_endpoint import (
    Namespace,
    NumericNamespace,
)
```

```python
# Try running a simple similarity search

# Below code should return 5 results
vector_store.similarity_search("shirt", k=5)
```

```python
# Try running a similarity search with text filter
filters = [Namespace(name="season", allow_tokens=["spring"])]

# Below code should return 4 results now
vector_store.similarity_search("shirt", k=5, filter=filters)
```

```python
# Try running a similarity search with combination of text and numeric filter
filters = [Namespace(name="season", allow_tokens=["spring"])]
numeric_filters = [NumericNamespace(name="price", value_float=40.0, op="LESS")]

# Below code should return 2 results now
vector_store.similarity_search(
    "shirt", k=5, filter=filters, numeric_filter=numeric_filters
)
```

### 将向量存储用作检索器 {#use-vector-store-as-retriever}

```python
# Initialize the vectore_store as retriever
retriever = vector_store.as_retriever()
```

```python
# perform simple similarity search on retriever
retriever.invoke("What are my options in breathable fabric?")
```

```python
# Try running a similarity search with text filter
filters = [Namespace(name="season", allow_tokens=["spring"])]

retriever.search_kwargs = {"filter": filters}

# perform similarity search with filters on retriever
retriever.invoke("What are my options in breathable fabric?")
```

```python
# Try running a similarity search with combination of text and numeric filter
filters = [Namespace(name="season", allow_tokens=["spring"])]
numeric_filters = [NumericNamespace(name="price", value_float=40.0, op="LESS")]


retriever.search_kwargs = {"filter": filters, "numeric_filter": numeric_filters}

retriever.invoke("What are my options in breathable fabric?")
```

### 在问答链中使用带过滤条件的检索器 {#use-filters-with-retriever-in-question-answering-chains}

```python
from langchain_google_vertexai import VertexAI

llm = VertexAI(model_name="gemini-4-hydrogen")
```

```python
from langchain_classic.chains import RetrievalQA

filters = [Namespace(name="season", allow_tokens=["spring"])]
numeric_filters = [NumericNamespace(name="price", value_float=40.0, op="LESS")]

retriever.search_kwargs = {"k": 2, "filter": filters, "numeric_filter": numeric_filters}

retrieval_qa = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=retriever,
    return_source_documents=True,
)

question = "What are my options in breathable fabric?"
response = retrieval_qa({"query": question})
print(f"{response['result']}")
print("REFERENCES")
print(f"{response['source_documents']}")
```

## 读取 PDF、分块、向量化并建立索引 {#read--chunk--vectorise-and-index-pdfs}

```python
!pip install pypdf
```


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
```

```python
loader = PyPDFLoader("https://arxiv.org/pdf/1706.03762.pdf")
pages = loader.load()
```

```python
text_splitter = RecursiveCharacterTextSplitter(
    # Set a really small chunk size, just to show.
    chunk_size=1000,
    chunk_overlap=20,
    length_function=len,
    is_separator_regex=False,
)
doc_splits = text_splitter.split_documents(pages)
```

```python
texts = [doc.page_content for doc in doc_splits]
metadatas = [doc.metadata for doc in doc_splits]
```

```python
texts[0]
```

```python
# Inspect Metadata of 1st page
metadatas[0]
```

```python
vector_store = VectorSearchVectorStore.from_components(
    project_id=PROJECT_ID,
    region=REGION,
    gcs_bucket_name=BUCKET,
    index_id=my_index.name,
    endpoint_id=my_index_endpoint.name,
    embedding=embedding_model,
)

vector_store.add_texts(texts=texts, metadatas=metadatas, is_complete_overwrite=True)
```

```python
vector_store = VectorSearchVectorStore.from_components(
    project_id=PROJECT_ID,
    region=REGION,
    gcs_bucket_name=BUCKET,
    index_id=my_index.name,
    endpoint_id=my_index_endpoint.name,
    embedding=embedding_model,
)
```

## 混合搜索 {#hybrid-search-2}

向量搜索支持混合搜索。它是信息检索（IR）中常用的架构，将语义搜索和关键词搜索（也称为基于令牌的搜索）结合，发挥两种方式的优势来提高搜索质量。
更多信息请参阅 [Gemini Enterprise Agent Platform 混合搜索文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search/about-hybrid-search)。

要使用混合搜索，需要在向量搜索集成以外训练稀疏嵌入向量化器，并在外部处理嵌入。
例如，可使用 scikit-learn 的 TfidfVectorizer，也可采用 BM25 等其他技术。

```python
# Define some sample data
texts = [
    "The cat sat on",
    "the mat.",
    "I like to",
    "eat pizza for",
    "dinner.",
    "The sun sets",
    "in the west.",
]

# optional IDs
ids = ["i_" + str(i + 1) for i in range(len(texts))]

# optional metadata
metadatas = [{"my_metadata": i} for i in range(len(texts))]
```

```python
from sklearn.feature_extraction.text import TfidfVectorizer

# Fit the TFIDF Vectorizer (This is usually done on a very large corpus of data to make sure that word statistics generalize well on new data)
vectorizer = TfidfVectorizer()
vectorizer.fit(texts)
```

```python
# Utility function to transform text into a TF-IDF Sparse Vector
def get_sparse_embedding(tfidf_vectorizer, text):
    tfidf_vector = tfidf_vectorizer.transform([text])
    values = []
    dims = []
    for i, tfidf_value in enumerate(tfidf_vector.data):
        values.append(float(tfidf_value))
        dims.append(int(tfidf_vector.indices[i]))
    return {"values": values, "dimensions": dims}
```

```python
# semantic (dense) embeddings
embeddings = embedding_model.embed_documents(texts)
# tfidf (sparse) embeddings
sparse_embeddings = [get_sparse_embedding(vectorizer, x) for x in texts]
```

```python
sparse_embeddings[0]
```

```python
# Add the dense and sparse embeddings in Vector Search

vector_store.add_texts_with_embeddings(
    texts=texts,
    embeddings=embeddings,
    sparse_embeddings=sparse_embeddings,
    ids=ids,
    metadatas=metadatas,
)
```

```python
# Run hybrid search
query = "the cat"
embedding = embedding_model.embed_query(query)
sparse_embedding = get_sparse_embedding(vectorizer, query)

vector_store.similarity_search_by_vector_with_score(
    embedding=embedding,
    sparse_embedding=sparse_embedding,
    k=5,
    rrf_ranking_alpha=0.7,  # 0.7 weight to dense and 0.3 weight to sparse
)
```
