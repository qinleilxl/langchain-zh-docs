---
title: "Oracle AI vector search - integration"
titleZh: "Oracle AI 向量搜索集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/oracle"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Oracle AI vector search - 向量存储。"
integration:
  name: Oracle AI Database
  pypi: langchain-oracledb
  featured: true
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: true
  async_api: true
  passes_standard_tests: true
  multi_tenancy: false
  ids_in_add_documents: true
---

# Oracle AI 向量搜索集成

Oracle AI Database 支持按**含义**（语义）查询数据的 AI 工作负载，不局限于关键词匹配。它在同一系统内结合**非结构化内容的语义搜索**和**业务数据的关系过滤**。因此，可构建 RAG 等检索工作流，无需另行引入向量数据库，也不会将数据分散在多个平台。

本指南演示如何使用 `OracleVS`（Oracle AI Vector Search 的 LangChain 向量存储集成）完成以下操作：

- 将文档和嵌入写入 Oracle。
- 执行相似性搜索。
- 创建 HNSW 和 IVF 索引。
- 使用元数据过滤实现高级检索。
- 在 Oracle Database 26ai 启用混合搜索（关键词 + 语义）。
- 使用 Oracle Text 执行全文搜索。

### 前提条件 {#prerequisites}

安装 `langchain-oracledb`。`python-oracledb` 驱动会作为依赖自动安装。

```bash pip
pip install -qU langchain-oracledb
```
```bash uv
uv add langchain-oracledb
```

### 连接到 Oracle Database {#connect-to-oracle-database}

