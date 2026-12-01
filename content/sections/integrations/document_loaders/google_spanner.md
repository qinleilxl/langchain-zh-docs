---
title: "Google spanner integration"
titleZh: "Google Spanner 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_spanner"
status: "translated"
descriptionZh: "通过 LangChain Python 集成 Google Spanner 文档加载器。"
integration:
  name: Google spanner
  pypi: langchain-google-spanner
---

# Google Spanner 文档加载器集成


> [Spanner](https://cloud.google.com/spanner) 是一款高度可扩展的数据库，既能持续扩展容量，也支持二级索引、强一致性、数据库架构和 SQL 等关系型数据库特性，可用性达 99.999%。

本笔记本介绍如何在 [Spanner](https://cloud.google.com/spanner) 中使用 `SpannerLoader` 和 `SpannerDocumentSaver` [保存、加载和删除 LangChain 文档](/oss/integrations/document_loaders)。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-spanner-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-spanner-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Cloud Spanner API](https://console.cloud.google.com/flows/enableapi?apiid=spanner.googleapis.com)
* [创建 Spanner 实例](https://cloud.google.com/spanner/docs/create-manage-instances)
* [创建 Spanner 数据库](https://cloud.google.com/spanner/docs/create-manage-databases)
* [创建 Spanner 表](https://cloud.google.com/spanner/docs/create-query-database-console#create-schema)

确认此笔记本的运行环境能够访问数据库后，请填入以下值并运行该单元格，再运行示例脚本。

```python
# @markdown Please specify an instance id, a database, and a table for demo purpose.
INSTANCE_ID = "test_instance"  # @param {type:"string"}
DATABASE_ID = "test_database"  # @param {type:"string"}
TABLE_NAME = "test_table"  # @param {type:"string"}
```

### 🦜🔗 安装库 {#-library-installation}

此集成位于独立的软件包 `langchain-google-spanner` 中，因此需要先安装该软件包。

```python
pip install -upgrade --quiet langchain-google-spanner langchain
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

使用 `SpannerDocumentSaver.add_documents(<documents>)` 保存 LangChain 文档。初始化 `SpannerDocumentSaver` 类时，需要提供三个参数：

1. `instance_id`：要访问的 Spanner 实例的 ID。
1. `database_id`：要访问的 Spanner 数据库的 ID。
1. `table_name`：Spanner 数据库中用于保存 LangChain 文档的表名。

```python
from langchain_core.documents import Document
from langchain_google_spanner import SpannerDocumentSaver

test_docs = [
    Document(
        page_content="Apple Granny Smith 150 0.99 1",
        metadata={"fruit_id": 1},
    ),
    Document(
        page_content="Banana Cavendish 200 0.59 0",
        metadata={"fruit_id": 2},
    ),
    Document(
        page_content="Orange Navel 80 1.29 1",
        metadata={"fruit_id": 3},
    ),
]

saver = SpannerDocumentSaver(
    instance_id=INSTANCE_ID,
    database_id=DATABASE_ID,
    table_name=TABLE_NAME,
)
saver.add_documents(test_docs)
```

### 从 Spanner 查询文档 {#querying-for-documents-from-spanner}

有关连接 Spanner 表的详细信息，请参阅 [Python SDK 文档](https://cloud.google.com/python/docs/reference/spanner/latest)。

#### 从表中加载文档 {#load-documents-from-table}

使用 `SpannerLoader.load()` 或 `SpannerLoader.lazy_load()` 加载 LangChain 文档。`lazy_load` 返回一个生成器，仅在迭代时查询数据库。初始化 `SpannerLoader` 类时，需要提供以下参数：

1. `instance_id`：要读取数据的 Spanner 实例的 ID。
1. `database_id`：要读取数据的 Spanner 数据库的 ID。
1. `query`：使用数据库 SQL 方言编写的查询。

```python
from langchain_google_spanner import SpannerLoader

query = f"SELECT * from {TABLE_NAME}"
loader = SpannerLoader(
    instance_id=INSTANCE_ID,
    database_id=DATABASE_ID,
    query=query,
)

for doc in loader.lazy_load():
    print(doc)
    break
```

### 删除文档 {#delete-documents}

使用 `SpannerDocumentSaver.delete(<documents>)` 从表中删除一组 LangChain 文档。

```python
docs = loader.load()
print("Documents before delete:", docs)

doc = test_docs[0]
saver.delete([doc])
print("Documents after delete:", loader.load())
```

## 高级用法 {#advanced-usage}

### 自定义客户端 {#custom-client}

未指定客户端时，会创建默认客户端。要显式传入 `credentials` 和 `project`，可以向构造函数提供自定义客户端。

```python
from google.cloud import spanner
from google.oauth2 import service_account

creds = service_account.Credentials.from_service_account_file("/path/to/key.json")
custom_client = spanner.Client(project="my-project", credentials=creds)
loader = SpannerLoader(
    INSTANCE_ID,
    DATABASE_ID,
    query,
    client=custom_client,
)
```

### 自定义文档正文和元数据 {#customize-document-page-content-&-metadata}

加载器返回文档列表，使用指定数据列作为正文，其余数据列作为元数据。每一行对应一个文档。

#### 自定义正文格式 {#customize-page-content-format}

SpannerLoader 默认从名为 `page_content` 的列读取正文。可以按如下方式更改此设置：

```python
custom_content_loader = SpannerLoader(
    INSTANCE_ID, DATABASE_ID, query, content_columns=["custom_content"]
)
```

如果指定了多列，正文字串默认使用 `text` 格式（用空格拼接各列的值）。可选格式有 `text`、`JSON`、`YAML` 和 `CSV`。

#### 自定义元数据格式 {#customize-metadata-format}

SpannerLoader 默认使用名为 `langchain_metadata` 的元数据列存储 JSON 数据，并将该列用作基础字典。默认情况下，其余列的数据会加入该字典，并可能覆盖已有值。可以按如下方式更改这些设置：

```python
custom_metadata_loader = SpannerLoader(
    INSTANCE_ID, DATABASE_ID, query, metadata_columns=["column1", "column2"]
)
```

#### 自定义 JSON 元数据列名 {#customize-json-metadata-column-name}

加载器默认使用 `langchain_metadata` 作为基础字典。也可以选择另一列 JSON 数据，作为文档元数据的基础字典。

```python
custom_metadata_json_loader = SpannerLoader(
    INSTANCE_ID, DATABASE_ID, query, metadata_json_column="another-json-column"
)
```

### 自定义数据陈旧度 {#custom-staleness}

默认[数据陈旧度](https://cloud.google.com/python/docs/reference/spanner/latest/snapshot-usage#beginning-a-snapshot)为 15 秒。可以通过放宽限制来调整，例如让所有读取都基于某个历史时间戳，或基于距今指定时长的时间点。

```python
import datetime

timestamp = datetime.datetime.utcnow()
custom_timestamp_loader = SpannerLoader(
    INSTANCE_ID,
    DATABASE_ID,
    query,
    staleness=timestamp,
)
```

```python
duration = 20.0
custom_duration_loader = SpannerLoader(
    INSTANCE_ID,
    DATABASE_ID,
    query,
    staleness=duration,
)
```

### 启用 Data Boost {#turn-on-data-boost}

加载器默认不使用 [Data Boost](https://cloud.google.com/spanner/docs/databoost/databoost-overview)，因为它会产生额外费用，也需要额外的 IAM 权限。如有需要，可以自行启用。

```python
custom_databoost_loader = SpannerLoader(
    INSTANCE_ID,
    DATABASE_ID,
    query,
    databoost=True,
)
```

### 自定义客户端 {#custom-client-2}

未指定客户端时，会创建默认客户端。要显式传入 `credentials` 和 `project`，可以向构造函数提供自定义客户端。

```python
from google.cloud import spanner

custom_client = spanner.Client(project="my-project", credentials=creds)
saver = SpannerDocumentSaver(
    INSTANCE_ID,
    DATABASE_ID,
    TABLE_NAME,
    client=custom_client,
)
```

### 自定义 SpannerDocumentSaver 的初始化 {#custom-initialization-for-spannerdocumentsaver}

SpannerDocumentSaver 支持自定义初始化，以指定文档在表中的存储方式。

content_column：存储文档正文的列名。默认值为 `page_content`。

metadata_columns：如果文档元数据中存在与指定列匹配的键，则将对应的值保存到这些列。

metadata_json_column：专用 JSON 列的列名。默认值为 `langchain_metadata`。

```python
custom_saver = SpannerDocumentSaver(
    INSTANCE_ID,
    DATABASE_ID,
    TABLE_NAME,
    content_column="my-content",
    metadata_columns=["foo"],
    metadata_json_column="my-special-json-column",
)
```

### 初始化自定义架构的 Spanner 表 {#initialize-custom-schema-for-spanner}

SpannerDocumentSaver 提供 `init_document_table` 方法，可创建采用自定义表结构的新表来保存文档。

```python
from langchain_google_spanner import Column

new_table_name = "my_new_table"

SpannerDocumentSaver.init_document_table(
    INSTANCE_ID,
    DATABASE_ID,
    new_table_name,
    content_column="my-page-content",
    metadata_columns=[
        Column("category", "STRING(36)", True),
        Column("price", "FLOAT64", False),
    ],
)
```
