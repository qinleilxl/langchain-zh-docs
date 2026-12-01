---
title: "Feature Store on Gemini Enterprise Agent Platform integration"
titleZh: "Gemini Enterprise Agent Platform Feature Store 集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_vertex_ai_feature_store"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Feature Store on Gemini Enterprise Agent Platform 向量存储。"
integration:
  name: Feature Store on Gemini Enterprise Agent Platform
  pypi: langchain-google-vertexai
---

# Gemini Enterprise Agent Platform Feature Store 集成

> [Google Cloud Vertex Feature Store](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview) 简化机器学习特征管理和在线服务流程。它可从 [Google Cloud BigQuery](https://cloud.google.com/bigquery?hl=en) 低延迟地提供数据，包括对嵌入执行近似最近邻检索。

本教程介绍如何通过 `VertexFSVectorStore` 类直接在 BigQuery 数据上执行低延迟向量搜索和近似最近邻检索，减少搭建机器学习应用所需的配置工作。

该类是两个配套类之一，可在 Google Cloud 中提供统一的数据存储和灵活的向量搜索：

- **BigQuery 向量搜索**：由 `BigQueryVectorStore` 类实现，无需配置基础设施，适合快速制作原型和批量检索。
- **Feature Store 在线存储**：由 `VertexFSVectorStore` 类实现，可低延迟检索，并支持手动或定时同步数据。适合面向用户的生产级生成式 AI 应用。

[BigQuery 与 Vertex Feature Store 示意图（查看官方原文）](https://docs.langchain.com/oss/python/integrations/vectorstores/google_vertex_ai_feature_store)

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

## 演示：VertexFSVectorStore {#demo-vertexfsvectorstore}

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

### 初始化 VertexFSVectorStore {#initialize-vertexfsvectorstore}

如果 BigQuery 数据集和表不存在，会自动创建。所有可选参数请参阅[类定义](https://github.com/langchain-ai/langchain-google/blob/main/libs/community/langchain_google_community/bq_storage_vectorstores/featurestore.py#L33)。

```python
from langchain_google_community import VertexFSVectorStore

store = VertexFSVectorStore(
    project_id=PROJECT_ID,
    dataset_name=DATASET,
    table_name=TABLE,
    location=REGION,
    embedding=embedding,
)
```

### 添加文本 {#add-texts}

> 注意：首次同步需要创建 Feature Online Store，约耗时 20 分钟。

```python
all_texts = ["Apples and oranges", "Cars and airplanes", "Pineapple", "Train", "Banana"]
metadatas = [{"len": len(t)} for t in all_texts]

store.add_texts(all_texts, metadatas=metadatas)
```

也可以执行 `sync_data` 方法按需启动同步。

```python
store.sync_data()
```

在生产环境中，还可以通过 `cron_schedule` 类参数配置自动定时同步。
例如：

```python
store = VertexFSVectorStore(cron_schedule="TZ=America/Los_Angeles 00 13 11 8 *", ...)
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

### 按元数据筛选并搜索文档 {#search-for-documents-with-metadata-filter}

```python
# This should only return "Banana" document.
docs = store.similarity_search_by_vector(query_vector, filter={"len": 6})
print(docs)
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

### 使用 BigQuery 进行批量处理 {#batch-serving-with-bigquery}

使用 `.to_bq_vector_store()` 方法即可得到针对批量处理优化的 BigQueryVectorStore 对象。现有类中的所有必填参数都会自动传递。其他可用参数请参阅[类定义](https://github.com/langchain-ai/langchain-google/blob/main/libs/community/langchain_google_community/bq_storage_vectorstores/bigquery.py#L26)。

使用 `.to_vertex_fs_vector_store()` 方法也可轻松切换回去。

```python
store.to_bq_vector_store()  # pass optional VertexFSVectorStore parameters as arguments
```
