---
title: "Google firestore integration"
titleZh: "Google Firestore 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_firestore"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google firestore 向量存储。"
integration:
  name: Google firestore
  pypi: langchain-google-firestore
---

# Google Firestore 向量存储集成

> [Firestore](https://cloud.google.com/firestore) 是无服务器、面向文档的数据库，可按需扩展。通过 Firestore 的 LangChain 集成，可以为数据库应用添加 AI 功能。

本笔记本介绍如何使用 `FirestoreVectorStore` 类在 [Firestore](https://cloud.google.com/firestore) 中存储和查询向量。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-firestore-python/blob/main/docs/vectorstores.ipynb)

## 开始之前 {#before-you-begin}

运行本笔记本前，需要完成以下操作：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Firestore API](https://console.cloud.google.com/flows/enableapi?apiid=firestore.googleapis.com)
* [创建 Firestore 数据库](https://cloud.google.com/firestore/docs/manage-databases)

确认本笔记本的运行环境可以访问数据库后，请先填写以下值并运行该单元格，再运行示例脚本。

```python
# @markdown Please specify a source for demo purpose.
COLLECTION_NAME = "test"  # @param {type:"CollectionReference"|"string"}
```

### 🦜🔗 安装库 {#library-installation}

此集成在独立的 `langchain-google-firestore` 包中，需要先安装。本笔记本还将安装 `langchain-google-genai`，以使用 Google Generative AI 嵌入。

```python
pip install -upgrade --quiet langchain-google-firestore langchain-google-vertexai
```

**仅限 Colab**：取消注释并运行以下单元格以重启内核，也可使用按钮重启内核。对于 Gemini Enterprise Agent Platform Workbench，可使用顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### ☁ 设置 Google Cloud 项目 {#set-your-google-cloud-project}

设置 Google Cloud 项目，以便在本笔记本中使用 Google Cloud 资源。

如果不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅帮助页面：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "extensions-testing"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

### 🔐 身份验证 {#authentication}

使用已登录本笔记本的 IAM 用户身份在 Google Cloud 进行验证，以访问你的 Google Cloud 项目。

* 如果使用 Colab 运行本笔记本，请执行下面的单元格，然后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Workbench 配置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

## 基本用法 {#basic-usage}

### 初始化 FirestoreVectorStore {#initialize-firestorevectorstore}

`FirestoreVectorStore` 可将新向量保存到 Firestore 数据库，支持来自任意模型的嵌入，包括 Google Generative AI 的模型。

```python
from langchain_google_firestore import FirestoreVectorStore
from langchain_google_vertexai import VertexAIEmbeddings

embedding = VertexAIEmbeddings(
    model_name="textembedding-gecko@latest",
    project=PROJECT_ID,
)

# Sample data
ids = ["apple", "banana", "orange"]
fruits_texts = ['{"name": "apple"}', '{"name": "banana"}', '{"name": "orange"}']

# Create a vector store
vector_store = FirestoreVectorStore(
    collection="fruits",
    embedding=embedding,
)

# Add the fruits to the vector store
vector_store.add_texts(fruits_texts, ids=ids)
```

若想简化操作，可以用 `from_texts` 或 `from_documents` 方法一步完成初始化和向量添加。

```python
vector_store = FirestoreVectorStore.from_texts(
    collection="fruits",
    texts=fruits_texts,
    embedding=embedding,
)
```

```python
from langchain_core.documents import Document

fruits_docs = [Document(page_content=fruit) for fruit in fruits_texts]

vector_store = FirestoreVectorStore.from_documents(
    collection="fruits",
    documents=fruits_docs,
    embedding=embedding,
)
```

### 删除向量 {#delete-vectors}

可以使用 `delete` 方法从数据库删除含有向量的文档。需要提供待删除向量所属文档的 ID。此操作会删除整份文档，包括其中的其他字段。

```python
vector_store.delete(ids)
```

### 更新向量 {#update-vectors}

更新向量的方式与添加类似。向 `add` 方法传入文档 ID 和新向量，就可以更新文档的向量。

```python
fruit_to_update = ['{"name": "apple","price": 12}']
apple_id = "apple"

vector_store.add_texts(fruit_to_update, ids=[apple_id])
```

## 相似性搜索 {#similarity-search}

使用 `FirestoreVectorStore` 可以对已保存的向量执行相似性搜索，找到相似的文档或文本。

```python
vector_store.similarity_search("I like fuji apples", k=3)
```

```python
vector_store.max_marginal_relevance_search("fuji", 5)
```

可以通过 `filters` 参数为搜索添加预筛选条件，例如按某个字段或值筛选。

```python
from google.cloud.firestore_v1.base_query import FieldFilter

vector_store.max_marginal_relevance_search(
    "fuji", 5, filters=FieldFilter("content", "==", "apple")
)
```

### 自定义连接和身份验证 {#customize-connection--authentication}

```python
from google.api_core.client_options import ClientOptions
from google.cloud import firestore
from langchain_google_firestore import FirestoreVectorStore

client_options = ClientOptions()
client = firestore.Client(client_options=client_options)

# Create a vector store
vector_store = FirestoreVectorStore(
    collection="fruits",
    embedding=embedding,
    client=client,
)
```
