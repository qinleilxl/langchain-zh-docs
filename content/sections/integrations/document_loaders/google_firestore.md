---
title: "Google firestore (native mode) integration"
titleZh: "Google Firestore（原生模式）文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_firestore"
status: "translated"
descriptionZh: "使用 Google Firestore（原生模式）文档加载器"
integration:
  name: Google firestore (native mode)
  pypi: langchain-google-firestore
---

# Google Firestore（原生模式）文档加载器集成


> [Firestore](https://cloud.google.com/firestore) 是一个无服务器文档数据库，可随需求扩展。借助 Firestore 的 LangChain 集成，你可以为现有数据库应用添加 AI 功能。

本笔记本介绍如何在 [Firestore](https://cloud.google.com/firestore) 中使用 `FirestoreLoader` 和 `FirestoreSaver` [保存、加载和删除 LangChain 文档](/oss/integrations/document_loaders)。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-firestore-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-firestore-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Firestore API](https://console.cloud.google.com/flows/enableapi?apiid=firestore.googleapis.com)
* [创建 Firestore 数据库](https://cloud.google.com/firestore/docs/manage-databases)

确认此笔记本的运行环境能够访问数据库后，请填入以下值并运行该单元格，再运行示例脚本。

```python
# @markdown Please specify a source for demo purpose.
SOURCE = "test"  # @param {type:"Query"|"CollectionGroup"|"DocumentReference"|"string"}
```

### 🦜🔗 安装库 {#-library-installation}

此集成位于独立的软件包 `langchain-google-firestore` 中，因此需要先安装该软件包。

```python
pip install -qU langchain-google-firestore
```

**仅限 Colab**：取消注释并运行下面的单元格，或使用按钮重启内核。如果使用 Gemini Enterprise Agent Platform Workbench，可通过顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### ☁ 设置 Google Cloud 项目 {#-set-your-google-cloud-project}

设置 Google Cloud 项目后，即可在此笔记本中使用 Google Cloud 资源。

如果你不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅支持文档：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "my-project-id"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

### 🔐 身份验证 {#-authentication}

使用登录此笔记本的 IAM 用户向 Google Cloud 进行身份验证，以访问你的 Google Cloud 项目。

* 如果在 Colab 中运行此笔记本，请运行下面的单元格后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Gemini Enterprise Agent Platform Workbench 设置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

## 基本用法 {#basic-usage}

### 保存文档 {#save-documents}

`FirestoreSaver` 可以将文档保存到 Firestore。默认情况下，它会尝试从元数据中获取文档引用。

使用 `FirestoreSaver.upsert_documents(<documents>)` 保存 LangChain 文档。

```python
from langchain_core.documents import Document
from langchain_google_firestore import FirestoreSaver

saver = FirestoreSaver()

data = [Document(page_content="Hello, World!")]

saver.upsert_documents(data)
```

#### 保存没有引用的文档 {#save-documents-without-reference}

如果指定了集合，保存文档时会自动生成 ID。

```python
saver = FirestoreSaver("Collection")

saver.upsert_documents(data)
```

#### 使用其他引用保存文档 {#save-documents-with-other-references}

```python
doc_ids = ["AnotherCollection/doc_id", "foo/bar"]
saver = FirestoreSaver()

saver.upsert_documents(documents=data, document_ids=doc_ids)
```

### 从集合或子集合加载文档 {#load-from-collection-or-subcollection}

使用 `FirestoreLoader.load()` 或 `Firestore.lazy_load()` 加载 LangChain 文档。`lazy_load` 返回一个生成器，仅在迭代时查询数据库。初始化 `FirestoreLoader` 类时，需要提供以下参数：

1. `source`：Query、CollectionGroup 或 DocumentReference 实例，也可以是以单个 `\` 分隔的 Firestore 集合路径。

```python
from langchain_google_firestore import FirestoreLoader

loader_collection = FirestoreLoader("Collection")
loader_subcollection = FirestoreLoader("Collection/doc/SubCollection")


data_collection = loader_collection.load()
data_subcollection = loader_subcollection.load()
```

### 加载单个文档 {#load-a-single-document}

```python
from google.cloud import firestore

client = firestore.Client()
doc_ref = client.collection("foo").document("bar")

loader_document = FirestoreLoader(doc_ref)

data = loader_document.load()
```

### 从 CollectionGroup 或查询加载文档 {#load-from-collectiongroup-or-query}

```python
from google.cloud.firestore import CollectionGroup, FieldFilter, Query

col_ref = client.collection("col_group")
collection_group = CollectionGroup(col_ref)

loader_group = FirestoreLoader(collection_group)

col_ref = client.collection("collection")
query = col_ref.where(filter=FieldFilter("region", "==", "west_coast"))

loader_query = FirestoreLoader(query)
```

### 删除文档 {#delete-documents}

使用 `FirestoreSaver.delete_documents(<documents>)` 从 Firestore 集合中删除一组 LangChain 文档。

如果提供了文档 ID，则会忽略传入的文档。

```python
saver = FirestoreSaver()

saver.delete_documents(data)

# The Documents will be ignored and only the document ids will be used.
saver.delete_documents(data, doc_ids)
```

## 高级用法 {#advanced-usage}

### 自定义加载的文档正文和元数据 {#load-documents-with-customize-document-page-content-&-metadata}

参数 `page_content_fields` 和 `metadata_fields` 分别指定要写入 LangChain 文档 `page_content` 和 `metadata` 的 Firestore 文档字段。

```python
loader = FirestoreLoader(
    source="foo/bar/subcol",
    page_content_fields=["data_field"],
    metadata_fields=["metadata_field"],
)

data = loader.load()
```

#### 自定义正文格式 {#customize-page-content-format}

如果 `page_content` 只包含一个字段，则直接使用该字段的值。否则，`page_content` 使用 JSON 格式。

### 自定义连接和身份验证 {#customize-connection-&-authentication}

```python
from google.auth import compute_engine
from google.cloud.firestore import Client

client = Client(database="non-default-db", creds=compute_engine.Credentials())
loader = FirestoreLoader(
    source="foo",
    client=client,
)
```