以下示例代码演示如何连接到 Oracle Database。默认情况下，python-oracledb 在「Thin」模式下运行，直接连接到 Oracle Database，不需要 Oracle Client 库。使用这些库时可使用额外功能，此时 python-oracledb 在「Thick」模式下运行。两种模式都提供全面的功能，支持 Python Database API v2.0 规范。各模式支持的功能请参阅此[指南](https://python-oracledb.readthedocs.io/en/latest/user_guide/appendix_a.html#featuresummary)。如果无法使用 Thin 模式，可以切换到 Thick 模式。

```python
import oracledb

# Please update with your username, password, hostname, port and service_name
username = "<username>"
password = "<password>"
dsn = "<hostname>:<port>/<service_name>"

connection = oracledb.connect(user=username, password=password, dsn=dsn)
print("Connection successful!")
```

### 导入必需的依赖 {#import-the-required-dependencies}


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_oracledb.vectorstores import oraclevs
from langchain_oracledb.vectorstores.oraclevs import OracleVS
from langchain_community.vectorstores.utils import DistanceStrategy
from langchain_core.documents import Document
from langchain_huggingface import HuggingFaceEmbeddings
```

### 加载文档 {#load-documents}

```python
# Define a list of documents (The examples below are 5 random documents from Oracle Concepts Manual )

documents_json_list = [
    {
        "id": "cncpt_15.5.3.2.2_P4",
        "text": "If the answer to any preceding questions is yes, then the database stops the search and allocates space from the specified tablespace; otherwise, space is allocated from the database default shared temporary tablespace.",
        "link": "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html#GUID-5387D7B2-C0CA-4C1E-811B-C7EB9B636442",
    },
    {
        "id": "cncpt_15.5.5_P1",
        "text": "A tablespace can be online (accessible) or offline (not accessible) whenever the database is open.\nA tablespace is usually online so that its data is available to users. The SYSTEM tablespace and temporary tablespaces cannot be taken offline.",
        "link": "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html#GUID-D02B2220-E6F5-40D9-AFB5-BC69BCEF6CD4",
    },
    {
        "id": "cncpt_22.3.4.3.1_P2",
        "text": "The database stores LOBs differently from other data types. Creating a LOB column implicitly creates a LOB segment and a LOB index. The tablespace containing the LOB segment and LOB index, which are always stored together, may be different from the tablespace containing the table.\nSometimes the database can store small amounts of LOB data in the table itself rather than in a separate LOB segment.",
        "link": "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/concepts-for-database-developers.html#GUID-3C50EAB8-FC39-4BB3-B680-4EACCE49E866",
    },
    {
        "id": "cncpt_22.3.4.3.1_P3",
        "text": "The LOB segment stores data in pieces called chunks. A chunk is a logically contiguous set of data blocks and is the smallest unit of allocation for a LOB. A row in the table stores a pointer called a LOB locator, which points to the LOB index. When the table is queried, the database uses the LOB index to quickly locate the LOB chunks.",
        "link": "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/concepts-for-database-developers.html#GUID-3C50EAB8-FC39-4BB3-B680-4EACCE49E866",
    },
]
```

```python
# Create LangChain Documents

documents_langchain = []

for doc in documents_json_list:
    metadata = {"id": doc["id"], "link": doc["link"]}
    doc_langchain = Document(page_content=doc["text"], metadata=metadata)
    documents_langchain.append(doc_langchain)
```

### 使用不同的距离度量创建向量存储 {#create-vector-stores-with-different-distance-metrics}

首先用不同的距离函数创建三个向量存储。由于还没有创建索引，目前只会创建表。后面将使用这些向量存储创建 HNSW 索引。有关 Oracle AI Vector Search 支持的不同索引类型，请参阅以下[指南](https://docs.oracle.com/en/database/oracle/oracle-database/23/vecse/manage-different-categories-vector-indexes.html)。

手动连接 Oracle Database 后，可以看到三张表：
`Documents_DOT`、`Documents_COSINE` 和 `Documents_EUCLIDEAN`。

接下来另建 `Documents_DOT_IVF`、`Documents_COSINE_IVF` 和 `Documents_EUCLIDEAN_IVF` 三张表，
用来创建 IVF 索引，而非 HNSW 索引。

```python
# Ingest documents into Oracle Vector Store using different distance strategies

# When using our API calls, start by initializing your vector store with a subset of your documents
# through from_documents(), then incrementally add more documents using add_texts().
# This approach prevents system overload and ensures efficient document processing.

model = HuggingFaceEmbeddings(model_name="sentence-transformers/all-mpnet-base-v2")

vector_store_dot = OracleVS.from_documents(
    documents_langchain,
    model,
    client=connection,
    table_name="Documents_DOT",
    distance_strategy=DistanceStrategy.DOT_PRODUCT,
)
vector_store_max = OracleVS.from_documents(
    documents_langchain,
    model,
    client=connection,
    table_name="Documents_COSINE",
    distance_strategy=DistanceStrategy.COSINE,
)
vector_store_euclidean = OracleVS.from_documents(
    documents_langchain,
    model,
    client=connection,
    table_name="Documents_EUCLIDEAN",
    distance_strategy=DistanceStrategy.EUCLIDEAN_DISTANCE,
)

# Ingest documents into Oracle Vector Store using different distance strategies
vector_store_dot_ivf = OracleVS.from_documents(
    documents_langchain,
    model,
    client=connection,
    table_name="Documents_DOT_IVF",
    distance_strategy=DistanceStrategy.DOT_PRODUCT,
)
vector_store_max_ivf = OracleVS.from_documents(
    documents_langchain,
    model,
    client=connection,
    table_name="Documents_COSINE_IVF",
    distance_strategy=DistanceStrategy.COSINE,
)
vector_store_euclidean_ivf = OracleVS.from_documents(
    documents_langchain,
    model,
    client=connection,
    table_name="Documents_EUCLIDEAN_IVF",
    distance_strategy=DistanceStrategy.EUCLIDEAN_DISTANCE,
)
```

### 添加和删除文本，以及基本的相似性搜索 {#add-and-delete-operations-for-texts-along-with-basic-similarity-search}

```python
def manage_texts(vector_stores):
    """
    Adds texts to each vector store, demonstrates error handling for duplicate additions,
    and performs deletion of texts. Showcases similarity searches and index creation for each vector store.

    Args:
    - vector_stores (list): A list of OracleVS instances.
    """
    texts = ["Rohan", "Shailendra"]
    metadata = [
        {"id": "100", "link": "Document Example Test 1"},
        {"id": "101", "link": "Document Example Test 2"},
    ]

    for i, vs in enumerate(vector_stores, start=1):
        # Adding texts
        try:
            vs.add_texts(texts, metadata)
            print(f"\n\n\nAdd texts complete for vector store {i}\n\n\n")
        except Exception as ex:
            print(f"\n\n\nExpected error on duplicate add for vector store {i}\n\n\n")

        # Deleting texts using the value of 'id'
        vs.delete([metadata[0]["id"]])
        print(f"\n\n\nDelete texts complete for vector store {i}\n\n\n")

        # Similarity search
        results = vs.similarity_search("How are LOBS stored in Oracle Database", 2)
        print(f"\n\n\nSimilarity search results for vector store {i}: {results}\n\n\n")


vector_store_list = [
    vector_store_dot,
    vector_store_max,
    vector_store_euclidean,
    vector_store_dot_ivf,
    vector_store_max_ivf,
    vector_store_euclidean_ivf,
]
manage_texts(vector_store_list)
```

### 使用特定参数创建索引 {#index-creation-with-specific-parameters}

```python
def create_search_indices(connection):
    """
    Creates search indices for the vector stores, each with specific parameters tailored to their distance strategy.
    """
    # Index for DOT_PRODUCT strategy
    # Notice we are creating a HNSW index with default parameters
    # This will default to creating a HNSW index with 8 Parallel Workers and use the Default Accuracy used by Oracle AI Vector Search
    oraclevs.create_index(
        connection,
        vector_store_dot,
        params={"idx_name": "hnsw_idx1", "idx_type": "HNSW"},
    )

    # Index for COSINE strategy with specific parameters
    # Notice we are creating a HNSW index with parallel 16 and Target Accuracy Specification as 97 percent
    oraclevs.create_index(
        connection,
        vector_store_max,
        params={
            "idx_name": "hnsw_idx2",
            "idx_type": "HNSW",
            "accuracy": 97,
            "parallel": 16,
        },
    )

    # Index for EUCLIDEAN_DISTANCE strategy with specific parameters
    # Notice we are creating a HNSW index by specifying Power User Parameters which are neighbors = 64 and efConstruction = 100
    oraclevs.create_index(
        connection,
        vector_store_euclidean,
        params={
            "idx_name": "hnsw_idx3",
            "idx_type": "HNSW",
            "neighbors": 64,
            "efConstruction": 100,
        },
    )

    # Index for DOT_PRODUCT strategy with specific parameters
    # Notice we are creating an IVF index with default parameters
    # This will default to creating an IVF index with 8 Parallel Workers and use the Default Accuracy used by Oracle AI Vector Search
    oraclevs.create_index(
        connection,
        vector_store_dot_ivf,
        params={
            "idx_name": "ivf_idx1",
            "idx_type": "IVF",
        },
    )

    # Index for COSINE strategy with specific parameters
    # Notice we are creating an IVF index with parallel 32 and Target Accuracy Specification as 90 percent
    oraclevs.create_index(
        connection,
        vector_store_max_ivf,
        params={
            "idx_name": "ivf_idx2",
            "idx_type": "IVF",
            "accuracy": 90,
            "parallel": 32,
        },
    )

    # Index for EUCLIDEAN_DISTANCE strategy with specific parameters
    # Notice we are creating an IVF index by specifying Power User Parameters which is neighbor_part = 64
    oraclevs.create_index(
        connection,
        vector_store_euclidean_ivf,
        params={"idx_name": "ivf_idx3", "idx_type": "IVF", "neighbor_part": 64},
    )

    print("Index creation complete.")


create_search_indices(connection)
```

### 高级搜索 {#advanced-search}

Oracle Database 23ai 支持预过滤、检索中过滤和后过滤，以增强 AI Vector Search 功能。这些机制可以在向量相似性搜索之前、期间和之后应用约束，从而提高性能和准确性。

Oracle 23ai 过滤功能的要点：

1. 预过滤
   在执行向量相似性搜索之前，应用传统 SQL 过滤条件缩小数据集。
   这样可减少 AI 算法处理的数据量，提高效率。
2. 检索中过滤
   使用 AI Vector Search，借助优化的索引和算法，直接在向量嵌入上执行相似性搜索。
   根据向量相似度高效过滤结果，无需扫描整个数据集。
3. 后过滤
   向量相似性搜索之后，应用额外的 SQL 过滤条件进一步筛选结果。
   可以按业务逻辑或其他元数据条件进一步缩小范围。

**为什么要这样做？**

- 优化性能：预过滤可显著缩短查询执行时间，使大规模数据集的搜索更高效。
- 提高准确性：检索中过滤可确保向量搜索有语义依据，提高结果质量。

#### 过滤条件详解 {#filter-details}

`OracleVS` 支持通过 `filter` 参数对 `metadata` 字段应用过滤条件。可根据不同条件选择数据并缩小范围。

**可用的过滤运算符：**

| 运算符 | 说明 |
|----------------------------|--------------------------------------------------------------------------------------------------------------|
| `\$exists` | 字段存在。 |
| `\$eq` | 字段值等于操作数（`=`）。 |
| `\$ne` | 字段存在且字段值不等于操作数（`!=`）。 |
| `\$gt` | 字段值大于操作数（`>`）。 |
| `\$lt` | 字段值小于操作数（`<`）。 |
| `\$gte` | 字段值大于或等于操作数（`>=`）。 |
| `\$lte` | 字段值小于或等于操作数（`<=`）。 |
| `\$between` | 字段值介于操作数数组中的两个值之间（包含边界）。 |
| `\$startsWith` | 字段值以操作数开头。 |
| `\$hasSubstring` | 字段值包含操作数作为子字符串。 |
| `\$instr` | 字段值包含操作数作为子字符串。 |
| `\$regex` | 字段值匹配给定的正则表达式模式。 |
| `\$like` | 字段值匹配操作数模式（采用类似 SQL 的语法）。 |
| `\$in` | 字段值等于操作数数组中的至少一个值。 |
| `\$nin` | 字段存在但其值不等于操作数数组中的任何值，或者字段不存在。 |
| `\$all` | 字段值为包含操作数数组所有元素的数组，或者为匹配单个操作数的标量。 |

- 可以使用逻辑运算符组合这些过滤条件：

| 逻辑运算符 | 说明 |
|--------------------|----------------------|
| `\$and` | 逻辑与（AND） |
| `\$or` | 逻辑或（OR） |
| `\$nor` | 逻辑或非（NOR） |

**过滤条件示例：**

```json
{
  "age": 65,
  "name": {"$regex": "*rk"},
  "$or": [
    {
      "$and": [
        {"name": "Jason"},
        {"drinks": {"$in": ["tea", "soda"]}}
      ]
    },
    {
      "$nor": [
        {"age": {"$lt": 65}},
        {"name": "Jason"}
      ]
    }
  ]
}
```

**其他使用提示：**

- 如果必须满足对象中的所有过滤条件，可以省略 `$and`。以下两种写法等价：

```json
{ "$and": [
    { "name": { "$startsWith": "Fred" } },
    { "salary": { "$gt": 10000, "$lte": 20000 } }
]}
```

```json
{
  "name": { "$startsWith": "Fred" },
  "salary": { "$gt": 10000, "$lte": 20000 }
}
```

- `$not` 子句可以对比较运算符取反：

```json
{ "address.zip": { "$not": { "$eq": "90001" } } }
```

- 使用 `field: scalar` 等同于 `field: { "$eq": scalar }`：

```json
{ "animal": "cat" }
```

更多过滤条件示例请参阅[测试规范](https://github.com/oracle/langchain-oracle/blob/main/libs/oracledb/tests/integration_tests/vectorstores/test_oraclevs.py)。

```python
# Conduct advanced searches after creating the indices
def conduct_advanced_searches(vector_stores):
    query = "How are LOBS stored in Oracle Database"
    # Constructing a filter for direct comparison against document metadata
    # This filter aims to include documents whose metadata 'id' is exactly '2'
    db_filter = {
        "$and": [
            {"id": "101"},  # FilterCondition
            {
                "$or": [  # FilterGroup
                    {"status": "approved"},
                    {"link": "Document Example Test 2"},
                    {
                        "$and": [  # Nested FilterGroup
                            {"status": "approved"},
                            {"link": "Document Example Test 2"},
                        ]
                    },
                ]
            },
        ]
    }

    for i, vs in enumerate(vector_stores, start=1):
        print(f"\n--- Vector Store {i} Advanced Searches ---")
        # Similarity search without a filter
        print("\nSimilarity search results without filter:")
        print(vs.similarity_search(query, 2))

        # Similarity search with a filter
        print("\nSimilarity search results with filter:")
        print(vs.similarity_search(query, 2, filter=db_filter))

        # Similarity search with relevance score
        print("\nSimilarity search with relevance score:")
        print(vs.similarity_search_with_score(query, 2))

        # Similarity search with relevance score with filter
        print("\nSimilarity search with relevance score with filter:")
        print(vs.similarity_search_with_score(query, 2, filter=db_filter))

        # Max marginal relevance search
        print("\nMax marginal relevance search results:")
        print(vs.max_marginal_relevance_search(query, 2, fetch_k=20, lambda_mult=0.5))

        # Max marginal relevance search with filter
        print("\nMax marginal relevance search results with filter:")
        print(
            vs.max_marginal_relevance_search(
                query, 2, fetch_k=20, lambda_mult=0.5, filter=db_filter
            )
        )


conduct_advanced_searches(vector_store_list)
```

### 混合搜索 {#hybrid-search}

Oracle Database 26ai 支持混合搜索，将关键词（全文）搜索和语义（向量）搜索整合到同一个检索流程中。`langchain-oracledb` 集成提供：

- `OracleVectorizerPreference`：创建混合索引使用的数据库端向量化器首选项。
- `create_hybrid_index` / `acreate_hybrid_index`：创建 HYBRID VECTOR INDEX。
- `OracleHybridSearchRetriever`：在 `OracleVS` 表上执行关键词、语义或混合检索。

#### 前提条件和模型配置 {#prerequisites-and-model-configuration}

使用混合搜索时，请为 `OracleVS` 配置 `OracleEmbeddings`，让向量化器首选项与嵌入配置完全匹配。还可以通过 `OracleVectorizerPreference` 提供额外参数，进一步调优混合向量索引。详情见[文档](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/create_preference.html)。

```python
from langchain_core.documents import Document
from langchain_oracledb.embeddings import OracleEmbeddings
from langchain_oracledb.vectorstores.oraclevs import OracleVS
from langchain_oracledb.retrievers.hybrid_search import (
    OracleVectorizerPreference,
    create_hybrid_index,
    OracleHybridSearchRetriever,
)

# Use OracleEmbeddings (database-resident model shown)
embeddings = OracleEmbeddings(conn=connection, params={"provider": "database", "model": "DB_MODEL"})

# Create/load your vector store
vs = OracleVS(connection, table_name="DOCS", embedding_function=embeddings)

# Create a vectorizer preference
pref = OracleVectorizerPreference.create_preference(
    vector_store=vs, preference_name="PREF_DOCS"
)

# Create a HYBRID VECTOR INDEX
create_hybrid_index(
    connection,
    idx_name="IDX_DOCS_HYB",
    vectorizer_preference=pref
)

# Build a retriever and search
retriever = OracleHybridSearchRetriever(
    vector_store=vs,
    idx_name="IDX_DOCS_HYB",
    search_mode="hybrid",     # "hybrid" | "keyword" | "semantic"
    k=5,
    return_scores=True,       # includes score, text_score, vector_score in metadata
)

docs = retriever.invoke("refund policy for premium plan")
for d in docs:
    print(d.page_content, d.metadata.get("score"), d.metadata.get("text_score"), d.metadata.get("vector_score"))

# Optional cleanup when done with the preference:
# pref.drop_preference()
```

*另一种方式*：创建索引时不显式提供首选项：

- 如果不想管理命名的首选项，可以改为传入 `vector_store`。函数会创建临时首选项，构建索引后自动删除该首选项。

```python
create_hybrid_index(
    connection,
    idx_name="IDX_DOCS_HYB2",
    vector_store=vs,          # mutually exclusive with vectorizer_preference
    params={"parallel": 8},
)
```

说明和提示：

- search_mode 决定使用哪些检索信号：
  - 「keyword」：仅关键词。
  - 「semantic」：仅向量。
  - 「hybrid」（默认）：两者结合。
- 通过检索器的 params 参数传入 `DBMS_HYBRID_VECTOR` 参数。
- `return_scores=True` 会向 Document.metadata 添加总分以及 text_score 和 vector_score 分项分数。
- 可通过 `acreate_hybrid_index` 和 `OracleHybridSearchRetriever.ainvoke` 异步使用。

更多信息：

- [了解混合搜索](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/understand-hybrid-search.html)
- [`CREATE_PREFERENCE` 参考](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/create_preference.html)
- [`CREATE_HYBRID_VECTOR_INDEX` 参考](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/create-hybrid-vector-index.html)
- [`DBMS_HYBRID_VECTOR.SEARCH` 参考](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/search.html)

### 全文搜索（Oracle Text） {#full-text-search-oracle-text}

可以使用 Oracle Text 直接在 Oracle Database 上执行高质量关键词搜索。`langchain-oracledb` 集成提供：

- `create_text_index` / `acreate_text_index`：在一列上创建 Oracle Text `SEARCH INDEX`。
- `OracleTextSearchRetriever`：执行 `CONTAINS` 查询并返回 LangChain `Document` 对象。

索引选项：

- 如果已有 `OracleVS` 向量存储，可对其内置的「text」列建立索引。
- 也可直接传入 `table_name` 和 `column_name`，对其他表的任意列建立索引。

```python
from langchain_oracledb.retrievers.text_search import create_text_index, OracleTextSearchRetriever

# Using an OracleVS table (indexes the 'text' column)
retriever_text = None
create_text_index(
    connection,
    idx_name="IDX_DOCS_TEXT",
    vector_store=vs,
)

# Build a retriever. With OracleVS, returned_columns defaults to ["metadata"].
retriever_text = OracleTextSearchRetriever(
    vector_store=vs,
    k=5,
    fuzzy=True,          # applies Oracle Text FUZZY per token when operator_search=False
    return_scores=True,  # adds SCORE(1) as metadata["score"]
)
docs = retriever_text.invoke("refund policy")
for d in docs:
    print(d.page_content, d.metadata.get("score"))

# Alternatively, index an arbitrary table/column:
# create_text_index(connection, idx_name="IDX_MYDOCS_TEXT", table_name="MYDOCS", column_name="CONTENT")
# retriever_text = OracleTextSearchRetriever(client=connection, table_name="MYDOCS", column_name="CONTENT", k=5)
```

运算符模式和高级查询：

- 默认行为（`operator_search=False`）：
  - 将输入视作字面文本，按非单词字符切分令牌，再重写为 ACCUM 表达式。
  - 使用 `fuzzy=True` 时，每个令牌包装为 `FUZZY("token")`，以匹配拼写错误。
- 运算符模式（`operator_search=True`）：
  - 原样传入 Oracle Text 表达式（`NEAR`、`ABOUT`、`AND`、`OR`、`NOT`、`WITHIN` 等）。此模式会忽略 fuzzy。

返回列：

- 如果直接查询底层表，可通过 `returned_columns` 在结果中额外包含其他列；这些列会附加到 `Document.metadata`。
- 使用 `OracleVS` 时，`returned_columns` 默认为 ["metadata"]。

```python
# Operator mode example
retriever_text_ops = OracleTextSearchRetriever(
    vector_store=vs,
    operator_search=True,   # pass Oracle Text expression directly
    return_scores=True,
)
docs = retriever_text_ops.invoke('NEAR((policy, refund), 2, TRUE)')
```

说明和提示：

- 使用 `operator_search=True` 时会忽略 fuzzy，这是预期行为。
- 可通过 `acreate_text_index` 和 `OracleTextSearchRetriever.ainvoke` 异步使用。

更多信息：

- [Oracle Text 的 `CONTAINS` 查询运算符](https://docs.oracle.com/en/database/oracle/oracle-database/26/ccref/oracle-text-CONTAINS-query-operators.html)
- [模糊匹配和词干提取](https://docs.oracle.com/en/database/oracle/oracle-database/26/ccapp/fuzzy-matching-and-stemming.html)

### 端到端演示 {#end-to-end-demo}

要使用 Oracle AI Vector Search 构建端到端 RAG 流程，请参阅完整的 [Oracle AI Vector Search 端到端演示指南](https://github.com/langchain-ai/langchain/blob/v0.3/cookbook/oracleai_demo.ipynb)。
