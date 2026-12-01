---
title: "Google cloud SQL for SQL server integration"
titleZh: "Google Cloud SQL for SQL Server 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_cloud_sql_mssql"
status: "translated"
descriptionZh: "使用 Google Cloud SQL for SQL Server 文档加载器"
integration:
  name: Google cloud SQL for SQL server
  pypi: langchain-google-cloud-sql-mssql
---

# Google Cloud SQL for SQL Server 文档加载器集成


> [Cloud SQL](https://cloud.google.com/sql) 是一项全托管的关系型数据库服务，具备高性能、便捷的集成能力和出色的可扩展性。它提供 [MySQL](https://cloud.google.com/sql/mysql)、[PostgreSQL](https://cloud.google.com/sql/postgres) 和 [SQL Server](https://cloud.google.com/sql/sqlserver) 数据库引擎。借助 Cloud SQL 的 LangChain 集成，你可以为现有数据库应用添加 AI 功能。

本笔记本介绍如何在 [Cloud SQL for SQL Server](https://cloud.google.com/sql/sqlserver) 中使用 `MSSQLLoader` 和 `MSSQLDocumentSaver` [保存、加载和删除 LangChain 文档](/oss/integrations/document_loaders)。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-cloud-sql-mssql-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-cloud-sql-mssql-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Cloud SQL Admin API](https://console.cloud.google.com/marketplace/product/google/sqladmin.googleapis.com)。
* [创建 Cloud SQL for SQL Server 实例](https://cloud.google.com/sql/docs/sqlserver/create-instance)
* [创建 Cloud SQL 数据库](https://cloud.google.com/sql/docs/sqlserver/create-manage-databases)
* [为数据库添加 IAM 数据库用户](https://cloud.google.com/sql/docs/sqlserver/create-manage-users)（可选）

确认此笔记本的运行环境能够访问数据库后，请填入以下值并运行该单元格，再运行示例脚本。

```python
# @markdown Please fill in the both the Google Cloud region and name of your Cloud SQL instance.
REGION = "us-central1"  # @param {type:"string"}
INSTANCE = "test-instance"  # @param {type:"string"}

# @markdown Please fill in user name and password of your Cloud SQL instance.
DB_USER = "sqlserver"  # @param {type:"string"}
DB_PASS = "password"  # @param {type:"string"}

# @markdown Please specify a database and a table for demo purpose.
DATABASE = "test"  # @param {type:"string"}
TABLE_NAME = "test-default"  # @param {type:"string"}
```

### 🦜🔗 安装库 {#-library-installation}

此集成位于独立的软件包 `langchain-google-cloud-sql-mssql` 中，因此需要先安装该软件包。

```python
pip install -qU langchain-google-cloud-sql-mssql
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
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "my-project-id"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

### 💡 启用 API {#-api-enablement}

使用 `langchain-google-cloud-sql-mssql` 软件包之前，需要在 Google Cloud 项目中[启用 Cloud SQL Admin API](https://console.cloud.google.com/flows/enableapi?apiid=sqladmin.googleapis.com)。

```python
# enable Cloud SQL Admin API
!gcloud services enable sqladmin.googleapis.com
```

## 基本用法 {#basic-usage}

### MSSQLEngine 连接池 {#mssqlengine-connection-pool}

在 SQL Server 表中保存或加载文档前，需要先配置 Cloud SQL 数据库连接池。`MSSQLEngine` 会按照行业最佳实践为 Cloud SQL 数据库配置 [SQLAlchemy 连接池](https://docs.sqlalchemy.org/en/20/core/pooling.html#module-sqlalchemy.pool)，以便应用连接数据库。

使用 `MSSQLEngine.from_instance()` 创建 `MSSQLEngine` 时，请提供下列连接参数：

1. `project_id`：Cloud SQL 实例所在的 Google Cloud 项目的 ID。
1. `region`：Cloud SQL 实例所在的区域。
1. `instance`：Cloud SQL 实例的名称。
1. `database`：要连接的 Cloud SQL 实例中数据库的名称。
1. `user`：用于内置数据库身份验证和登录的数据库用户名。
1. `password`：用于内置数据库身份验证和登录的数据库密码。

```python
from langchain_google_cloud_sql_mssql import MSSQLEngine

engine = MSSQLEngine.from_instance(
    project_id=PROJECT_ID,
    region=REGION,
    instance=INSTANCE,
    database=DATABASE,
    user=DB_USER,
    password=DB_PASS,
)
```

### 初始化表 {#initialize-a-table}

使用 `MSSQLEngine.init_document_table(<table_name>)` 初始化采用默认表结构的表。表包含以下列：

* page_content（类型：text）
* langchain_metadata（类型：JSON）

`overwrite_existing=True` 表示新初始化的表会替换任何已有的同名表。

```python
engine.init_document_table(TABLE_NAME, overwrite_existing=True)
```

### 保存文档 {#save-documents}

使用 `MSSQLDocumentSaver.add_documents(<documents>)` 保存 LangChain 文档。初始化 `MSSQLDocumentSaver` 类时，需要提供两个参数：

1. `engine`：`MSSQLEngine` 实例。
2. `table_name`：Cloud SQL 数据库中用于存储 LangChain 文档的表名。

```python
from langchain_core.documents import Document
from langchain_google_cloud_sql_mssql import MSSQLDocumentSaver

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
saver = MSSQLDocumentSaver(engine=engine, table_name=TABLE_NAME)
saver.add_documents(test_docs)
```

### 加载文档 {#load-documents}

使用 `MSSQLLoader.load()` 或 `MSSQLLoader.lazy_load()` 加载 LangChain 文档。`lazy_load` 返回一个生成器，仅在迭代时查询数据库。与 `MSSQLDocumentSaver` 一样，初始化加载器时需要提供以下参数：

1. `engine`：`MSSQLEngine` 实例。
2. `table_name`：Cloud SQL 数据库中用于存储 LangChain 文档的表名。

```python
from langchain_google_cloud_sql_mssql import MSSQLLoader

loader = MSSQLLoader(engine=engine, table_name=TABLE_NAME)
docs = loader.lazy_load()
for doc in docs:
    print("Loaded documents:", doc)
```

### 通过查询加载文档 {#load-documents-via-query}

除了从表中加载文档，也可以从 SQL 查询生成的视图中加载。例如：

```python
from langchain_google_cloud_sql_mssql import MSSQLLoader

loader = MSSQLLoader(
    engine=engine,
    query=f"select * from \"{TABLE_NAME}\" where JSON_VALUE(langchain_metadata, '$.fruit_id') = 1;",
)
onedoc = loader.load()
onedoc
```

SQL 查询生成的视图可以使用不同于默认表的结构。此时，MSSQLLoader 的行为与从非默认结构的表中加载文档相同。请参阅[自定义加载的文档正文和元数据](#load-documents-with-customized-document-page-content-and-metadata)。

### 删除文档 {#delete-documents}

使用 `MSSQLDocumentSaver.delete(<documents>)` 从 SQL Server 表中删除一组 LangChain 文档。

对于使用默认表结构（page_content、langchain_metadata）的表，删除条件如下：

如果列表中存在一个 `document`，且满足以下条件，则删除相应的 `row`：

* `document.page_content` 等于 `row[page_content]`。
* `document.metadata` 等于 `row[langchain_metadata]`。

```python
from langchain_google_cloud_sql_mssql import MSSQLLoader

loader = MSSQLLoader(engine=engine, table_name=TABLE_NAME)
docs = loader.load()
print("Documents before delete:", docs)
saver.delete(onedoc)
print("Documents after delete:", loader.load())
```

## 高级用法 {#advanced-usage}

### 自定义加载的文档正文和元数据 {#load-documents-with-customized-document-page-content-and-metadata}

先创建一个使用非默认结构的示例表，然后填入一些示例数据。

```python
import sqlalchemy

with engine.connect() as conn:
    conn.execute(sqlalchemy.text(f'DROP TABLE IF EXISTS "{TABLE_NAME}"'))
    conn.commit()
    conn.execute(
        sqlalchemy.text(
            f"""
            IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[{TABLE_NAME}]') AND type in (N'U'))
                BEGIN
                    CREATE TABLE [dbo].[{TABLE_NAME}](
                        fruit_id INT IDENTITY(1,1) PRIMARY KEY,
                        fruit_name VARCHAR(100) NOT NULL,
                        variety VARCHAR(50),
                        quantity_in_stock INT NOT NULL,
                        price_per_unit DECIMAL(6,2) NOT NULL,
                        organic BIT NOT NULL
                    )
                END
            """
        )
    )
    conn.execute(
        sqlalchemy.text(
            f"""
            INSERT INTO "{TABLE_NAME}" (fruit_name, variety, quantity_in_stock, price_per_unit, organic)
            VALUES
                ('Apple', 'Granny Smith', 150, 0.99, 1),
                ('Banana', 'Cavendish', 200, 0.59, 0),
                ('Orange', 'Navel', 80, 1.29, 1);
            """
        )
    )
    conn.commit()
```

如果仍使用 `MSSQLLoader` 的默认参数从示例表加载 LangChain 文档，文档的 `page_content` 将取自表的第一列，`metadata` 由其余所有列的键值对组成。

```python
loader = MSSQLLoader(
    engine=engine,
    table_name=TABLE_NAME,
)
loader.load()
```

初始化 `MSSQLLoader` 时，可设置 `content_columns` 和 `metadata_columns`，指定要加载的正文和元数据。

1. `content_columns`：写入文档 `page_content` 的列。
2. `metadata_columns`：写入文档 `metadata` 的列。

在此示例中，`content_columns` 指定列的值会用空格拼接成字符串，作为加载文档的 `page_content`。文档的 `metadata` 只包含 `metadata_columns` 所指定列的键值对。

```python
loader = MSSQLLoader(
    engine=engine,
    table_name=TABLE_NAME,
    content_columns=[
        "variety",
        "quantity_in_stock",
        "price_per_unit",
        "organic",
    ],
    metadata_columns=["fruit_id", "fruit_name"],
)
loader.load()
```

### 保存包含自定义正文和元数据的文档 {#save-document-with-customized-page-content-&-metadata}

要将 LangChain 文档保存到含有自定义元数据字段的表，先使用 `MSSQLEngine.init_document_table()` 创建该表，并指定所需的 `metadata_columns` 列表。本示例创建的表包含以下列：

* description（类型：text）：存储水果简介。
* fruit_name（类型：text）：存储水果名称。
* organic（类型：tinyint(1)）：表示水果是否为有机种植。
* other_metadata（类型：JSON）：存储水果的其他元数据。

可以使用以下参数调用 `MSSQLEngine.init_document_table()` 来创建表：

1. `table_name`：Cloud SQL 数据库中用于存储 LangChain 文档的表名。
2. `metadata_columns`：所需元数据列的列表，每项为 `sqlalchemy.Column`。
3. `content_column`：存储 LangChain 文档 `page_content` 的列名。默认值为 `page_content`。
4. `metadata_json_column`：存储 LangChain 文档额外 `metadata` 的 JSON 列的名称。默认值为 `langchain_metadata`。

```python
engine.init_document_table(
    TABLE_NAME,
    metadata_columns=[
        sqlalchemy.Column(
            "fruit_name",
            sqlalchemy.UnicodeText,
            primary_key=False,
            nullable=True,
        ),
        sqlalchemy.Column(
            "organic",
            sqlalchemy.Boolean,
            primary_key=False,
            nullable=True,
        ),
    ],
    content_column="description",
    metadata_json_column="other_metadata",
    overwrite_existing=True,
)
```

使用 `MSSQLDocumentSaver.add_documents(<documents>)` 保存文档。在本示例中：

* `document.page_content` 会保存到 `description` 列。
* `document.metadata.fruit_name` 会保存到 `fruit_name` 列。
* `document.metadata.organic` 会保存到 `organic` 列。
* `document.metadata.fruit_id` 会以 JSON 格式保存到 `other_metadata` 列。

```python
test_docs = [
    Document(
        page_content="Granny Smith 150 0.99",
        metadata={"fruit_id": 1, "fruit_name": "Apple", "organic": 1},
    ),
]
saver = MSSQLDocumentSaver(
    engine=engine,
    table_name=TABLE_NAME,
    content_column="description",
    metadata_json_column="other_metadata",
)
saver.add_documents(test_docs)
```

```python
with engine.connect() as conn:
    result = conn.execute(sqlalchemy.text(f'select * from "{TABLE_NAME}";'))
    print(result.keys())
    print(result.fetchall())
```

### 删除包含自定义正文和元数据的文档 {#delete-documents-with-customized-page-content-&-metadata}

也可以使用 `MSSQLDocumentSaver.delete(<documents>)` 从带有自定义元数据列的表中删除文档。删除条件如下：

如果列表中存在一个 `document`，且满足以下条件，则删除相应的 `row`：

* `document.page_content` 等于 `row[page_content]`。
* 对于 `document.metadata` 中的每个元数据字段 `k`：
  * `document.metadata[k]` 等于 `row[k]` 或 `document.metadata[k]` 等于 `row[langchain_metadata][k]`。
* `row` 不包含在 `document.metadata` 中不存在的额外元数据字段。

```python
loader = MSSQLLoader(engine=engine, table_name=TABLE_NAME)
docs = loader.load()
print("Documents before delete:", docs)
saver.delete(docs)
print("Documents after delete:", loader.load())
```
