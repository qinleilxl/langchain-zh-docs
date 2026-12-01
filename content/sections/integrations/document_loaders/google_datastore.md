---
title: "Google firestore in datastore mode integration"
titleZh: "Google Firestore（Datastore 模式）文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_datastore"
status: "translated"
descriptionZh: "使用 Google Firestore（Datastore 模式）文档加载器"
integration:
  name: Google firestore in datastore mode
  pypi: langchain-google-datastore
---

# Google Firestore（Datastore 模式）文档加载器集成


> [Firestore（Datastore 模式）](https://cloud.google.com/datastore)是一个 NoSQL 文档数据库，支持自动扩缩容，具备高性能，并便于开发应用。借助 Datastore 的 LangChain 集成，你可以为现有数据库应用添加 AI 功能。

本笔记本介绍如何在 [Firestore（Datastore 模式）](https://cloud.google.com/datastore)中，使用 `DatastoreLoader` 和 `DatastoreSaver` [保存、加载和删除 LangChain 文档](/oss/integrations/document_loaders)。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-datastore-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-datastore-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Datastore API](https://console.cloud.google.com/flows/enableapi?apiid=datastore.googleapis.com)
* [创建 Firestore（Datastore 模式）数据库](https://cloud.google.com/datastore/docs/manage-databases)

确认此笔记本的运行环境能够访问数据库后，请填入以下值并运行该单元格，再运行示例脚本。

### 🦜🔗 安装库 {#-library-installation}

此集成位于独立的软件包 `langchain-google-datastore` 中，因此需要先安装该软件包。

```python
pip install -upgrade --quiet langchain-google-datastore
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

使用 `DatastoreSaver.upsert_documents(<documents>)` 保存 LangChain 文档。默认情况下，该方法会尝试从文档元数据的 `key` 字段中获取实体键。

```python
from langchain_core.documents import Document
from langchain_google_datastore import DatastoreSaver

saver = DatastoreSaver()

data = [Document(page_content="Hello, World!")]
saver.upsert_documents(data)
```

#### 保存没有键的文档 {#save-documents-without-key}

如果指定了 `kind`，保存文档时会自动生成 ID。

```python
saver = DatastoreSaver("MyKind")

saver.upsert_documents(data)
```

### 按实体种类加载文档 {#load-documents-via-kind}

使用 `DatastoreLoader.load()` 或 `DatastoreLoader.lazy_load()` 加载 LangChain 文档。`lazy_load` 返回一个生成器，仅在迭代时查询数据库。初始化 `DatastoreLoader` 类时，需要提供以下参数：

1. `source`：要加载文档的数据源，可以是 Query 实例，也可以是要读取的 Datastore 实体种类名称。

```python
from langchain_google_datastore import DatastoreLoader

loader = DatastoreLoader("MyKind")
data = loader.load()
```

### 通过查询加载文档 {#load-documents-via-query}

除了按实体种类加载文档，也可以通过查询加载。例如：

```python
from google.cloud import datastore

client = datastore.Client(database="non-default-db", namespace="custom_namespace")
query_load = client.query(kind="MyKind")
query_load.add_filter("region", "=", "west_coast")

loader_document = DatastoreLoader(query_load)

data = loader_document.load()
```

### 删除文档 {#delete-documents}

使用 `DatastoreSaver.delete_documents(<documents>)` 从 Datastore 中删除一组 LangChain 文档。

```python
saver = DatastoreSaver()

saver.delete_documents(data)

keys_to_delete = [
    ["Kind1", "identifier"],
    ["Kind2", 123],
    ["Kind3", "identifier", "NestedKind", 456],
]
# The Documents will be ignored and only the document ids will be used.
saver.delete_documents(data, keys_to_delete)
```

## 高级用法 {#advanced-usage}

### 自定义加载的文档正文和元数据 {#load-documents-with-customized-document-page-content-&-metadata}

参数 `page_content_properties` 和 `metadata_properties` 分别指定要写入 LangChain 文档 `page_content` 和 `metadata` 的实体属性。

```python
loader = DatastoreLoader(
    source="MyKind",
    page_content_fields=["data_field"],
    metadata_fields=["metadata_field"],
)

data = loader.load()
```

### 自定义正文格式 {#customize-page-content-format}

如果 `page_content` 只包含一个字段，则直接使用该字段的值。否则，`page_content` 使用 JSON 格式。

### 自定义连接和身份验证 {#customize-connection-&-authentication}

```python
from google.auth import compute_engine
from google.cloud.firestore import Client

client = Client(database="non-default-db", creds=compute_engine.Credentials())
loader = DatastoreLoader(
    source="foo",
    client=client,
)
```
