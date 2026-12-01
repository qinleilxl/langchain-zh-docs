---
title: "Azure database for postgresql - flexible server integration"
titleZh: "Azure Database for PostgreSQL 灵活服务器向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/azure_db_for_postgresql"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Azure Database for PostgreSQL 灵活服务器向量存储。"
integration:
  name: Azure database for postgresql - flexible server
  pypi: langchain-azure-postgresql
---

# Azure Database for PostgreSQL 灵活服务器向量存储集成

[Azure Database for PostgreSQL 灵活服务器](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/service-overview) 是基于开源 Postgres 引擎的关系数据库服务。这项完全托管的数据库服务能够处理关键业务工作负载，并提供可预期的性能、安全性、高可用性和动态扩展。

本指南介绍如何使用集成的[向量数据库](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-use-pgvector)将文档存入集合、创建索引并执行向量搜索。查询通过使用余弦距离、L2（欧氏距离）和 IP（内积）等度量的近似最近邻算法查找接近查询向量的文档。

## 向量支持 {#vector-support}

Azure Database for PostgreSQL 灵活服务器可以在 PostgreSQL 中高效存储和查询数百万个向量嵌入，并帮助将 AI 用例从概念验证扩展到生产：

* 使用熟悉的 SQL 界面查询向量嵌入和关系数据。
* 使用 [DiskANN 索引算法](https://aka.ms/pg-diskann-docs)增强 `pgvector`，在超过 1 亿个向量中进行更快、更准确的相似性搜索。
* 将关系元数据、向量嵌入和时序数据整合到一个数据库中，简化操作。
* 利用成熟的 PostgreSQL 生态和 Azure 云，提供复制、高可用等企业级功能。

## 身份验证 {#authentication}

Azure Database for PostgreSQL 灵活服务器支持基于密码的身份验证，也支持 [Microsoft Entra](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-azure-ad-authentication)（原 Azure Active Directory）身份验证。

Entra 身份验证允许使用 Entra 身份登录 PostgreSQL 服务器，无需再为数据库用户单独管理用户名和密码，
并可沿用其他 Azure 服务的安全机制。

本指南可使用任一身份验证方式。可在笔记本后面的步骤配置是否使用 Entra 身份验证。

## 配置 {#setup}

Azure Database for PostgreSQL 基于开源 Postgres。该集成使用专门的 [`langchain-azure-postgresql`](https://pypi.org/project/langchain-azure-postgresql/) 包，提供 DiskANN 索引、Microsoft Entra 身份验证等优化支持。

首先安装合作伙伴软件包：

```python
pip install -qU langchain-azure-postgresql langchain-openai azure-identity
```

### 启用 pgvector {#enable-pgvector}

请参阅 Azure Database for PostgreSQL 的[启用说明](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-use-pgvector)。

### 配置凭据 {#set-up-credentials}

运行此笔记本需要获取 Azure Database for PostgreSQL 的[连接参数](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/quickstart-create-server-portal#get-the-connection-information)，并将它们设为环境变量。

如果要使用 Microsoft Entra 身份验证，请将 `USE_ENTRA_AUTH` 标志设为 `True`。使用 Entra 时只需要提供主机和数据库名称。使用密码验证时，还需设置用户名和密码。

```python
import getpass
import os

USE_ENTRA_AUTH = True

# Supply the connection details for the database
os.environ["DBHOST"] = "REPLACE_WITH_SERVER_NAME"
os.environ["DBNAME"] = "REPLACE_WITH_DATABASE_NAME"
os.environ["SSLMODE"] = "require"

if not USE_ENTRA_AUTH:
    # If using a username and password, supply them here
    os.environ["DBUSER"] = "REPLACE_WITH_USERNAME"
    os.environ["DBPASSWORD"] = getpass.getpass("Database Password:")
```

### 配置 `AzureOpenAIEmbeddings` {#setup-azureopenaiembeddings}

```python
os.environ["AZURE_OPENAI_ENDPOINT"] = "REPLACE_WITH_AZURE_OPENAI_ENDPOINT"
os.environ["AZURE_OPENAI_API_KEY"] = getpass.getpass("Azure OpenAI API Key:")
```

```python
AZURE_OPENAI_ENDPOINT = os.environ["AZURE_OPENAI_ENDPOINT"]
AZURE_OPENAI_API_KEY = os.environ["AZURE_OPENAI_API_KEY"]

from langchain_openai import AzureOpenAIEmbeddings

embeddings = AzureOpenAIEmbeddings(
    model="text-embedding-3-small",
    api_key=AZURE_OPENAI_API_KEY,
    azure_endpoint=AZURE_OPENAI_ENDPOINT,
    azure_deployment="text-embedding-3-small",
)
```

## 初始化 {#initialization}

### 使用 Microsoft Entra 身份验证 {#use-microsoft-entra-authentication}

以下几节演示如何设置 LangChain 以使用 Microsoft Entra 身份验证。LangChain Azure Postgres 包中的 `AzurePGConnectionPool` 类通过 `azure.identity` 库的 `DefaultAzureCredential` 获取 Azure Database for PostgreSQL 服务的令牌。

可以通过 `connection` 参数将连接传给 LangChain 向量存储 `AzurePGVectorStore`。

#### 登录 Azure {#sign-in-to-azure}

要登录 Azure，请确保已安装 [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)，然后在终端运行以下命令：

```bash
az login
```

登录后，下面的代码即可获取令牌。

```python
from langchain_azure_postgresql.common import (
    BasicAuth,
    AzurePGConnectionPool,
    ConnectionInfo,
)
from langchain_azure_postgresql.langchain import AzurePGVectorStore

entra_connection_pool = AzurePGConnectionPool(
    azure_conn_info=ConnectionInfo(
        host=os.environ["DBHOST"], dbname=os.environ["DBNAME"]
    )
)
```

### 密码身份验证 {#password-authentication}

如果不使用 Microsoft Entra 身份验证，可以用 `BasicAuth` 类提供用户名和密码：

```python
basic_auth_connection_pool = AzurePGConnectionPool(
    azure_conn_info=ConnectionInfo(
        host=os.environ["DBHOST"],
        dbname=os.environ["DBNAME"],
        credentials=BasicAuth(
            username=os.environ["DBUSER"],
            password=os.environ["DBPASSWORD"],
        ),
    )
)
```

### 创建向量存储 {#creating-the-vector-store}

```python
from langchain_core.documents import Document
from langchain_azure_postgresql.langchain import AzurePGVectorStore

table_name = "my_docs"

# The connection is either using Entra ID or Basic Auth
connection = entra_connection_pool if USE_ENTRA_AUTH else basic_auth_connection_pool

vector_store = AzurePGVectorStore(
    embedding=embeddings,
    table_name=table_name,
    connection=connection,
)
```

```text
Metadata columns are specified as a string, defaulting to 'jsonb' type.
Embedding type is not specified, defaulting to 'vector'.
Embedding dimension is not specified, defaulting to 1536.
Embedding index is not specified, defaulting to 'DiskANN' with 'vector_cosine_ops' opclass.
```

## 配置向量存储参数 {#configuring-vector-store-parameters}

初始化 `AzurePGVectorStore` 时，可以覆盖元数据类型、嵌入维数、索引类型等默认参数，以便针对具体用例和数据调整向量存储。

**主要配置项：**

- `metadata_column_type`：元数据列的类型，默认为 `'jsonb'`，也可设置为 `'jsonb'`、`'text'` 等。
- `embedding_column_type`：嵌入列的类型，默认为 `'vector'`。
- `embedding_dimension`：嵌入向量的维数，默认为 `1536`。
- `embedding_index_type`：向量搜索索引类型，默认为 `'DiskANN'`，其他选项可能包括 `'ivfflat'` 和 `'hnsw'` 等。
- `embedding_index_opclass`：索引的运算符类，默认为 `'vector_cosine_ops'`。

**示例：**

```python
vector_store = AzurePGVectorStore(
    embedding=embeddings,
    table_name=table_name,
    connection=connection,
    metadata_column_type="jsonb",           # or "text"
    embedding_column_type="vector",
    embedding_dimension=768,                # set to match your model's output
    embedding_index_type="DiskANN",         # or "ivfflat", "hnsw", etc.
    embedding_index_opclass="vector_cosine_ops",  # or "vector_l2_ops", etc.
)
```

## 初始化 DiskANN 向量索引以提高搜索效率 {#initialize-the-diskann-vector-index-for-more-efficient-vector-search}

[DiskANN](https://aka.ms/pg-diskann-blog) 是可扩展的近似最近邻搜索算法，能高效处理各种规模的向量搜索。即使面对十亿个向量点的数据集，也能提供高召回率、高每秒查询数和低查询延迟，适合处理大规模数据。

```python
vector_store.create_index()
```

```text
True
```

## 管理向量存储 {#manage-vector-store}

### 添加条目 {#add-items}

注意，按 ID 添加文档会覆盖已有的同 ID 文档。

```python
docs = [
    Document(
        page_content="there are cats in the pond",
        metadata={"doc_id": 1, "location": "pond", "topic": "animals"},
    ),
    Document(
        page_content="ducks are also found in the pond",
        metadata={"doc_id": 2, "location": "pond", "topic": "animals"},
    ),
    Document(
        page_content="fresh apples are available at the market",
        metadata={"doc_id": 3, "location": "market", "topic": "food"},
    ),
    Document(
        page_content="the market also sells fresh oranges",
        metadata={"doc_id": 4, "location": "market", "topic": "food"},
    ),
    Document(
        page_content="the new art exhibit is fascinating",
        metadata={"doc_id": 5, "location": "museum", "topic": "art"},
    ),
    Document(
        page_content="a sculpture exhibit is also at the museum",
        metadata={"doc_id": 6, "location": "museum", "topic": "art"},
    ),
    Document(
        page_content="a new coffee shop opened on Main Street",
        metadata={"doc_id": 7, "location": "Main Street", "topic": "food"},
    ),
    Document(
        page_content="the book club meets at the library",
        metadata={"doc_id": 8, "location": "library", "topic": "reading"},
    ),
    Document(
        page_content="the library hosts a weekly story time for kids",
        metadata={"doc_id": 9, "location": "library", "topic": "reading"},
    ),
    Document(
        page_content="a cooking class for beginners is offered at the community center",
        metadata={"doc_id": 10, "location": "community center", "topic": "classes"},
    ),
]

uuids = vector_store.add_documents(docs)
uuids
```

```python
['00e2cfe6-6e58-4733-9ebf-a708fd16488a',
 '224a22a8-567f-4e12-ac0f-5cfe4f0a4480',
 '62058e25-8f5e-4388-81c2-a5b7348ffef0',
 '1d37d282-504d-4d28-855a-8d39694b0265',
 '1fffcd2e-6fce-423f-bac3-ee5dc9084673',
 'b99efbab-2247-418f-b80d-d865f01d3c9e',
 'd2a86d1b-5d81-4c53-b3d2-a6b1e5189a3f',
 'a9577242-823e-42bc-9b0f-01670dbec190',
 'eaa45ae8-a84b-46eb-8a27-bf8652148d17',
 '7d7f04fd-6fb8-4a29-8708-b9f835ef270a']
```

### 更新条目 {#update-items}

```python
updated_docs = [
    Document(
        page_content="Updated - cooking class for beginners is offered at the community center",
        metadata={"doc_id": 10, "location": "community center", "topic": "classes"},
        id=uuids[-1],
    )
]
vector_store.add_documents(updated_docs, ids=[uuids[-1]], on_conflict_update=True)
```

```python
['7d7f04fd-6fb8-4a29-8708-b9f835ef270a']
```

### 检索条目 {#retrieve-items}

```python
vector_store.get_by_ids([str(uuids[3])])
```

```text
[Document(id='1d37d282-504d-4d28-855a-8d39694b0265', metadata={'topic': 'food', 'doc_id': 4, 'location': 'market'}, page_content='the market also sells fresh oranges')]
```

### 删除条目 {#delete-items}

```python
vector_store.delete(ids=[uuids[3]])
```

```text
True
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，即可在链或智能体中查询向量存储。

### 过滤 {#filtering}

可以通过 [LangChain Azure PostgreSQL](https://pypi.org/project/langchain-azure-postgresql/) 包中的 `FilterCondition`、`OrFilter` 和 `AndFilter` 对文档元数据字段添加筛选条件：

| 运算符 | 含义或类别 |
| -------- | ------------------------------- |
| `=` | 等于 |
| `!=` | 不等于 |
| `<` | 小于 |
| `<=` | 小于或等于 |
| `>` | 大于 |
| `>=` | 大于或等于 |
| `in` | 特殊条件：包含于（in） |
| `not in` | 特殊条件：不包含于（not in） |
| `is null` | 特殊条件：为空（is null） |
| `is not null` | 特殊条件：不为空（is not null） |
| `between` | 特殊条件：处于两者之间（between） |
| `not between` | 特殊条件：不处于两者之间（not between） |
| `like` | 文本匹配（like） |
| `ilike` | 不区分大小写的文本匹配（like） |
| `AND` | 逻辑与（and） |
| `OR` | 逻辑或（or） |

### 直接查询 {#query-directly}

可以按以下方式执行简单的相似性搜索：

```python
from langchain_azure_postgresql import FilterCondition, AndFilter

results = vector_store.similarity_search(
    "kitty",
    k=10,
    filter=FilterCondition(
        column="(metadata->>'doc_id')::int",
        operator="in",
        value=[1, 5, 2, 9],
    ),
)

for doc in results:
    print("* " + doc.page_content + " [" + str(doc.metadata) + "]")
```

```text
* there are cats in the pond [{'topic': 'animals', 'doc_id': 1, 'location': 'pond'}]
* ducks are also found in the pond [{'topic': 'animals', 'doc_id': 2, 'location': 'pond'}]
* the new art exhibit is fascinating [{'topic': 'art', 'doc_id': 5, 'location': 'museum'}]
* the library hosts a weekly story time for kids [{'topic': 'reading', 'doc_id': 9, 'location': 'library'}]
```

以下示例演示如何使用逻辑 `AND` 过滤条件：

```python
results = vector_store.similarity_search(
    "ducks",
    k=10,
    filter=AndFilter(
        AND=[
            FilterCondition(
                column="(metadata->>'doc_id')::int",
                operator="in",
                value=[1, 5, 2, 9],
            ),
            FilterCondition(
                column="metadata->>'location'",
                operator="in",
                value=["pond", "market"],
            ),
        ]
    ),
)

for doc in results:
    print("* " + doc.page_content + " [" + str(doc.metadata) + "]")
```

```text
* ducks are also found in the pond [{'topic': 'animals', 'doc_id': 2, 'location': 'pond'}]
* there are cats in the pond [{'topic': 'animals', 'doc_id': 1, 'location': 'pond'}]
```

如果想执行相似性搜索并获取对应的分数，可以运行：

```python
results = vector_store.similarity_search_with_score(query="cats", k=1)
for doc, score in results:
    print(f"* [SIM={score:3f}] {doc.page_content} [{doc.metadata}]")
```

```text
* [SIM=0.528167] there are cats in the pond [{'topic': 'animals', 'doc_id': 1, 'location': 'pond'}]
```

### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = vector_store.as_retriever(search_kwargs={"k": 1})
retriever.invoke("kitty")
```

```text
[Document(id='00e2cfe6-6e58-4733-9ebf-a708fd16488a', metadata={'topic': 'animals', 'doc_id': 1, 'location': 'pond'}, page_content='there are cats in the pond')]
```

若要在向量存储上执行最大边际相关性搜索：

```python
results = vector_store.max_marginal_relevance_search(
    "query about cats",
    k=10,
    lambda_mult=0.5,
    filter=FilterCondition(
        column="(metadata->>'doc_id')::int",
        operator="in",
        value=[1, 2, 5, 9],
    ),
)

for doc in results:
    print("* " + doc.page_content + " [" + str(doc.metadata) + "]")
```

```text
* there are cats in the pond [{'topic': 'animals', 'doc_id': 1, 'location': 'pond'}]
* the new art exhibit is fascinating [{'topic': 'art', 'doc_id': 5, 'location': 'museum'}]
* the library hosts a weekly story time for kids [{'topic': 'reading', 'doc_id': 9, 'location': 'library'}]
* ducks are also found in the pond [{'topic': 'animals', 'doc_id': 2, 'location': 'pond'}]
```

`AzurePGVectorStore` 向量存储支持的所有搜索方式请参阅[文档](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-postgresql)。

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

## API 参考 {#api-reference}

有关 `AzurePGVectorStore` 所有功能和配置的详细说明，请参阅 API 参考：https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-postgresql/src/langchain_azure_postgresql/langchain
