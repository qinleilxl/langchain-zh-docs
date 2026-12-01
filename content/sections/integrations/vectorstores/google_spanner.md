---
title: "Google spanner integration"
titleZh: "Google Spanner 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_spanner"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google spanner 向量存储。"
integration:
  name: Google spanner
  pypi: langchain-google-spanner
---

# Google Spanner 向量存储集成

> [Spanner](https://cloud.google.com/spanner) 是一款高度可扩展的数据库，将无上限扩展与二级索引、强一致性、架构和 SQL 等关系数据库特性相结合，并提供 99.999% 的可用性。

本笔记本介绍如何在 `Spanner` 中使用 `SpannerVectorStore` 类进行向量搜索。

请访问 [GitHub](https://github.com/googleapis/langchain-google-spanner-python/) 了解该软件包。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-spanner-python/blob/main/docs/vector_store.ipynb)

## 开始之前 {#before-you-begin}

运行本笔记本前，需要完成以下操作：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Cloud Spanner API](https://console.cloud.google.com/flows/enableapi?apiid=spanner.googleapis.com)
* [创建 Spanner 实例](https://cloud.google.com/spanner/docs/create-manage-instances)
* [创建 Spanner 数据库](https://cloud.google.com/spanner/docs/create-manage-databases)

### 🦜🔗 安装库 {#library-installation}

此集成在独立的 `langchain-google-spanner` 包中，需要先安装。

```python
pip install -qU langchain-google-spanner langchain-google-vertexai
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
%env GOOGLE_CLOUD_PROJECT={PROJECT_ID}
```

### 💡 启用 API {#api-enablement}

使用 `langchain-google-spanner` 包前，必须在 Google Cloud 项目中[启用 Spanner API](https://console.cloud.google.com/flows/enableapi?apiid=spanner.googleapis.com)。

```python
# enable Spanner API
!gcloud services enable spanner.googleapis.com
```

## 基本用法 {#basic-usage}

### 设置 Spanner 数据库参数 {#set-spanner-database-values}

在 [Spanner 实例页面](https://console.cloud.google.com/spanner?_ga=2.223735448.2062268965.1707700487-2088871159.1707257687)查找你的数据库参数。

```python
# @title Set Your Values Here { display-mode: "form" }
INSTANCE = "my-instance"  # @param {type: "string"}
DATABASE = "my-database"  # @param {type: "string"}
TABLE_NAME = "vectors_search_data"  # @param {type: "string"}
```

### 初始化表 {#initialize-a-table}

`SpannerVectorStore` 类的实例需要一张数据库表，其中包含 ID、内容和嵌入列。

可以使用辅助方法 `init_vector_store_table()` 创建具有正确架构的表。

```python
from langchain_google_spanner import SecondaryIndex, SpannerVectorStore, TableColumn

SpannerVectorStore.init_vector_store_table(
    instance_id=INSTANCE,
    database_id=DATABASE,
    table_name=TABLE_NAME,
    # Customize the table creation
    # id_column="row_id",
    # content_column="content_column",
    # metadata_columns=[
    #     TableColumn(name="metadata", type="JSON", is_null=True),
    #     TableColumn(name="title", type="STRING(MAX)", is_null=False),
    # ],
    # secondary_indexes=[
    #     SecondaryIndex(index_name="row_id_and_title", columns=["row_id", "title"])
    # ],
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

embeddings = VertexAIEmbeddings(
    model_name="textembedding-gecko@latest", project=PROJECT_ID
)
```

### 初始化 SpannerVectorStore {#spannervectorstore}

初始化 `SpannerVectorStore` 类需要提供 4 个必填参数。其他参数为可选参数，只需在使用非默认值时传入。

1. `instance_id`：Spanner 实例名称。
1. `database_id`：Spanner 数据库名称。
1. `table_name`：用于存储文档及其嵌入的数据库表名称。
1. `embedding_service`：用于生成嵌入的 Embeddings 实现。

```python
db = SpannerVectorStore(
    instance_id=INSTANCE,
    database_id=DATABASE,
    table_name=TABLE_NAME,
    embedding_service=embeddings,
    # Connect to a custom vector store table
    # id_column="row_id",
    # content_column="content",
    # metadata_columns=["metadata", "title"],
)
```

#### 添加文档 {#add-documents}

向向量存储添加文档。


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
import uuid

from langchain_community.document_loaders import HNLoader

loader = HNLoader("https://news.ycombinator.com/item?id=34817881")

documents = loader.load()
ids = [str(uuid.uuid4()) for _ in range(len(documents))]
db.add_documents(documents, ids)
```

#### 搜索文档 {#search-documents}

使用相似性搜索在向量存储中搜索文档。

```python
db.similarity_search(query="Explain me vector store?", k=3)
```

#### 搜索文档 {#search-documents-2}

使用最大边际相关性搜索在向量存储中搜索文档。

```python
db.max_marginal_relevance_search("Testing the langchain integration with spanner", k=3)
```

#### 删除文档 {#delete-documents}

要从向量存储中删除文档，请使用初始化 VectorStore 时所指定 `row_id` 列中对应的 ID。

```python
db.delete(ids=["id1", "id2"])
```

#### 删除文档 {#delete-documents-2}

也可以根据文档本身将它们从向量存储中删除。系统会用初始化 VectorStore 时提供的内容列和元数据列查找文档对应的行，再删除匹配的行。

```python
db.delete(documents=[documents[0], documents[1]])
```
