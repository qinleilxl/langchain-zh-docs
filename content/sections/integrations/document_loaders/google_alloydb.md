---
title: "Google alloydb for postgresql integration"
titleZh: "Google AlloyDB for PostgreSQL 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_alloydb"
status: "translated"
descriptionZh: "使用 AlloyDB for PostgreSQL 文档加载器集成 Google Cloud 数据库"
integration:
  name: Google alloydb for postgresql
  pypi: langchain-google-alloydb-pg
---

# Google AlloyDB for PostgreSQL 文档加载器集成


> [AlloyDB](https://cloud.google.com/alloydb) 是一项全托管的关系型数据库服务，具备高性能、便捷的集成能力和出色的可扩展性。AlloyDB 完全兼容 PostgreSQL。借助 AlloyDB 的 LangChain 集成，你可以为现有数据库应用添加 AI 功能。

本笔记本介绍如何通过 `AlloyDBLoader` 类从 `AlloyDB for PostgreSQL` 加载文档。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-alloydb-pg-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-alloydb-pg-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 AlloyDB API](https://console.cloud.google.com/flows/enableapi?apiid=alloydb.googleapis.com)
* [创建 AlloyDB 集群和实例](https://cloud.google.com/alloydb/docs/cluster-create)。
* [创建 AlloyDB 数据库](https://cloud.google.com/alloydb/docs/quickstart/create-and-connect)。
* [为数据库添加用户](https://cloud.google.com/alloydb/docs/database-users/about)。

### 🦜🔗 安装库 {#-library-installation}

安装集成库 `langchain-google-alloydb-pg`。

```python
pip install -qU  langchain-google-alloydb-pg
```

**仅限 Colab**：取消注释并运行下面的单元格，或使用按钮重启内核。如果使用 Gemini Enterprise Agent Platform Workbench，可通过顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### 🔐 身份验证 {#-authentication}

使用登录此笔记本的 IAM 用户向 Google Cloud 进行身份验证，以访问你的 Google Cloud 项目。

* 如果在 Colab 中运行此笔记本，请运行下面的单元格后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Gemini Enterprise Agent Platform Workbench 设置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

### ☁ 设置 Google Cloud 项目 {#-set-your-google-cloud-project}

设置 Google Cloud 项目后，即可在此笔记本中使用 Google Cloud 资源。

如果你不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅支持文档：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @title Project { display-mode: "form" }
PROJECT_ID = "gcp_project_id"  # @param {type:"string"}

# Set the project id
! gcloud config set project {PROJECT_ID}
```

## 基本用法 {#basic-usage}

### 设置 AlloyDB 数据库变量 {#set-alloydb-database-variables}

在 [AlloyDB 实例页面](https://console.cloud.google.com/alloydb/clusters)查找数据库配置值。

```python
# @title Set Your Values Here { display-mode: "form" }
REGION = "us-central1"  # @param {type: "string"}
CLUSTER = "my-cluster"  # @param {type: "string"}
INSTANCE = "my-primary"  # @param {type: "string"}
DATABASE = "my-database"  # @param {type: "string"}
TABLE_NAME = "vector_store"  # @param {type: "string"}
```

### AlloyDBEngine 连接池 {#alloydbengine-connection-pool}

将 AlloyDB 用作向量存储时，需要传入 `AlloyDBEngine` 对象。`AlloyDBEngine` 按照行业最佳实践为 AlloyDB 数据库配置连接池，以便应用连接数据库。

使用 `AlloyDBEngine.from_instance()` 创建 `AlloyDBEngine` 时，只需提供 5 项参数：

1. `project_id`：AlloyDB 实例所在的 Google Cloud 项目的 ID。
1. `region`：AlloyDB 实例所在的区域。
1. `cluster`：AlloyDB 集群的名称。
1. `instance`：AlloyDB 实例的名称。
1. `database`：要连接的 AlloyDB 实例中数据库的名称。

默认使用 [IAM 数据库身份验证](https://cloud.google.com/alloydb/docs/connect-iam)。此库使用环境中的[应用默认凭据（ADC）](https://cloud.google.com/docs/authentication/application-default-credentials)所对应的 IAM 主体。

你也可以通过[内置数据库身份验证](https://cloud.google.com/alloydb/docs/database-users/about)，使用用户名和密码访问 AlloyDB 数据库。只需向 `AlloyDBEngine.from_instance()` 提供可选的 `user` 和 `password` 参数：

* `user`：用于内置数据库身份验证和登录的数据库用户名。
* `password`：用于内置数据库身份验证和登录的数据库密码。

**注意**：本教程演示异步接口。所有异步方法都有对应的同步方法。

```python
from langchain_google_alloydb_pg import AlloyDBEngine

engine = await AlloyDBEngine.afrom_instance(
    project_id=PROJECT_ID,
    region=REGION,
    cluster=CLUSTER,
    instance=INSTANCE,
    database=DATABASE,
)
```

### 创建 AlloyDBLoader {#create-alloydbloader}

```python
from langchain_google_alloydb_pg import AlloyDBLoader

# Creating a basic AlloyDBLoader object
loader = await AlloyDBLoader.create(engine, table_name=TABLE_NAME)
```

### 从默认表加载文档 {#load-documents-via-default-table}

加载器从表中返回文档列表，使用第一列作为 page_content，其余列作为元数据。默认表的第一列是
page_content，第二列是元数据（JSON）。每一行对应一个文档。

```python
docs = await loader.aload()
print(docs)
```

### 使用自定义表、元数据或正文列加载文档 {#load-documents-via-custom-table/metadata-or-custom-page-content-columns}

```python
loader = await AlloyDBLoader.create(
    engine,
    table_name=TABLE_NAME,
    content_columns=["product_name"],  # Optional
    metadata_columns=["id"],  # Optional
)
docs = await loader.aload()
print(docs)
```

### 设置正文格式 {#set-page-content-format}

加载器返回文档列表，每行对应一个文档。正文使用所指定的字符串格式，例如文本（以空格连接各字段）、JSON、YAML 或 CSV。JSON 和 YAML 会保留字段名，文本和 CSV 不包含字段名。

```python
loader = AlloyDBLoader.create(
    engine,
    table_name="products",
    content_columns=["product_name", "description"],
    format="YAML",
)
docs = await loader.aload()
print(docs)
```
