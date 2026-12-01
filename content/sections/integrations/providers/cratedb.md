---
title: "CrateDB integrations"
titleZh: "CrateDB 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/cratedb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 CrateDB。"
---

# CrateDB 集成

> [CrateDB] 是一个分布式、可扩展的 SQL 数据库，适合存储和
> 近乎实时地分析海量数据，即使查询比较复杂也能处理。
> 它兼容 PostgreSQL，基于 Lucene，
> 并继承了 Elasticsearch 的特性。


## 安装与配置 {#installation-and-setup}

### 配置 CrateDB {#setup-cratedb}
以下是快速使用 CrateDB 的两种方式，也可选择其他
[CrateDB 安装方式][CrateDB installation options]。

#### 在本机启动 CrateDB {#start-cratedb-on-your-local-machine}
例如，通过 Docker 或 Podman 运行一个关闭安全功能的 CrateDB 单节点实例。
不建议在生产环境使用这种配置。

```bash
docker run --name=cratedb --rm \
  --publish=4200:4200 --publish=5432:5432 --env=CRATE_HEAP_SIZE=2g \
  crate:latest -Cdiscovery.type=single-node
```

#### 在 CrateDB Cloud 上部署集群 {#deploy-cluster-on-cratedb-cloud}
[CrateDB Cloud] 是托管的 CrateDB 服务。可以注册
[免费试用][CrateDB Cloud Console]。

### 安装客户端 {#install-client}
安装最新版的 [langchain-cratedb] 软件包，
以及本教程所需的其他几个软件包。

```bash pip
pip install -U langchain-cratedb langchain-openai unstructured
```

```bash uv
uv add langchain-cratedb langchain-openai unstructured
```


## 文档 {#documentation}
有关 CrateDB 封装的详细说明，请参阅
[将 LangChain 与 CrateDB 搭配使用][using LangChain with CrateDB]。另请参阅 [CrateDB 的完整功能][all features of CrateDB]，
了解 CrateDB 的其他能力。


## 功能 {#features}
CrateDB 的 LangChain 适配器提供 API，可用作向量存储、
文档加载器，以及对话消息的存储。

### 向量存储 {#vector-store}
使用以 `FLOAT_VECTOR` 和 `KNN_MATCH` 为基础的 CrateDB 向量存储功能，
可以进行相似度搜索等操作。另请参阅 [CrateDBVectorStore 教程][CrateDBVectorStore Tutorial]。

请确保已配置有效的 OpenAI API 密钥。
```bash
export OPENAI_API_KEY=sk-XJZ...
```

> [!WARNING]
>
> `langchain-community` 软件包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。

```python
from langchain_community.document_loaders import UnstructuredURLLoader
from langchain_cratedb import CrateDBVectorStore
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import CharacterTextSplitter

loader = UnstructuredURLLoader(urls=["https://github.com/langchain-ai/langchain/raw/refs/tags/langchain-core==0.3.28/docs/docs/how_to/state_of_the_union.txt"])
documents = loader.load()
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
docs = text_splitter.split_documents(documents)

embeddings = OpenAIEmbeddings()

# Connect to a self-managed CrateDB instance on localhost.
CONNECTION_STRING = "crate://?schema=testdrive"

store = CrateDBVectorStore.from_documents(
    documents=docs,
    embedding=embeddings,
    collection_name="state_of_the_union",
    connection=CONNECTION_STRING,
)

query = "What did the president say about Ketanji Brown Jackson"
docs_with_score = store.similarity_search_with_score(query)
```

### 文档加载器 {#document-loader}
使用基于 SQLAlchemy 的文档加载器
`CrateDBLoader` 从 CrateDB 表中加载文档。另请参阅 [CrateDBLoader 教程][CrateDBLoader Tutorial]。

在应用中使用文档加载器：

> [!WARNING]
>
> `langchain-community` 软件包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。

