---
title: "MongoDB Atlas Integration"
titleZh: "MongoDB Atlas 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/mongodb_atlas"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MongoDB Atlas 向量存储。"
integration:
  name: MongoDBAtlasVectorSearch
  pypi: langchain-mongodb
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

# MongoDB Atlas 向量存储集成

本笔记本介绍如何在 LangChain 中使用 MongoDB Vector Search，并演示如何通过 MongoDB Atlas 的嵌入和重排序 API 使用 Voyage AI 的先进嵌入模型和重排序模型。

> [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) 是在 AWS、Azure 和 GCP 上提供的完全托管云数据库，原生支持在 MongoDB 文档数据上执行向量搜索、全文搜索（BM25）和混合搜索。

> [MongoDB Vector Search](https://www.mongodb.com/products/platform/atlas-vector-search) 可将嵌入存入 MongoDB 文档、创建向量搜索索引，并使用近似最近邻算法（`Hierarchical Navigable Small Worlds`，分层可导航小世界）执行 KNN 搜索。它使用 [$vectorSearch MQL 阶段](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/)。

> [MongoDB Atlas 嵌入和重排序 API](https://www.mongodb.com/docs/atlas/atlas-vector-search/ai-integrations/langchain/) 让你能够通过 MongoDB Atlas 使用 Voyage AI 模型。

注意：`MongoDBAtlasVectorSearch` 接口也与 MongoDB 社区版的 MongoDB Vector Search 兼容。

## 配置 {#setup}

使用 MongoDB Atlas 前，必须先部署集群。可以先[免费注册 Atlas](https://www.mongodb.com/cloud/atlas/register)。

要使用 Voyage AI 嵌入和重排序模型，需先创建模型 API 密钥。[生成 API 密钥](https://www.mongodb.com/docs/voyageai/management/api-keys/?llm-provider=anthropic#std-label-voyage-manage-api-keys)后，即可在最新模型上使用 2 亿个免费令牌。

请先安装下列库，以便运行本笔记本。


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
!pip install -qU langchain-mongodb langchain-voyageai langchain-community
```

将下方代码单元格中的占位值替换为你的 Atlas 集群连接字符串和模型 API 密钥。

```python
import os
from pymongo import MongoClient
from langchain_mongodb import MongoDBAtlasVectorSearch
from langchain_mongodb.retrievers import MongoDBAtlasHybridSearchRetriever
from langchain_voyageai import VoyageAIEmbeddings, VoyageAIRerank
from langchain_community.document_loaders import WikipediaLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

# Setup credentials
MONGODB_ATLAS_URI = "YOUR_ATLAS_CONNECTION_STRING_HERE"
MONGODB_ATLAS_MODEL_API_KEY = "YOUR_ATLAS_MODEL_API_KEY"
os.environ["VOYAGE_API_KEY"] = MONGODB_ATLAS_MODEL_API_KEY

client = MongoClient(MONGODB_ATLAS_URI)
db_name = "langchain_db"
collection_name = "vector_store_example"
atlas_collection = client[db_name][collection_name]
vector_index_name = "vector_index"
```

## 插入数据 {#insert-data}
这里载入文档，通过 Atlas 托管的 Voyage AI 模型生成嵌入，并以编程方式创建向量搜索索引。

```python
# Load sample data
loader = WikipediaLoader(query="MongoDB", load_max_docs=2)
data = loader.load()
text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
docs = text_splitter.split_documents(data)

# Initialize Embeddings (Voyage AI hosted on Atlas)
embeddings = VoyageAIEmbeddings(model="voyage-4-lite")

# Initialize Vector Store
vector_store = MongoDBAtlasVectorSearch(
    collection=atlas_collection,
    embedding=embeddings,
    index_name=vector_index_name
)
```

## 创建向量索引 {#create-vector-index}

```python
# Create the vector search index with specific filters for optimized metadata searching
vector_store.create_vector_search_index(
    dimensions=1024,
    wait_until_complete=45 # waits 45 seconds for index readiness
)
```

[可选] 除了上面的 `vector_store.create_vector_search_index` 命令，也可在 Atlas 界面中使用以下索引定义创建向量搜索索引：

```json  theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "fields":[
    {
      "type": "vector",
      "path": "embedding",
      "numDimensions": 1024,
      "similarity": "cosine"
    }
  ]
}
```

```python
# Ingest documents
vector_store.add_documents(docs)
```

## 查询向量存储 {#query-vector-store}

### 语义搜索 {#semantic-search}
按语义相似性找到最相关的文档。

```python
query = "What is MongoDB Atlas?"
results = vector_store.similarity_search(query, k=3)

for doc in results:
    print(f"* {doc.page_content[:100]}...")
```

### 带分数的语义搜索 {#semantic-search-with-score}

检索文档并返回相应的相关性分数。

```python
results_with_score = vector_store.similarity_search_with_score(query, k=3)

for doc, score in results_with_score:
    print(f"Score: {score:.4f} | Content: {doc.page_content[:80]}...")
```

### 带过滤条件的语义搜索 {#semantic-search-with-filtering}

首先更新向量搜索索引，指定用于过滤的字段。

```python
# Create the vector search index with specific filters for optimized metadata searching
vector_store.create_vector_search_index(
    dimensions=1024,
    wait_until_complete=60,
    update=True,
    filters=["source"]
)
```

用元数据条件缩小结果范围。注意，Atlas Vector Search 要求使用 `$eq` 等显式运算符。

```python
# Use a source known to exist in our loaded docs
sample_source = "https://en.wikipedia.org/wiki/MongoDB"

filtered_results = vector_store.similarity_search(
    query,
    k=3,
    pre_filter={"source": {"$eq": sample_source}}
)

print(f"Retrieved {len(filtered_results)} documents matching source: {sample_source}")
```

### 混合搜索 {#hybrid-search}

使用倒数排名融合（RRF）将向量搜索与全文搜索（关键词）结合。

```python
from langchain_mongodb.index import create_fulltext_search_index

# Use helper method to create the search index
create_fulltext_search_index(
   collection = atlas_collection,
    wait_until_complete=60,
   field = "text",
   index_name = "search_index"
)
```

```python
# Requires a standard Search Index named 'default' on the collection
retriever = MongoDBAtlasHybridSearchRetriever(
    vectorstore=vector_store,
    search_index_name="search_index",
    fulltext_penalty = 50,
    vector_penalty = 50,
    top_k=5
)

hybrid_docs = retriever.invoke("database-as-a-service")
for doc in hybrid_docs:
   print("Title: " + doc.metadata["title"])
   print("Plot: " + doc.page_content)
   print("Search score: {}".format(doc.metadata["fulltext_score"]))
   print("Vector Search score: {}".format(doc.metadata["vector_score"]))
   print("Total score: {}\n".format(doc.metadata["fulltext_score"] + doc.metadata["vector_score"]))
```

### 向量搜索与重排序 {#vector-search-and-reranking}

分两步完成：先广泛召回，再进行高精度重排序，以提高检索结果的相关性。

```python
from langchain_classic.retrievers.contextual_compression import ContextualCompressionRetriever

# 1. Define the base retriever to fetch a broad pool
base_retriever = vector_store.as_retriever(search_kwargs={"k": 20})

# 2. Initialize the Atlas-hosted Voyage AI Reranker
reranker = VoyageAIRerank(model="rerank-2.5-lite", top_k=3)

# 3. Create the Compression Retriever
compression_retriever = ContextualCompressionRetriever(
    base_compressor=reranker,
    base_retriever=base_retriever
)

print("--- Reranked Results ---")
final_docs = compression_retriever.invoke("Explain how MongoDB stores vectors")
for doc in final_docs:
    print(f"Relevance Score: {doc.metadata['relevance_score']:.4f} | {doc.page_content[:100]}...")
```

### 检索增强生成（RAG） {#retrieval-augmented-generation-rag}

要了解如何搭配 LangChain 使用 MongoDB 向量存储集成构建检索增强生成（RAG），请参阅以下教程：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)
- [基础 RAG](https://www.mongodb.com/docs/atlas/ai-integrations/langchain/get-started/#answer-questions-on-your-data)
- [使用混合搜索的 RAG](https://www.mongodb.com/docs/atlas/ai-integrations/langchain/hybrid-search/#pass-results-to-a-rag-pipeline)

## 其他说明 {#other-notes}

> * 更多说明请参阅 [MongoDB 的 LangChain 文档](https://www.mongodb.com/docs/atlas/ai-integrations/langchain/)。
> * 此功能已正式发布，可在生产环境中部署。

---

## API 参考 {#api-reference}

有关 `MongoDBAtlasVectorSearch` 的所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-mongodb/vectorstores/MongoDBAtlasVectorSearch)。
