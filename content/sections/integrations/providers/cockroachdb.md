---
title: "CockroachDB integrations"
titleZh: "CockroachDB 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/cockroachdb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 CockroachDB。"
---

# CockroachDB 集成

> [CockroachDB](https://www.cockroachlabs.com/) 是建立在支持事务和强一致性的键值存储之上的分布式 SQL 数据库。它可横向扩展，在磁盘、机器、机架乃至整个数据中心故障时仍能运行，对延迟影响很小，且不需要人工干预。

**主要功能：**
- **分布式 SQL：** 可横向扩展，同时维持 ACID 保证。
- **原生向量支持：** 内置 `VECTOR` 类型（v24.2 及以上）和 C-SPANN 索引（v25.2 及以上）。
- **兼容 PostgreSQL：** 可直接替换 PostgreSQL 应用中的数据库。
- **全局复制：** 支持多区域低延迟部署。
- **自动分片：** 自动将数据分布到各个节点。
- **SERIALIZABLE 隔离：** 默认使用最强的隔离级别。

## 安装与配置 {#installation-and-setup}

安装 LangChain 集成：

```bash
pip install langchain-cockroachdb
```

要求 CockroachDB v25.4 或更高版本。

### 获取 CockroachDB 连接字符串 {#get-your-cockroachdb-connection-string}

需要一个 CockroachDB 集群。请选择以下一种方式：

**方式一：CockroachDB Cloud（推荐）**
1. 在 [cockroachlabs.cloud](https://cockroachlabs.cloud) 注册。
2. 创建一个免费集群。
3. 获取连接字符串：`cockroachdb://user:pass@host:26257/db?sslmode=verify-full`

**方式二：Docker（开发环境）**

```bash
docker run -d --name cockroachdb -p 26257:26257 \
  cockroachdb/cockroach:latest start-single-node --insecure
```

连接字符串：`cockroachdb://root@localhost:26257/defaultdb?sslmode=disable`

**方式三：使用本地二进制文件**

从 [CockroachDB 发布页](https://www.cockroachlabs.com/docs/releases/)下载。

## 集成 {#integrations}

### 向量存储 {#vector-store}

CockroachDB 可借助原生 `VECTOR` 类型和 C-SPANN 分布式索引，用作向量存储。

**主要功能：**
- 原生向量支持（v24.2 及以上）。
- 针对分布式系统优化的 C-SPANN 索引（v25.2 及以上）。
- 高级元数据筛选。
- 结合全文搜索和向量相似度的混合搜索（v0.3.0 及以上）。
- 通过前缀列支持多租户。
- 横向扩展。

详细用法的链接见[向量存储概览中的 CockroachDB 条目](/oss/integrations/vectorstores#cockroachdb)。

**简短示例：**

```python
from langchain_cockroachdb import AsyncCockroachDBVectorStore, CockroachDBEngine
from langchain_openai import OpenAIEmbeddings

# Initialize
engine = CockroachDBEngine.from_connection_string(
    "cockroachdb://user:pass@host:26257/db"
)

await engine.ainit_vectorstore_table(
    table_name="documents",
    vector_dimension=1536,
)

vectorstore = AsyncCockroachDBVectorStore(
    engine=engine,
    embeddings=OpenAIEmbeddings(),
    collection_name="documents",
)

# Use it
ids = await vectorstore.aadd_texts(["Hello world"])
results = await vectorstore.asimilarity_search("Hi", k=1)
```

**混合搜索**（v0.3.0 及以上）并行运行全文和向量搜索，再融合排序结果，默认使用倒数排名融合：

```python
from langchain_cockroachdb import HybridSearchConfig

# create_tsvector=True adds the TSVECTOR column and GIN index
await engine.ainit_vectorstore_table(
    table_name="documents",
    vector_dimension=1536,
    create_tsvector=True,
)

vectorstore = AsyncCockroachDBVectorStore(
    engine=engine,
    embeddings=OpenAIEmbeddings(),
    collection_name="documents",
    hybrid_search_config=HybridSearchConfig(),
)

# The regular search methods now do hybrid search transparently
results = await vectorstore.asimilarity_search("distributed database performance", k=5)
```

### 对话消息历史 {#chat-message-history}

将对话历史存储在 CockroachDB 中，支持分布式对话应用持久保存历史。

**主要功能：**
- 支持自动复制的分布式存储。
- 强一致性（SERIALIZABLE）。
- 按会话组织。
- 高可用性。

详细用法见 [CockroachDB 对话历史文档](/oss/integrations/chat_message_histories/cockroachdb)。

**简短示例：**

```python
from langchain_cockroachdb import CockroachDBChatMessageHistory, CockroachDBEngine
import uuid

engine = CockroachDBEngine.from_connection_string(CONNECTION_STRING)

chat_history = CockroachDBChatMessageHistory(
    session_id=str(uuid.uuid4()),
    engine=engine,
    table_name="chat_history",
)

from langchain.messages import HumanMessage, AIMessage

await chat_history.aadd_message(HumanMessage(content="Hello!"))
await chat_history.aadd_message(AIMessage(content="Hi there!"))

messages = await chat_history.aget_messages()
```

共享同一个引擎可复用其连接池和重试策略。

### LangGraph 检查点保存器 {#langgraph-checkpointer}

将 LangGraph 工作流状态持久化到 CockroachDB 中，以支持短期记忆、人工介入和容错。

同时提供同步实现（`CockroachDBSaver`）和异步实现（`AsyncCockroachDBSaver`）。

> [!TIP]
>
> 首次使用 CockroachDB 检查点保存器时，调用 `checkpointer.setup()`（或 `await checkpointer.setup()`）来创建所需的表。



<details>
<summary>同步示例</summary>

```python
import os
from langchain.chat_models import init_chat_model
from langgraph.graph import StateGraph, MessagesState, START
from langchain_cockroachdb import CockroachDBSaver

model = init_chat_model(model="claude-haiku-4-5-20251001")

DB_URI = os.environ["COCKROACHDB_URI"]
# Example: "cockroachdb://user:password@host:26257/defaultdb?sslmode=verify-full"
with CockroachDBSaver.from_conn_string(DB_URI) as checkpointer:
    # checkpointer.setup()

    def call_model(state: MessagesState):
        response = model.invoke(state["messages"])
        return {"messages": response}

    builder = StateGraph(MessagesState)
    builder.add_node(call_model)
    builder.add_edge(START, "call_model")

    graph = builder.compile(checkpointer=checkpointer)

    config = {"configurable": {"thread_id": "1"}}

    stream = graph.stream_events(
        {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
        config,
        version="v3",
    )
    for snapshot in stream.values:
        snapshot["messages"][-1].pretty_print()

    stream = graph.stream_events(
        {"messages": [{"role": "user", "content": "what's my name?"}]},
        config,
        version="v3",
    )
    for snapshot in stream.values:
        snapshot["messages"][-1].pretty_print()
```

</details>


<details>
<summary>异步示例</summary>

```python
import os
from langchain.chat_models import init_chat_model
from langgraph.graph import StateGraph, MessagesState, START
from langchain_cockroachdb import AsyncCockroachDBSaver

model = init_chat_model(model="claude-haiku-4-5-20251001")

DB_URI = os.environ["COCKROACHDB_URI"]
# Example: "cockroachdb://user:password@host:26257/defaultdb?sslmode=verify-full"
async with AsyncCockroachDBSaver.from_conn_string(DB_URI) as checkpointer:
    # await checkpointer.setup()

    async def call_model(state: MessagesState):
        response = await model.ainvoke(state["messages"])
        return {"messages": response}

    builder = StateGraph(MessagesState)
    builder.add_node(call_model)
    builder.add_edge(START, "call_model")

    graph = builder.compile(checkpointer=checkpointer)

    config = {"configurable": {"thread_id": "1"}}

    stream = await graph.astream_events(
        {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
        config,
        version="v3",
    )
    async for snapshot in stream.values:
        snapshot["messages"][-1].pretty_print()

    stream = await graph.astream_events(
        {"messages": [{"role": "user", "content": "what's my name?"}]},
        config,
        version="v3",
    )
    async for snapshot in stream.values:
        snapshot["messages"][-1].pretty_print()
```

</details>


> [!NOTE]
>
> 连接方式请参阅上文的[获取 CockroachDB 连接字符串](#get-your-cockroachdb-connection-string)，包括 CockroachDB Cloud（推荐用于生产环境）、Docker 和本地二进制安装。在本地开发中可以使用 `sslmode=disable`；生产环境务必使用 `sslmode=verify-full`。


> [!TIP]
>
> 检查点保存器使用原生 `psycopg3` 连接，而不是 SQLAlchemy，以兼容 LangGraph 的检查点接口。`from_conn_string` 工厂接受 `cockroachdb://` URL 并自动转换。


#### 行级 TTL（v0.2.1 及以上） {#row-level-ttl-v021}

通过 CockroachDB 的[行级 TTL](https://www.cockroachlabs.com/docs/stable/row-level-ttl)，让旧的检查点数据自动过期：

```python
with CockroachDBSaver.from_conn_string(DB_URI) as checkpointer:
    checkpointer.setup()

    # Expire checkpoints older than 30 days, clean up daily
    checkpointer.enable_ttl(ttl_interval="30 days", cron="@daily")

    # Use the checkpointer normally -- old data is cleaned up automatically
    graph = builder.compile(checkpointer=checkpointer)

    # To disable TTL later:
    # checkpointer.disable_ttl()
```

从 v0.6.0 起，活跃线程会保留仍在使用的值，即使这些值比配置的时间间隔更旧。线程空闲达到该时间间隔后，会整体过期。更改设置时，`enable_ttl()` 暂停 TTL，等待约 15 秒，在恢复 TTL 前更新已有线程。因此升级后应从单个进程运行一次该方法。之后使用相同设置调用时会立即返回。

异步版本：`await checkpointer.aenable_ttl(ttl_interval="7 days", cron="@hourly")`

> [!NOTE]
>
> TTL 删除是**最终执行**的。过期的行仍可查询，直到 CockroachDB 的后台任务按指定的 cron 计划运行。


#### 性能优化（v0.2.1 及以上） {#performance-optimizations-v021}

检查点保存器提供多项优化来降低读取延迟：

- **批量获取：** `list()` 用两次批量查询获取所有二进制对象及写入记录，而不是为每个检查点分别查询两次。
- **原生 BYTEA：** 使用 psycopg3 二进制协议，无需在 SQL 中对二进制对象进行十六进制编码。
- **预备语句：** `prepare_threshold` 默认为 5，可在 `from_conn_string` 中修改。
- **并发初始化：** 多个进程可以安全地同时调用 `setup()`。
- **连接池（v0.4.1 及以上）：** 对于长时间运行的服务，请传入 `psycopg_pool` 连接池，而非单条连接。使用连接池的保存器为每项操作分配独立连接，并发执行，因此同一个保存器可以服务多个智能体。根据同时运行的智能体数量设置连接池的 `max_size`。使用单条连接的保存器一次只能运行一项操作，且连接中断后无法恢复；`from_conn_string(..., pipeline=True)` 也属于此情况。
- **原子写入（v0.4.1 及以上）：** 由多条语句构成的检查点写入会作为一个批次发送到数据库。中途取消时不会写入任何内容，也只需一次往返。

### LangGraph 存储 {#langgraph-store}

将 LangGraph 的长期记忆持久化到 CockroachDB，例如用户偏好及智能体学到的事实。这些记忆会在对话线程结束后保留。

提供同步实现（`CockroachDBStore`）及异步实现（`AsyncCockroachDBStore`）。两者都要求 `langchain-cockroachdb` v0.5.0 或更高版本，遵循 `PostgresStore` API，可与 `create_agent(store=...)` 以及 `StateGraph.compile(store=...)` 一起使用。

> [!TIP]
>
> 首次使用 CockroachDB 存储时，调用 `store.setup()`（或 `await store.setup()`）来创建所需的表。


**简短示例：**

```python
import os

from langchain_cockroachdb import CockroachDBStore

DB_URI = os.environ["COCKROACHDB_URI"]

with CockroachDBStore.from_conn_string(DB_URI, pool_config={"max_size": 10}) as store:
    store.setup()

    namespace = ("user", "alice", "memories")
    store.put(namespace, "seat", {"text": "Prefers window seats"})
    item = store.get(namespace, "seat")
    results = store.search(("user", "alice"))
```

#### 语义搜索 {#semantic-search}

传入 `index`，可以在写入条目时计算嵌入，并按与 `query` 的相似度对搜索结果排序。以下继续使用上面的 `DB_URI`：

```python
from langchain_openai import OpenAIEmbeddings

with CockroachDBStore.from_conn_string(
    DB_URI,
    index={
        "dims": 1536,
        "embed": OpenAIEmbeddings(model="text-embedding-3-small"),
        "fields": ["text"],
    },
) as store:
    store.setup()
    store.put(("user", "alice", "memories"), "seat", {"text": "Prefers window seats"})
    results = store.search(("user", "alice", "memories"), query="Where does Alice sit?")
```

`setup()` 创建一个以命名空间作为前缀列的 C-SPANN 向量索引，因此在某个用户的命名空间下搜索时，只读取索引中对应的部分。`distance_type` 可为 `"cosine"`（默认）、`"l2"` 或 `"inner_product"`。

#### 使用 TTL 让记忆过期 {#expire-memories-with-ttl}

传入 `ttl`，以分钟为单位设置条目的有效期。随后 `setup()` 启用 CockroachDB 的行级 TTL 任务，在服务端删除过期条目，无需额外的清理线程：

```python
with CockroachDBStore.from_conn_string(DB_URI, ttl={"default_ttl": 60 * 24 * 30}) as store:
    store.setup()
    store.put(("user", "alice", "memories"), "status", {"text": "In a meeting"}, ttl=10)
```

在后台任务实际删除条目之前，读取、搜索和列出操作都会排除过期条目。`get` 或 `search` 会延长返回条目的有效期，除非将 `refresh_on_read` 设为 `False`。要关闭后台任务，请调用 `store.disable_ttl()`；对 `AsyncCockroachDBStore` 则调用 `await store.adisable_ttl()`。

#### 删除命名空间 {#delete-a-namespace}

`delete_namespace` 在同一事务中删除命名空间及其下级命名空间中的所有条目和对应向量，并返回删除的条目数：

```python
deleted = store.delete_namespace(("user", "alice"))
```

对于 `AsyncCockroachDBStore`，请使用 `await store.adelete_namespace(...)`。

#### 让记忆保持准确（v0.6.0 及以上） {#keep-memories-true-v060}

语义搜索按记忆与查询的相似度排序，不判断记忆是否仍然准确。`reconcile` 在一个可串行化事务中写入记忆，并按照你选择的策略处理可能与它冲突的记忆。存储不会调用大语言模型。

> [!TIP]
>
> 从 v0.5 升级的存储，须先执行一次 `setup()`，再使用本节中的方法。它会执行第 2 项迁移，添加这些方法所需的列；迁移前调用会抛出 `ValueError`。等所有写入端都运行 v0.6.0 后，再启用历史记录。


槽位用来标识记忆陈述的是哪一项事实。若设置 `slot="topic"`，候选项包括同一键下的记忆，以及该命名空间中 `topic` 字段同值的所有生效记忆。`first_of(skip_duplicates(), supersede_same_slot())` 会跳过重复事实并确认对应的旧记忆；如果事实不同，则让同一槽位中的新事实取代旧事实。`reconcile` 没有默认策略。

继续使用上面的 `DB_URI`。以下工具将事实保存在模型命名的主题下，还能列出用户过去对这一主题说过的话：

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain.tools import ToolRuntime, tool
from langchain_cockroachdb import CockroachDBStore
from langchain_cockroachdb.store import first_of, skip_duplicates, supersede_same_slot

POLICY = first_of(skip_duplicates(), supersede_same_slot())


@dataclass
class Context:
    user_id: str


@tool
def remember(text: str, topic: str, runtime: ToolRuntime[Context, dict]) -> str:
    """Save a fact about the user. topic names what it is about, such as "seat"."""
    assert isinstance(runtime.store, CockroachDBStore)
    namespace = ("user", runtime.context.user_id, "memories")
    result = runtime.store.reconcile(
        namespace,
        None,  # the store generates the key
        {"topic": topic, "text": text},
        slot="topic",
        policy=POLICY,
        provenance={"source": "chat"},
    )
    if result.new != "written":
        return f"Already known: {text}"
    replaced = f", replacing {len(result.superseded)}" if result.superseded else ""
    return f"Saved: {text}{replaced}"


@tool
def past_memories(topic: str, runtime: ToolRuntime[Context, dict]) -> str:
    """List what the user used to say about a topic, newest first."""
    assert isinstance(runtime.store, CockroachDBStore)
    namespace = ("user", runtime.context.user_id, "memories")
    lines = [
        f"{version.ended_at:%Y-%m-%d}: {version.value['text']} ({version.reason})"
        for version in runtime.store.history(namespace, limit=100)
        if version.value.get("topic") == topic
    ]
    return "\n".join(lines) or f"No earlier memories about {topic}."


with CockroachDBStore.from_conn_string(DB_URI, history=True) as store:
    store.setup()
    agent = create_agent(
        "claude-sonnet-4-6",
        tools=[remember, past_memories],
        context_schema=Context,
        store=store,
    )
```

设置 `history=True` 后，任何覆盖、取代或删除记忆的写入，都会保留被结束的版本，包括其来源、事实的有效时间以及结束原因。普通的 `put` 与 `delete` 也会保留历史。`history(namespace, key)` 按从新到旧的顺序列出一条记忆的旧版本；`history(namespace)` 列出该命名空间中所有记忆的旧版本，即使键是自动生成的，也能形成时间线。

`confirm(namespace, key)` 将记忆标为已确认，增加确认次数并续期。如果把存储 `ttl` 的 `refresh_on_read` 设为 `False`，有效期只会在确认时延长，而不会因读取而延长。

`record(namespace, key)` 读取记忆及其版本和来源。`put_if(namespace, key, value, expected=record)` 和 `delete_if(namespace, key, expected=record)` 仅在当前记忆仍与 `record` 返回的版本相同时才生效，因此两个写入端不会互相覆盖更新。有冲突时不抛出异常，而是在结果中将 `applied` 设为 `False`，并通过 `current` 返回可用于合并的当前记忆。

对启用了历史记录的存储，`delete` 是软删除：它结束的版本会保留在历史中。`purge(namespace, key)` 则彻底忘记某个键，删除记忆、向量和历史。`reconcile` 取代的记忆在历史中仍保留原有的键，所以也要清除该键；或通过 `delete_namespace` 忘记整个命名空间中的所有内容，包括历史。

对于 `AsyncCockroachDBStore`，上述方法均有以 `a` 为前缀的异步形式，例如 `await store.areconcile(...)`。

### 多租户 {#multi-tenancy}

通过按需启用命名空间列，可以按租户隔离向量数据。启用后，所有增删改查及搜索操作均限定在指定命名空间。

CockroachDB 的 C-SPANN 索引支持前缀列，所以按命名空间筛选时可直接使用向量索引，无需单独扫描。

```python
from langchain_cockroachdb import AsyncCockroachDBVectorStore, CockroachDBEngine
from langchain_cockroachdb.indexes import CSPANNIndex
from langchain_openai import OpenAIEmbeddings

engine = CockroachDBEngine.from_connection_string(CONNECTION_STRING)

# Create the table with a namespace column
await engine.ainit_vectorstore_table(
    table_name="documents",
    vector_dimension=1536,
    namespace_column="namespace",
)

# Create a vectorstore scoped to a specific tenant
vectorstore = AsyncCockroachDBVectorStore(
    engine=engine,
    embeddings=OpenAIEmbeddings(),
    collection_name="documents",
    namespace="tenant_a",
)

# Index the vectors with the namespace as the prefix column, before writes start
await vectorstore.aapply_vector_index(CSPANNIndex(), prefix_columns=["namespace"])

# All operations are scoped to tenant_a
ids = await vectorstore.aadd_texts(
    ["Tenant A document"], metadatas=[{"category": "news"}]
)
results = await vectorstore.asimilarity_search("query", k=5)
results = await vectorstore.asimilarity_search(
    "query", k=5, filter={"category": "news"}
)
```

从 v0.6.0 起，包含元数据 `filter` 的搜索也会使用 C-SPANN 索引。存储会先对索引返回的最近行应用筛选条件，只有通过筛选的行太少时才进行精确搜索。命名空间必须像示例那样是索引唯一的前缀列。与其他索引搜索一样，从向量索引得到的是近似结果。

文档 ID 必须在所有命名空间唯一。库生成的 ID 始终唯一；如果添加的文档 ID 已属于另一个命名空间，会抛出 `ValueError`，不写入任何数据。

### 重试和容错（v0.4.0 及以上） {#retries-and-resilience-v040}

所有操作遇到暂时性 CockroachDB 错误时都会重试，包括序列化失败（`40001`）、结果不明确（`40003`）、连接错误（`08xxx`）、节点排空（`57P01`）和 CockroachDB 的数据范围及节点故障 `58C00` 与 `58C01`。所有写入都是幂等的，因此遇到结果不明确后重试也不会重复写入数据。只需在引擎上配置一次：

```python
from langchain_cockroachdb import RETRYABLE_SQLSTATES, CockroachDBEngine, RetryPolicy

engine = CockroachDBEngine.from_connection_string(
    CONNECTION_STRING,
    retry_policy=RetryPolicy(
        max_attempts=8,
        # Optional for multi-region apps that set statement_timeout:
        retryable_sqlstates=RETRYABLE_SQLSTATES | {"57014"},
        attempt_timeout=10,
    ),
)
```

向量存储和对话历史会继承引擎的策略。检查点保存器也接受 `retry_policy`，应为其提供 `psycopg_pool` 连接池，以便替换中断的连接。从 v0.4.1 起，连接池中的检查点保存器会在 `psycopg` 报告连接中断时重试，也包括 CockroachDB Cloud 上的 TLS 断连。

## 为什么在 AI 应用中使用 CockroachDB？ {#why-cockroachdb-for-ai-applications}

### 原生分布式设计 {#distributed-by-design}
- **横向扩展：** 可以添加节点以承载更高的负载。
- **多区域部署：** 可以低延迟服务全球用户。
- **自动再平衡：** 自动重新分布节点之间的数据。

### 生产级可靠性 {#production-ready-reliability}
- **高可用性：** 节点、机架或数据中心故障时可以继续运行。
- **不停机升级：** 可以滚动更新而不中断服务。
- **备份与还原：** 支持恢复到指定时间点。

### 大规模向量搜索 {#vector-search-at-scale}
- **C-SPANN 索引：** 支持分布式近似最近邻搜索。
- **原生向量类型：** 直接支持存储和查询嵌入向量。
- **实时索引：** 添加向量无需重建索引。
- **多租户：** 使用前缀列高效地隔离租户数据。

### PostgreSQL 兼容性 {#postgresql-compatibility}
- **易于迁移：** 可直接替换 PostgreSQL。
- **熟悉的 SQL：** 使用标准 PostgreSQL 语法。
- **现有工具：** 兼容 PostgreSQL 驱动及工具。

## 资源 {#resources}

- [CockroachDB 文档](https://www.cockroachlabs.com/docs/)
- [langchain-cockroachdb 的 GitHub 仓库](https://github.com/cockroachdb/langchain-cockroachdb)
- [PyPI 上的 langchain-cockroachdb 软件包](https://pypi.org/project/langchain-cockroachdb/)
- [CockroachDB Cloud 云服务](https://cockroachlabs.cloud)
- [CockroachDB University](https://university.cockroachlabs.com/)（免费课程）

## 支持 {#support}

- [CockroachDB 社区论坛](https://forum.cockroachlabs.com/)
- [GitHub 议题](https://github.com/cockroachdb/langchain-cockroachdb/issues)