```python
import sqlalchemy as sa
from langchain_community.utilities import SQLDatabase
from langchain_cratedb import CrateDBLoader

# Connect to a self-managed CrateDB instance on localhost.
CONNECTION_STRING = "crate://?schema=testdrive"

db = SQLDatabase(engine=sa.create_engine(CONNECTION_STRING))

loader = CrateDBLoader(
    'SELECT * FROM sys.summits LIMIT 42',
    db=db,
)
documents = loader.load()
```

### 对话消息历史 {#chat-message-history}
可使用 CrateDB 存储对话消息。
另请参阅 [CrateDBChatMessageHistory 教程][CrateDBChatMessageHistory Tutorial]。

在应用中使用对话消息历史：
```python
from langchain_cratedb import CrateDBChatMessageHistory

# Connect to a self-managed CrateDB instance on localhost.
CONNECTION_STRING = "crate://?schema=testdrive"

message_history = CrateDBChatMessageHistory(
    session_id="test-session",
    connection=CONNECTION_STRING,
)

message_history.add_user_message("hi!")
```

### 完整缓存 {#full-cache}
如果提供的提示与之前遇到的提示完全相同，
标准缓存（也称完整缓存）便可避免再次调用大语言模型。
另请参阅 [CrateDBCache 示例][CrateDBCache Example]。

在应用中使用完整缓存：
```python
import sqlalchemy as sa
from langchain_core.globals import set_llm_cache
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_cratedb import CrateDBCache

# Configure cache.
engine = sa.create_engine("crate://crate@localhost:4200/?schema=testdrive")
set_llm_cache(CrateDBCache(engine))

# Invoke LLM conversation.
llm = ChatOpenAI(
    model_name="gpt-6.1-sol",
    temperature=0.7,
)
print()
print("Asking with full cache:")
answer = llm.invoke("What is the answer to everything?")
print(answer.content)
```

### 语义缓存 {#semantic-cache}

语义缓存按用户输入与先前已缓存输入之间的语义相似度，
检索缓存的提示。这样也能在不需要时
避免调用大语言模型。
另请参阅 [CrateDBSemanticCache 示例][CrateDBSemanticCache Example]。

在应用中使用语义缓存：
```python
import sqlalchemy as sa
from langchain_core.globals import set_llm_cache
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_cratedb import CrateDBSemanticCache

# Configure embeddings.
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

# Configure cache.
engine = sa.create_engine("crate://crate@localhost:4200/?schema=testdrive")
set_llm_cache(
    CrateDBSemanticCache(
        embedding=embeddings,
        connection=engine,
        search_threshold=1.0,
    )
)

# Invoke LLM conversation.
llm = ChatOpenAI(model_name="gpt-6.1-sol")
print()
print("Asking with semantic cache:")
answer = llm.invoke("What is the answer to everything?")
print(answer.content)
```


[all features of CrateDB]: https://cratedb.com/docs/guide/feature/
[CrateDB]: https://cratedb.com/database
[CrateDB Cloud]: https://cratedb.com/database/cloud
[CrateDB Cloud Console]: https://console.cratedb.cloud/?utm_source=langchain&utm_content=documentation
[CrateDB installation options]: https://cratedb.com/docs/guide/install/
[CrateDBCache Example]: https://github.com/crate/langchain-cratedb/blob/main/examples/basic/cache.py
[CrateDBSemanticCache Example]: https://github.com/crate/langchain-cratedb/blob/main/examples/basic/cache.py
[CrateDBChatMessageHistory Tutorial]: https://github.com/crate/cratedb-examples/blob/main/topic/machine-learning/langchain/conversational_memory.ipynb
[CrateDBLoader Tutorial]: https://github.com/crate/cratedb-examples/blob/main/topic/machine-learning/langchain/document_loader.ipynb
[CrateDBVectorStore Tutorial]: https://github.com/crate/cratedb-examples/blob/main/topic/machine-learning/langchain/vector_search.ipynb
[langchain-cratedb]: https://pypi.org/project/langchain-cratedb/
[using LangChain with CrateDB]: https://cratedb.com/docs/guide/integrate/langchain/
