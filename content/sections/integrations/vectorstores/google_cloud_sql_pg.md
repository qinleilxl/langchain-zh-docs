---
title: "Google cloud SQL for postgresql integration"
titleZh: "Google Cloud SQL for PostgreSQL 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_cloud_sql_pg"
status: "translated"
descriptionZh: "使用 LangChain 接入 Google Cloud SQL for PostgreSQL 向量存储。"
integration:
  name: Google cloud SQL for postgresql
  pypi: langchain-google-cloud-sql-pg
---

# Google Cloud SQL for PostgreSQL 向量存储集成

> [Cloud SQL](https://cloud.google.com/sql) 是完全托管的关系数据库服务，提供高性能、便捷集成和强大的扩展能力，支持 PostgreSQL、MySQL 和 SQL Server 数据库引擎。借助 Cloud SQL 的 LangChain 集成，可以为数据库应用添加 AI 功能。

本笔记本介绍如何使用 `PostgresVectorStore` 类在 `Cloud SQL for PostgreSQL` 中存储向量嵌入。

请访问 [GitHub](https://github.com/googleapis/langchain-google-cloud-sql-pg-python/) 了解该软件包。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-cloud-sql-pg-python/blob/main/docs/vector_store.ipynb)

## 开始之前 {#before-you-begin}

运行本笔记本前，需要完成以下操作：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Cloud SQL Admin API](https://console.cloud.google.com/flows/enableapi?apiid=sqladmin.googleapis.com)。
* [创建 Cloud SQL 实例](https://cloud.google.com/sql/docs/postgres/connect-instance-auth-proxy#create-instance)。
* [创建 Cloud SQL 数据库](https://cloud.google.com/sql/docs/postgres/create-manage-databases)。
* [向数据库添加用户](https://cloud.google.com/sql/docs/postgres/create-manage-users)。

### 🦜🔗 安装库 {#library-installation}

安装集成库 `langchain-google-cloud-sql-pg` 和嵌入服务库 `langchain-google-vertexai`。

```python
pip install -qU  langchain-google-cloud-sql-pg langchain-google-vertexai
```

**仅限 Colab：**取消注释并运行以下单元格以重启内核，也可使用按钮重启内核。对于 Gemini Enterprise Agent Platform Workbench，可使用顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### 🔐 身份验证 {#authentication}

使用已登录本笔记本的 IAM 用户身份在 Google Cloud 进行验证，以访问你的 Google Cloud 项目。

* 如果使用 Colab 运行本笔记本，请执行下面的单元格，然后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Workbench 配置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

### ☁ 设置 Google Cloud 项目 {#set-your-google-cloud-project}

设置 Google Cloud 项目，以便在本笔记本中使用 Google Cloud 资源。

如果不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅帮助页面：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "my-project-id"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

## 基本用法 {#basic-usage}

### 设置 Cloud SQL 数据库参数 {#set-cloud-sql-database-values}

在 [Cloud SQL 实例页面](https://console.cloud.google.com/sql?_ga=2.223735448.2062268965.1707700487-2088871159.1707257687)查找数据库参数。

```python
# @title Set Your Values Here { display-mode: "form" }
REGION = "us-central1"  # @param {type: "string"}
INSTANCE = "my-pg-instance"  # @param {type: "string"}
DATABASE = "my-database"  # @param {type: "string"}
TABLE_NAME = "vector_store"  # @param {type: "string"}
```

### PostgresEngine 连接池 {#postgresengine-connection-pool}

将 Cloud SQL 用作向量存储的必需参数之一是 `PostgresEngine` 对象。`PostgresEngine` 会配置连接 Cloud SQL 数据库的连接池，让应用能够按行业最佳实践连接到数据库。

使用 `PostgresEngine.from_instance()` 创建 `PostgresEngine` 时，只需提供以下 4 项：

1. `project_id`：Cloud SQL 实例所在的 Google Cloud 项目的 ID。
1. `region`：Cloud SQL 实例所在的区域。
1. `instance`：Cloud SQL 实例名称。
1. `database`：Cloud SQL 实例上要连接的数据库名称。

默认使用 [IAM 数据库身份验证](https://cloud.google.com/sql/docs/postgres/iam-authentication#iam-db-auth)。此库使用从环境中获取的[应用默认凭据（ADC）](https://cloud.google.com/docs/authentication/application-default-credentials)所属的 IAM 主体。

有关 IAM 数据库身份验证的更多信息，请参阅：

* [为实例配置 IAM 数据库身份验证](https://cloud.google.com/sql/docs/postgres/create-edit-iam-instances)。
* [管理使用 IAM 数据库身份验证的用户](https://cloud.google.com/sql/docs/postgres/add-manage-iam-users)。

也可以使用用户名和密码，通过[内置数据库身份验证](https://cloud.google.com/sql/docs/postgres/built-in-authentication)访问 Cloud SQL 数据库。只需向 `PostgresEngine.from_instance()` 传入可选参数 `user` 和 `password`：

* `user`：内置数据库身份验证和登录使用的数据库用户名。
* `password`：内置数据库身份验证和登录使用的数据库密码。

**注意：**本教程演示异步接口。所有异步方法都有对应的同步方法。

```python
from langchain_google_cloud_sql_pg import PostgresEngine

engine = await PostgresEngine.afrom_instance(
    project_id=PROJECT_ID, region=REGION, instance=INSTANCE, database=DATABASE
)
```

### 初始化表 {#initialize-a-table}

`PostgresVectorStore` 类需要一张数据库表。`PostgresEngine` 提供辅助方法 `init_vectorstore_table()`，可创建具有正确架构的表。

```python
from langchain_google_cloud_sql_pg import PostgresEngine

await engine.ainit_vectorstore_table(
    table_name=TABLE_NAME,
    vector_size=768,  # Vector size for Gemini Enterprise Agent Platform model (textembedding-gecko@latest)
)
```

### 创建嵌入类实例 {#create-an-embedding-class-instance}

可以使用任意 [LangChain 嵌入模型](/oss/integrations/embeddings/)。
使用 `VertexAIEmbeddings` 可能需要启用 Gemini Enterprise Agent Platform API。建议在生产环境中明确设置嵌入模型的版本。详情请参阅[文本嵌入模型](https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/models/text-embeddings-api)。

```python
# enable Gemini Enterprise Agent Platform API
!gcloud services enable aiplatform.googleapis.com
```

```python
from langchain_google_vertexai import VertexAIEmbeddings

embedding = VertexAIEmbeddings(
    model_name="textembedding-gecko@latest", project=PROJECT_ID
)
```

### 按默认配置初始化 PostgresVectorStore {#initialize-a-default-postgresvectorstore}

```python
from langchain_google_cloud_sql_pg import PostgresVectorStore

store = await PostgresVectorStore.create(  # Use .create() to initialize an async vector store
    engine=engine,
    table_name=TABLE_NAME,
    embedding_service=embedding,
)
```

### 添加文本 {#add-texts}

```python
import uuid

all_texts = ["Apples and oranges", "Cars and airplanes", "Pineapple", "Train", "Banana"]
metadatas = [{"len": len(t)} for t in all_texts]
ids = [str(uuid.uuid4()) for _ in all_texts]

await store.aadd_texts(all_texts, metadatas=metadatas, ids=ids)
```

### 删除文本 {#delete-texts}

```python
await store.adelete([ids[1]])
```

### 搜索文档 {#search-for-documents}

```python
query = "I'd like a fruit."
docs = await store.asimilarity_search(query)
print(docs)
```

### 按向量搜索文档 {#search-for-documents-by-vector}

```python
query_vector = embedding.embed_query(query)
docs = await store.asimilarity_search_by_vector(query_vector, k=2)
print(docs)
```

## 添加索引 {#add-an-index}

应用向量索引可加快向量搜索查询。详情请参阅[向量索引说明](https://cloud.google.com/blog/products/databases/faster-similarity-search-performance-with-pgvector-indexes)。

```python
from langchain_google_cloud_sql_pg.indexes import IVFFlatIndex

index = IVFFlatIndex()
await store.aapply_vector_index(index)
```

### 重建索引 {#re-index}

```python
await store.areindex()  # Re-index using default index name
```

### 移除索引 {#remove-an-index}

```python
await store.aadrop_vector_index()  # Delete index using default name
```

## 创建自定义向量存储 {#create-a-custom-vector-store}

向量存储可利用关系数据为相似性搜索添加过滤条件。

创建带自定义元数据列的表。

```python
from langchain_google_cloud_sql_pg import Column

# Set table name
TABLE_NAME = "vectorstore_custom"

await engine.ainit_vectorstore_table(
    table_name=TABLE_NAME,
    vector_size=768,  # Gemini Enterprise Agent Platform model: textembedding-gecko@latest
    metadata_columns=[Column("len", "INTEGER")],
)


# Initialize PostgresVectorStore
custom_store = await PostgresVectorStore.create(
    engine=engine,
    table_name=TABLE_NAME,
    embedding_service=embedding,
    metadata_columns=["len"],
    # Connect to an existing VectorStore by customizing the table schema:
    # id_column="uuid",
    # content_column="documents",
    # embedding_column="vectors",
)
```

### 按元数据筛选并搜索文档 {#search-for-documents-with-metadata-filter}

```python
import uuid

# Add texts to the Vector Store
all_texts = ["Apples and oranges", "Cars and airplanes", "Pineapple", "Train", "Banana"]
metadatas = [{"len": len(t)} for t in all_texts]
ids = [str(uuid.uuid4()) for _ in all_texts]
await store.aadd_texts(all_texts, metadatas=metadatas, ids=ids)

# Use filter on search
docs = await custom_store.asimilarity_search_by_vector(query_vector, filter="len >= 6")

print(docs)
```
