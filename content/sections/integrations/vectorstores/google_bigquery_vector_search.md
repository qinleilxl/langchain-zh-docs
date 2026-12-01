---
title: "Google bigquery vector search integration"
titleZh: "Google BigQuery 向量搜索集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_bigquery_vector_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google bigquery vector search 向量存储。"
integration:
  name: Google bigquery vector search
  pypi: langchain-google-vertexai
---

# Google BigQuery 向量搜索集成

> [Google Cloud BigQuery 向量搜索](https://cloud.google.com/bigquery/docs/vector-search-intro) 支持用 GoogleSQL 进行语义搜索。可以使用向量索引快速得到近似结果，也可以穷举所有向量以得到精确结果。

本教程演示如何在 LangChain 中使用端到端的数据和嵌入管理系统，以及如何通过 `BigQueryVectorStore` 类在 BigQuery 中进行可扩展的语义搜索。该类是两个配套类之一，可在 Google Cloud 中提供统一的数据存储和灵活的向量搜索：

- **BigQuery 向量搜索**：由 `BigQueryVectorStore` 类实现，无需配置基础设施，适合快速制作原型和批量检索。
- **Feature Store 在线存储**：由 `VertexFSVectorStore` 类实现，可低延迟检索，并支持手动或定时同步数据。适合面向用户的生产级生成式 AI 应用。

[BigQuery 与 Vertex Feature Store 示意图（查看官方原文）](https://docs.langchain.com/oss/python/integrations/vectorstores/google_bigquery_vector_search)

## 快速入门 {#getting-started}

### 安装库 {#install-the-library}

```python
pip install -qU  langchain langchain-google-vertexai "langchain-google-community[featurestore]"
```

要在此 Jupyter 运行时中使用新安装的包，必须重启运行时。可以运行下面的单元格以重启当前内核。

```python
import IPython

app = IPython.Application.instance()
app.kernel.do_shutdown(True)
```

## 开始之前 {#before-you-begin}

#### 设置项目 ID {#set-your-project-id}

如果不知道项目 ID，请尝试以下方法：
- 运行 `gcloud config list`。
- 运行 `gcloud projects list`。
- 参阅帮助页面：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
PROJECT_ID = ""  # @param {type:"string"}

# Set the project id
! gcloud config set project {PROJECT_ID}
```

#### 设置区域 {#set-the-region}

也可以修改 BigQuery 使用的 `REGION` 变量。参阅 [BigQuery 支持的区域](https://cloud.google.com/bigquery/docs/locations#supported_locations)了解详情。

```python
REGION = "us-central1"  # @param {type: "string"}
```

#### 设置数据集名称和表名 {#set-the-dataset-and-table-names}

此数据集和表将用作 BigQuery 向量存储。

```python
DATASET = "my_langchain_dataset"  # @param {type: "string"}
TABLE = "doc_and_vectors"  # @param {type: "string"}
```

### 对 notebook 环境进行身份验证 {#authenticating-your-notebook-environment}

- 如果使用 **Colab** 运行本笔记本，请取消注释下面的单元格后继续。
- 如果使用 **Gemini Enterprise Agent Platform Workbench**，请参阅 [Workbench 配置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
# from google.colab import auth as google_auth

# google_auth.authenticate_user()
```

## 演示：BigQueryVectorStore {#demo-bigqueryvectorstore}

### 创建嵌入类实例 {#create-an-embedding-class-instance}

你可能需要运行以下命令，在项目中启用 Gemini Enterprise Agent Platform API：
`gcloud services enable aiplatform.googleapis.com --project {PROJECT_ID}`
（将 `{PROJECT_ID}` 替换为你的项目名称。）

可以使用任意 [LangChain 嵌入模型](/oss/integrations/embeddings/)。

```python
from langchain_google_vertexai import VertexAIEmbeddings

embedding = VertexAIEmbeddings(
    model_name="textembedding-gecko@latest", project=PROJECT_ID
)
```

### 初始化 BigQueryVectorStore {#initialize-bigqueryvectorstore}

如果 BigQuery 数据集和表不存在，会自动创建。所有可选参数请参阅[类定义](https://github.com/langchain-ai/langchain-google/blob/main/libs/community/langchain_google_community/bq_storage_vectorstores/bigquery.py#L26)。

```python
from langchain_google_community import BigQueryVectorStore

store = BigQueryVectorStore(
    project_id=PROJECT_ID,
    dataset_name=DATASET,
    table_name=TABLE,
    location=REGION,
    embedding=embedding,
)
```

### 添加文本 {#add-texts}

```python
all_texts = ["Apples and oranges", "Cars and airplanes", "Pineapple", "Train", "Banana"]
metadatas = [{"len": len(t)} for t in all_texts]

store.add_texts(all_texts, metadatas=metadatas)
```

### 搜索文档 {#search-for-documents}

```python
query = "I'd like a fruit."
docs = store.similarity_search(query)
print(docs)
```

### 按向量搜索文档 {#search-for-documents-by-vector}

```python
query_vector = embedding.embed_query(query)
docs = store.similarity_search_by_vector(query_vector, k=2)
print(docs)
```

### 使用元数据过滤条件搜索文档 {#searching-documents-with-metadata-filters}

执行文档搜索时，向量存储支持两种按元数据字段进行筛选的方式：

- 使用字典的过滤条件
  - 可以传入字典（dict），其中键是元数据字段，值是筛选条件。该方法筛选字段等于对应值的文档；如果提供多个键值对，则用逻辑 AND 连接各条件。
- 使用 SQL 的过滤条件
  - 也可以传入表示 SQL WHERE 子句的字符串，以设置更复杂的筛选条件。该方式更灵活，支持比较运算符、逻辑运算符等 SQL 表达式。详见 [BigQuery 运算符](https://cloud.google.com/bigquery/docs/reference/standard-sql/operators)。

```python
# Dictionary-based Filters
# This should only return "Banana" document.
docs = store.similarity_search_by_vector(query_vector, filter={"len": 6})
print(docs)
```

```python
# SQL-based Filters
# This should return "Banana", "Apples and oranges" and "Cars and airplanes" documents.
docs = store.similarity_search_by_vector(query_vector, filter="len = 6 AND len > 17")
print(docs)
```

### 批量搜索 {#batch-search}

BigQueryVectorStore 提供 `batch_search` 方法，可进行可扩展的向量相似性搜索。

```python
results = store.batch_search(
    embeddings=None,  # can pass embeddings or
    queries=["search_query", "search_query"],  # can pass queries
)
```

### 添加带嵌入的文本 {#add-text-with-embeddings}

也可以通过 `add_texts_with_embeddings` 方法传入自行生成的嵌入。
多模态数据在生成嵌入前可能需要自定义预处理，此时这种做法尤其有用。

```python
items = ["some text"]
embs = embedding.embed(items)

ids = store.add_texts_with_embeddings(
    texts=["some text"], embs=embs, metadatas=[{"len": 1}]
)
```

### 使用 Feature Store 实现低延迟在线服务 {#low-latency-serving-with-feature-store}

使用 `.to_vertex_fs_vector_store()` 方法即可得到 VertexFSVectorStore 对象，满足在线场景的低延迟需求。现有 BigQueryVectorStore 中的所有必填参数都会自动传递。其他可用参数请参阅[类定义](https://github.com/langchain-ai/langchain-google/blob/main/libs/community/langchain_google_community/bq_storage_vectorstores/featurestore.py#L33)。

也可用 `.to_bq_vector_store()` 方法轻松转回 BigQueryVectorStore。

```python
store.to_vertex_fs_vector_store()  # pass optional VertexFSVectorStore parameters as arguments
```
