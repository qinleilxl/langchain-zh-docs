---
title: "Oracle AI vector search document processing integration"
titleZh: "Oracle AI Vector Search 文档处理集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/oracleai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Oracle AI Vector Search 的文档处理加载器。"
integration:
  name: Oracle AI vector search document processing
  pypi: langchain-oracledb
---

# Oracle AI Vector Search 文档处理集成


Oracle AI Database 可在同一系统中结合非结构化内容的语义搜索和业务数据的关系查询，支持以文档为中心的 AI 工作流。这样无需把数据和向量分散存储在多个数据库中，也能构建 RAG 等检索工作流。

本指南介绍如何：

- 用 Python 连接 Oracle Database；
- 使用 `OracleDocLoader` 从数据库表、文件或目录加载文档；
- 使用 `OracleTextSplitter` 拆分内容，为生成嵌入和开展检索做准备。

> **为什么在数据库中处理文档？**
> 加载、拆分和存储 AI 搜索与检索所用内容的流程，可以直接使用 Oracle Database 的安全功能、事务、可扩展性和高可用性。

如果刚开始使用 Oracle Database，可以试试易于配置的[免费版 Oracle 26 AI](https://www.oracle.com/database/free/#resources)。运行应用工作负载时，通常应避免使用 `SYSTEM` 用户，建议另建一个专用用户并仅授予最低限度的权限。完整的配置过程见 [Oracle AI Vector Search 演示笔记本](https://github.com/langchain-ai/langchain/blob/v0.3/cookbook/oracleai_demo.ipynb)。有关用户管理的背景知识，请参阅 [Oracle 官方指南](https://docs.oracle.com/en/database/oracle/oracle-database/19/admqs/administering-user-accounts-and-security.html#GUID-36B21D72-1BBB-46C9-A0C9-F0D2A8591B8D)。

### 前提条件 {#prerequisites}

安装 `langchain-oracledb`。`python-oracledb` 驱动会作为依赖自动安装。

```bash pip
pip install -qU langchain-oracledb
```
```bash uv
uv add langchain-oracledb
```

### 连接 Oracle Database {#connect-to-oracle-database}

以下示例演示如何连接 Oracle Database。默认情况下，python-oracledb 以 Thin 模式运行，直接连接 Oracle Database，不需要 Oracle Client 库。在使用 Oracle Client 库时，python-oracledb 以 Thick 模式运行，并提供部分额外功能。两种模式都提供丰富的功能，并支持 Python Database API v2.0 规范。详见介绍两种模式功能的[指南](https://python-oracledb.readthedocs.io/en/latest/user_guide/appendix_a.html#featuresummary)。如果无法使用 Thin 模式，可考虑切换到 Thick 模式。

```python
import sys

import oracledb

# Please update with your username, password, hostname, port and service_name
username = "<username>"
password = "<password>"
dsn = "<hostname>:<port>/<service_name>"

connection = oracledb.connect(user=username, password=password, dsn=dsn)
print("Connection successful!")
```

现在创建一个表并插入一些用于测试的文档。

```python
try:
    cursor = conn.cursor()

    drop_table_sql = """drop table if exists demo_tab"""
    cursor.execute(drop_table_sql)

    create_table_sql = """create table demo_tab (id number, data clob)"""
    cursor.execute(create_table_sql)

    insert_row_sql = """insert into demo_tab values (:1, :2)"""
    rows_to_insert = [
        (
            1,
            "If the answer to any preceding questions is yes, then the database stops the search and allocates space from the specified tablespace; otherwise, space is allocated from the database default shared temporary tablespace.",
        ),
        (
            2,
            "A tablespace can be online (accessible) or offline (not accessible) whenever the database is open.\nA tablespace is usually online so that its data is available to users. The SYSTEM tablespace and temporary tablespaces cannot be taken offline.",
        ),
        (
            3,
            "The database stores LOBs differently from other data types. Creating a LOB column implicitly creates a LOB segment and a LOB index. The tablespace containing the LOB segment and LOB index, which are always stored together, may be different from the tablespace containing the table.\nSometimes the database can store small amounts of LOB data in the table itself rather than in a separate LOB segment.",
        ),
    ]
    cursor.executemany(insert_row_sql, rows_to_insert)

    conn.commit()

    print("Table created and populated.")
    cursor.close()
except Exception as e:
    print("Table creation failed.")
    cursor.close()
    conn.close()
    sys.exit(1)
```

### 加载文档 {#load-documents}

通过配置加载器参数，可以从 Oracle Database、文件系统或两者加载文档。有关参数的详细说明，请参阅 [Oracle AI Vector Search 指南](https://docs.oracle.com/en/database/oracle/oracle-database/23/arpls/dbms_vector_chain1.html#GUID-73397E89-92FB-48ED-94BB-1AD960C4EA1F)。

OracleDocLoader 的一个主要优点是可处理超过 150 种文件格式，无需为不同文档类型准备多个加载器。完整列表见 [Oracle Text 支持的文档格式](https://docs.oracle.com/en/database/oracle/oracle-database/23/ccref/oracle-text-supported-document-formats.html)。

下方代码示例演示如何使用 `OracleDocLoader`：

```python
from langchain_oracledb.document_loaders.oracleai import OracleDocLoader
from langchain_core.documents import Document

"""
# loading a local file
loader_params = {}
loader_params["file"] = "<file>"

# loading from a local directory
loader_params = {}
loader_params["dir"] = "<directory>"
"""

# loading from Oracle Database table
loader_params = {
    "owner": "<owner>",
    "tablename": "demo_tab",
    "colname": "data",
}

""" load the docs """
loader = OracleDocLoader(conn=conn, params=loader_params)
docs = loader.load()

""" verify """
print(f"Number of docs loaded: {len(docs)}")
# print(f"Document-0: {docs[0].page_content}") # content
```

### 拆分文档 {#split-documents}

文档大小各不相同，有些很小，有些非常大。通常可以将文档拆成较小的块，便于生成嵌入。拆分过程支持多种自定义设置，参数详情见 [Oracle AI Vector Search 指南](https://docs.oracle.com/en/database/oracle/oracle-database/23/arpls/dbms_vector_chain1.html#GUID-4E145629-7098-4C7C-804F-FC85D1F24240)。

下方代码示例演示如何实施拆分：

```python
from langchain_oracledb.document_loaders.oracleai import OracleTextSplitter
from langchain_core.documents import Document

"""
# Some examples
# split by chars, max 500 chars
splitter_params = {"split": "chars", "max": 500, "normalize": "all"}

# split by words, max 100 words
splitter_params = {"split": "words", "max": 100, "normalize": "all"}

# split by sentence, max 20 sentences
splitter_params = {"split": "sentence", "max": 20, "normalize": "all"}
"""

# split by default parameters
splitter_params = {"normalize": "all"}

# get the splitter instance
splitter = OracleTextSplitter(conn=conn, params=splitter_params)

list_chunks = []
for doc in docs:
    chunks = splitter.split_text(doc.page_content)
    list_chunks.extend(chunks)

""" verify """
print(f"Number of Chunks: {len(list_chunks)}")
# print(f"Chunk-0: {list_chunks[0]}") # content
```

### 端到端演示 {#end-to-end-demo}

请参阅完整的 [Oracle AI Vector Search 端到端演示指南](https://github.com/langchain-ai/langchain/blob/v0.3/cookbook/oracleai_demo.ipynb)，学习如何用 Oracle AI Vector Search 构建端到端的 RAG 流程。
