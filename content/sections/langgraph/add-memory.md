---
title: "Memory"
titleZh: "记忆"
source: "https://docs.langchain.com/oss/python/langgraph/add-memory"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 记忆

AI 应用需要通过[记忆](https://docs.langchain.com/oss/python/concepts/memory.md)在多次交互间共享上下文。在 LangGraph 中，可以添加两种记忆：

* [添加短期记忆](#add-short-term-memory)，将其作为智能体[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)的一部分，以支持多轮对话。
* [添加长期记忆](#add-long-term-memory)，跨会话保存特定用户或整个应用的数据。

## 添加短期记忆 {#add-short-term-memory}

**短期记忆**是线程级[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)，让智能体能够记住多轮对话。添加方法如下：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import InMemorySaver  # [!code highlight]
from langgraph.graph import StateGraph

checkpointer = InMemorySaver()  # [!code highlight]

builder = StateGraph(...)
graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]

graph.invoke(
    {"messages": [{"role": "user", "content": "hi! i am Bob"}]},
    {"configurable": {"thread_id": "1"}},  # [!code highlight]
)
```

### 在生产环境中使用 {#use-in-production}

生产环境请使用由数据库支持的检查点保存器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.postgres import PostgresSaver

DB_URI = "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable"
with PostgresSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
    builder = StateGraph(...)
    graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
```

> [accordion] 示例：使用 Postgres 检查点保存器
>
> ```
> pip install -U "psycopg[binary,pool]" langgraph langgraph-checkpoint-postgres
> ```
>
> > [!TIP]
> >
> > 首次使用 Postgres 检查点保存器时，需要调用 `checkpointer.setup()`。
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.postgres import PostgresSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > DB_URI = "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable"
> > with PostgresSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
> >     # checkpointer.setup()
> >
> >     def call_model(state: MessagesState):
> >         response = model.invoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> > ```
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > DB_URI = "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable"
> > async with AsyncPostgresSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
> >     # await checkpointer.setup()
> >
> >     async def call_model(state: MessagesState):
> >         response = await model.ainvoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> > ```

> [accordion] 示例：使用 MongoDB 检查点保存器
>
> ```
> pip install -U pymongo langgraph langgraph-checkpoint-mongodb
> ```
>
> > [!TIP]
> >
> > **环境配置**
> > 使用 [MongoDB 检查点保存器](https://pypi.org/project/langgraph-checkpoint-mongodb/)需要 MongoDB 集群。若尚未有集群，按[创建集群指南](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/)操作。面向智能体的完整操作步骤见[用 MongoDB Atlas 实现短期记忆](https://docs.langchain.com/oss/python/integrations/memory/mongodb-short-term-memory)。
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.mongodb import MongoDBSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > MONGODB_URI = "localhost:27017"
> > with MongoDBSaver.from_conn_string(MONGODB_URI) as checkpointer:  # [!code highlight]
> >
> >     def call_model(state: MessagesState):
> >         response = model.invoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> > ```
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.mongodb.aio import AsyncMongoDBSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > MONGODB_URI = "localhost:27017"
> > async with AsyncMongoDBSaver.from_conn_string(MONGODB_URI) as checkpointer:  # [!code highlight]
> >
> >     async def call_model(state: MessagesState):
> >         response = await model.ainvoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> > ```

> [accordion] 示例：使用 Redis 检查点保存器
>
> ```
> pip install -U langgraph langgraph-checkpoint-redis
> ```
>
> > [!TIP]
> >
> > 首次使用 Redis 检查点保存器时，需要调用 `checkpointer.setup()`。
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.redis import RedisSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > DB_URI = "redis://localhost:6379"
> > with RedisSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
> >     # checkpointer.setup()
> >
> >     def call_model(state: MessagesState):
> >         response = model.invoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> > ```
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.redis.aio import AsyncRedisSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > DB_URI = "redis://localhost:6379"
> > async with AsyncRedisSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
> >     # await checkpointer.asetup()
> >
> >     async def call_model(state: MessagesState):
> >         response = await model.ainvoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> > ```

> [accordion] 示例：使用 Oracle 检查点保存器
>
> ```
> pip install -U langgraph langgraph-oracledb
> ```
>
> > [!NOTE]
> >
> > **环境配置**
> > 使用 [Oracle 检查点保存器](https://pypi.org/project/langgraph-oracledb/)需要 Oracle AI Database 实例。可以用本地容器，例如 `gvenzl/oracle-free:23-slim`，也可以用 OCI 上的 Oracle Autonomous Database。
>
> > [!TIP]
> >
> > 首次使用 Oracle 检查点保存器时，需要调用 `checkpointer.setup()`。
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph_oracledb.checkpoint.oracle import OracleSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > DB_URI = "user/password@localhost:1521/FREEPDB1"
> > with OracleSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
> >     # checkpointer.setup()
> >
> >     def call_model(state: MessagesState):
> >         response = model.invoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> > ```
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph_oracledb.checkpoint.oracle import AsyncOracleSaver  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > DB_URI = "user/password@localhost:1521/FREEPDB1"
> > async with AsyncOracleSaver.from_conn_string(DB_URI) as checkpointer:  # [!code highlight]
> >     # await checkpointer.setup()
> >
> >     async def call_model(state: MessagesState):
> >         response = await model.ainvoke(state["messages"])
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1"  # [!code highlight]
> >         }
> >     }
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what's my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> > ```

### 在子图中使用 {#use-in-subgraphs}

如果图包含[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)，只需在编译父图时提供检查点保存器。LangGraph 会自动将它传给子图。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import START, StateGraph
from langgraph.checkpoint.memory import InMemorySaver
from typing import TypedDict

class State(TypedDict):
    foo: str

# Subgraph

def subgraph_node_1(state: State):
    return {"foo": state["foo"] + "bar"}

subgraph_builder = StateGraph(State)
subgraph_builder.add_node(subgraph_node_1)
subgraph_builder.add_edge(START, "subgraph_node_1")
subgraph = subgraph_builder.compile()  # [!code highlight]

# Parent graph

builder = StateGraph(State)
builder.add_node("node_1", subgraph)  # [!code highlight]
builder.add_edge(START, "node_1")

checkpointer = InMemorySaver()
graph = builder.compile(checkpointer=checkpointer)  # [!code highlight]
```

也可以为子图单独配置检查点行为。不同持久化级别如何支持中断、保留状态并接续执行，见[子图持久化](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md#subgraph-persistence)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
subgraph_builder = StateGraph(...)
subgraph = subgraph_builder.compile(checkpointer=True)  # [!code highlight]
```

## 添加长期记忆 {#add-long-term-memory}

通过长期记忆可跨对话保存某个用户或应用的数据。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.store.memory import InMemoryStore  # [!code highlight]
from langgraph.graph import StateGraph

store = InMemoryStore()  # [!code highlight]

builder = StateGraph(...)
graph = builder.compile(store=store)  # [!code highlight]
```

### 在节点内访问存储 {#access-the-store-inside-nodes}

使用存储编译图后，LangGraph 会自动向节点函数注入该存储。建议通过 `Runtime` 对象访问。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass
from langgraph.runtime import Runtime
from langgraph.graph import StateGraph, MessagesState, START
from langchain_core.utils.uuid import uuid7
@dataclass
class Context:
    user_id: str

async def call_model(state: MessagesState, runtime: Runtime[Context]):  # [!code highlight]
    user_id = runtime.context.user_id  # [!code highlight]
    namespace = (user_id, "memories")

    # Search for relevant memories
    memories = await runtime.store.asearch(  # [!code highlight]
        namespace, query=state["messages"][-1].content, limit=3
    )
    info = "\n".join([d.value["data"] for d in memories])

    # ... Use memories in model call

    # Store a new memory
    await runtime.store.aput(  # [!code highlight]
        namespace, str(uuid7()), {"data": "User prefers dark mode"}
    )

builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
builder.add_node(call_model)
builder.add_edge(START, "call_model")
graph = builder.compile(store=store)

# Pass context at invocation time
graph.invoke(
    {"messages": [{"role": "user", "content": "hi"}]},
    {"configurable": {"thread_id": "1"}},
    context=Context(user_id="1"),  # [!code highlight]
)
```

### 在生产环境中使用 {#use-in-production-2}

生产环境请使用由数据库支持的存储：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.store.postgres import PostgresStore

DB_URI = "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable"
with PostgresStore.from_conn_string(DB_URI) as store:  # [!code highlight]
    builder = StateGraph(...)
    graph = builder.compile(store=store)  # [!code highlight]
```

> [accordion] 示例：使用 Postgres 存储
>
> ```
> pip install -U "psycopg[binary,pool]" langgraph langgraph-checkpoint-postgres
> ```
>
> > [!TIP]
> >
> > 首次使用 Postgres 存储时，需要调用 `store.setup()`。
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from dataclasses import dataclass
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver
> > from langgraph.store.postgres.aio import AsyncPostgresStore  # [!code highlight]
> > from langgraph.runtime import Runtime  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > @dataclass
> > class Context:
> >     user_id: str
> >
> > async def call_model(  # [!code highlight]
> >     state: MessagesState,
> >     runtime: Runtime[Context],  # [!code highlight]
> > ):
> >     user_id = runtime.context.user_id  # [!code highlight]
> >     namespace = ("memories", user_id)
> >     memories = await runtime.store.asearch(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >     info = "\n".join([d.value["data"] for d in memories])
> >     system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >     # Store new memories if the user asks the model to remember
> >     last_message = state["messages"][-1]
> >     if "remember" in last_message.content.lower():
> >         memory = "User name is Bob"
> >         await runtime.store.aput(namespace, str(uuid7()), {"data": memory})  # [!code highlight]
> >
> >     response = await model.ainvoke(
> >         [{"role": "system", "content": system_msg}] + state["messages"]
> >     )
> >     return {"messages": response}
> >
> > DB_URI = "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable"
> >
> > async with (
> >     AsyncPostgresStore.from_conn_string(DB_URI) as store,  # [!code highlight]
> >     AsyncPostgresSaver.from_conn_string(DB_URI) as checkpointer,
> > ):
> >     # await store.setup()
> >     # await checkpointer.setup()
> >
> >     builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {"configurable": {"thread_id": "1"}}
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> >
> >     config = {"configurable": {"thread_id": "2"}}
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     async for message in stream.messages:
> >         async for token in message.text:
> >             print(token, end="", flush=True)
> > ```
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from dataclasses import dataclass
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.postgres import PostgresSaver
> > from langgraph.store.postgres import PostgresStore  # [!code highlight]
> > from langgraph.runtime import Runtime  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > @dataclass
> > class Context:
> >     user_id: str
> >
> > def call_model(  # [!code highlight]
> >     state: MessagesState,
> >     runtime: Runtime[Context],  # [!code highlight]
> > ):
> >     user_id = runtime.context.user_id  # [!code highlight]
> >     namespace = ("memories", user_id)
> >     memories = runtime.store.search(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >     info = "\n".join([d.value["data"] for d in memories])
> >     system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >     # Store new memories if the user asks the model to remember
> >     last_message = state["messages"][-1]
> >     if "remember" in last_message.content.lower():
> >         memory = "User name is Bob"
> >         runtime.store.put(namespace, str(uuid7()), {"data": memory})  # [!code highlight]
> >
> >     response = model.invoke(
> >         [{"role": "system", "content": system_msg}] + state["messages"]
> >     )
> >     return {"messages": response}
> >
> > DB_URI = "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable"
> >
> > with (
> >     PostgresStore.from_conn_string(DB_URI) as store,  # [!code highlight]
> >     PostgresSaver.from_conn_string(DB_URI) as checkpointer,
> > ):
> >     # store.setup()
> >     # checkpointer.setup()
> >
> >     builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {"configurable": {"thread_id": "1"}}
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> >
> >     config = {"configurable": {"thread_id": "2"}}
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     for snapshot in stream.values:
> >         print(snapshot)
> > ```

> [accordion] 示例：使用 MongoDB 存储
>
> ```
> pip install -U langgraph-store-mongodb langgraph-checkpoint-mongodb
> ```
>
> > [!TIP]
> >
> > 使用 `query` 进行语义搜索需要 MongoDB 向量搜索功能（`$vectorSearch`）。该功能可以在 [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) 上运行，也可以在配置了 [Search and Vector Search](https://www.mongodb.com/docs/search/self-managed/current/)（`mongot`）的自托管 MongoDB 上运行。仅有 `mongod`、没有 `mongot` 并不够。打开存储时，传入由 `create_vector_index_config` 生成的 `index_config`。创建索引可能超过默认的 15 秒等待时间，首次运行时可调高 `auto_index_timeout`。Atlas 集群配置见[这份指南](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/)；向量索引设置及智能体操作示例见[用 MongoDB Atlas 实现长期记忆](https://docs.langchain.com/oss/python/integrations/memory/mongodb-long-term-memory)。
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > import os
> > from collections.abc import Sequence
> > from dataclasses import dataclass
> > from uuid import uuid4
> >
> > from langchain.chat_models import init_chat_model
> > from langgraph.checkpoint.mongodb import MongoDBSaver  # [!code highlight]
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.runtime import Runtime  # [!code highlight]
> > from langgraph.store.mongodb import MongoDBStore, create_vector_index_config  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > def embed(texts: Sequence[str]) -> list[list[float]]:
> >     # Replace with an embeddings model or LangChain Embeddings instance
> >     return [[1.0, 2.0] for _ in texts]
> >
> > @dataclass
> > class Context:
> >     user_id: str
> >
> > async def call_model(  # [!code highlight]
> >     state: MessagesState,
> >     runtime: Runtime[Context],  # [!code highlight]
> > ):
> >     user_id = runtime.context.user_id  # [!code highlight]
> >     namespace = ("memories", user_id)
> >     memories = await runtime.store.asearch(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >     info = "\n".join([d.value["data"] for d in memories])
> >     system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >     # Store new memories if the user asks the model to remember
> >     last_message = state["messages"][-1]
> >     if "remember" in last_message.content.lower():
> >         memory = "User name is Bob"
> >         await runtime.store.aput(namespace, str(uuid4()), {"data": memory})  # [!code highlight]
> >
> >     response = await model.ainvoke(
> >         [{"role": "system", "content": system_msg}] + state["messages"]
> >     )
> >     return {"messages": response}
> >
> > MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]
> > index_config = create_vector_index_config(embed=embed, dims=2, fields=["data"])  # [!code highlight]
> >
> > with (
> >     MongoDBStore.from_conn_string(  # [!code highlight]
> >         MONGODB_ATLAS_URI,
> >         index_config=index_config,  # [!code highlight]
> >         auto_index_timeout=120,
> >     ) as store,
> >     MongoDBSaver.from_conn_string(MONGODB_ATLAS_URI) as checkpointer,
> > ):
> >     builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     import asyncio
> >
> >     async def run():
> >         config = {"configurable": {"thread_id": "1"}}
> >         stream = await graph.astream_events(
> >             {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >             config,
> >             version="v3",
> >             context=Context(user_id="1"),  # [!code highlight]
> >         )
> >         async for snapshot in stream.values:
> >             snapshot["messages"][-1].pretty_print()
> >
> >         config = {"configurable": {"thread_id": "2"}}
> >         stream = await graph.astream_events(
> >             {"messages": [{"role": "user", "content": "what is my name?"}]},
> >             config,
> >             version="v3",
> >             context=Context(user_id="1"),  # [!code highlight]
> >         )
> >         async for snapshot in stream.values:
> >             snapshot["messages"][-1].pretty_print()
> >
> >     asyncio.run(run())
> > ```
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > import os
> > from collections.abc import Sequence
> > from dataclasses import dataclass
> > from uuid import uuid4
> >
> > from langchain.chat_models import init_chat_model
> > from langgraph.checkpoint.mongodb import MongoDBSaver  # [!code highlight]
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.runtime import Runtime  # [!code highlight]
> > from langgraph.store.mongodb import MongoDBStore, create_vector_index_config  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > def embed(texts: Sequence[str]) -> list[list[float]]:
> >     # Replace with an embeddings model or LangChain Embeddings instance
> >     return [[1.0, 2.0] for _ in texts]
> >
> > @dataclass
> > class Context:
> >     user_id: str
> >
> > def call_model(  # [!code highlight]
> >     state: MessagesState,
> >     runtime: Runtime[Context],  # [!code highlight]
> > ):
> >     user_id = runtime.context.user_id  # [!code highlight]
> >     namespace = ("memories", user_id)
> >     memories = runtime.store.search(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >     info = "\n".join([d.value["data"] for d in memories])
> >     system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >     # Store new memories if the user asks the model to remember
> >     last_message = state["messages"][-1]
> >     if "remember" in last_message.content.lower():
> >         memory = "User name is Bob"
> >         runtime.store.put(namespace, str(uuid4()), {"data": memory})  # [!code highlight]
> >
> >     response = model.invoke(
> >         [{"role": "system", "content": system_msg}] + state["messages"]
> >     )
> >     return {"messages": response}
> >
> > MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]
> > index_config = create_vector_index_config(embed=embed, dims=2, fields=["data"])  # [!code highlight]
> >
> > with (
> >     MongoDBStore.from_conn_string(  # [!code highlight]
> >         MONGODB_ATLAS_URI,
> >         index_config=index_config,  # [!code highlight]
> >         auto_index_timeout=120,
> >     ) as store,
> >     MongoDBSaver.from_conn_string(MONGODB_ATLAS_URI) as checkpointer,
> > ):
> >     builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {"configurable": {"thread_id": "1"}}
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> >
> >     config = {"configurable": {"thread_id": "2"}}
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> > ```

> [accordion] 示例：使用 Redis 存储
>
> ```
> pip install -U langgraph langgraph-checkpoint-redis
> ```
>
> > [!TIP]
> >
> > 首次使用 [Redis 存储](https://pypi.org/project/langgraph-checkpoint-redis/)时，需要调用 `store.setup()`。
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from dataclasses import dataclass
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.redis.aio import AsyncRedisSaver
> > from langgraph.store.redis.aio import AsyncRedisStore  # [!code highlight]
> > from langgraph.runtime import Runtime  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > @dataclass
> > class Context:
> >     user_id: str
> >
> > async def call_model(  # [!code highlight]
> >     state: MessagesState,
> >     runtime: Runtime[Context],  # [!code highlight]
> > ):
> >     user_id = runtime.context.user_id  # [!code highlight]
> >     namespace = ("memories", user_id)
> >     memories = await runtime.store.asearch(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >     info = "\n".join([d.value["data"] for d in memories])
> >     system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >     # Store new memories if the user asks the model to remember
> >     last_message = state["messages"][-1]
> >     if "remember" in last_message.content.lower():
> >         memory = "User name is Bob"
> >         await runtime.store.aput(namespace, str(uuid7()), {"data": memory})  # [!code highlight]
> >
> >     response = await model.ainvoke(
> >         [{"role": "system", "content": system_msg}] + state["messages"]
> >     )
> >     return {"messages": response}
> >
> > DB_URI = "redis://localhost:6379"
> >
> > async with (
> >     AsyncRedisStore.from_conn_string(DB_URI) as store,  # [!code highlight]
> >     AsyncRedisSaver.from_conn_string(DB_URI) as checkpointer,
> > ):
> >     # await store.setup()
> >     # await checkpointer.asetup()
> >
> >     builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {"configurable": {"thread_id": "1"}}
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     async for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> >
> >     config = {"configurable": {"thread_id": "2"}}
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     async for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> > ```
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from dataclasses import dataclass
> > from langchain.chat_models import init_chat_model
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.checkpoint.redis import RedisSaver
> > from langgraph.store.redis import RedisStore  # [!code highlight]
> > from langgraph.runtime import Runtime  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> >
> > @dataclass
> > class Context:
> >     user_id: str
> >
> > def call_model(  # [!code highlight]
> >     state: MessagesState,
> >     runtime: Runtime[Context],  # [!code highlight]
> > ):
> >     user_id = runtime.context.user_id  # [!code highlight]
> >     namespace = ("memories", user_id)
> >     memories = runtime.store.search(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >     info = "\n".join([d.value["data"] for d in memories])
> >     system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >     # Store new memories if the user asks the model to remember
> >     last_message = state["messages"][-1]
> >     if "remember" in last_message.content.lower():
> >         memory = "User name is Bob"
> >         runtime.store.put(namespace, str(uuid7()), {"data": memory})  # [!code highlight]
> >
> >     response = model.invoke(
> >         [{"role": "system", "content": system_msg}] + state["messages"]
> >     )
> >     return {"messages": response}
> >
> > DB_URI = "redis://localhost:6379"
> >
> > with (
> >     RedisStore.from_conn_string(DB_URI) as store,  # [!code highlight]
> >     RedisSaver.from_conn_string(DB_URI) as checkpointer,
> > ):
> >     store.setup()
> >     checkpointer.setup()
> >
> >     builder = StateGraph(MessagesState, context_schema=Context)  # [!code highlight]
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {"configurable": {"thread_id": "1"}}
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> >
> >     config = {"configurable": {"thread_id": "2"}}
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,
> >         version="v3",
> >         context=Context(user_id="1"),  # [!code highlight]
> >     )
> >     for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> > ```

> [accordion] 示例：使用 Oracle 存储
>
> ```
> pip install -U langgraph langgraph-oracledb langchain-openai
> ```
>
> > [!NOTE]
> >
> > **环境配置**
> > 使用 [Oracle 存储](https://pypi.org/project/langgraph-oracledb/)需要 Oracle AI Database 实例。语义 `search` 使用的向量索引依赖 [Oracle AI Vector Search](https://docs.oracle.com/en/database/oracle/oracle-database/23/vecse/)。
>
> > [!TIP]
> >
> > 首次使用 Oracle 存储和检查点保存器时，需要调用 `store.setup()` 和 `checkpointer.setup()`。
>
> > [tab] 同步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> >
> > from langchain.chat_models import init_chat_model
> > from langchain.embeddings import init_embeddings
> > from langchain_core.runnables import RunnableConfig
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.store.base import BaseStore
> > from langgraph_oracledb.checkpoint.oracle import OracleSaver
> > from langgraph_oracledb.store.oracle import OracleStore  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> > embeddings = init_embeddings("openai:text-embedding-3-small")
> >
> > DB_URI = "user/password@localhost:1521/FREEPDB1"
> >
> > with (
> >     OracleStore.from_conn_string(  # [!code highlight]
> >         DB_URI,
> >         index={"embed": embeddings, "dims": 1536},  # [!code highlight]
> >     ) as store,
> >     OracleSaver.from_conn_string(DB_URI) as checkpointer,
> > ):
> >     store.setup()
> >     checkpointer.setup()
> >
> >     def call_model(
> >         state: MessagesState,
> >         config: RunnableConfig,
> >         *,
> >         store: BaseStore,  # [!code highlight]
> >     ):
> >         user_id = config["configurable"]["user_id"]
> >         namespace = ("memories", user_id)
> >         memories = store.search(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >         info = "\n".join([d.value["data"] for d in memories])
> >         system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >         # Store new memories if the user asks the model to remember
> >         last_message = state["messages"][-1]
> >         if "remember" in last_message.content.lower():
> >             memory = "User name is Bob"
> >             store.put(namespace, str(uuid7()), {"data": memory})  # [!code highlight]
> >
> >         response = model.invoke(
> >             [{"role": "system", "content": system_msg}] + state["messages"]
> >         )
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1",  # [!code highlight]
> >             "user_id": "1",  # [!code highlight]
> >         }
> >     }
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "2",  # [!code highlight]
> >             "user_id": "1",
> >         }
> >     }
> >
> >     stream = graph.stream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> > ```
>
> > [tab] 异步
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> >
> > from langchain.chat_models import init_chat_model
> > from langchain.embeddings import init_embeddings
> > from langchain_core.runnables import RunnableConfig
> > from langgraph.graph import StateGraph, MessagesState, START
> > from langgraph.store.base import BaseStore
> > from langgraph_oracledb.checkpoint.oracle import AsyncOracleSaver
> > from langgraph_oracledb.store.oracle import AsyncOracleStore  # [!code highlight]
> >
> > model = init_chat_model(model="claude-haiku-4-5-20251001")
> > embeddings = init_embeddings("openai:text-embedding-3-small")
> >
> > DB_URI = "user/password@localhost:1521/FREEPDB1"
> >
> > async with (
> >     AsyncOracleStore.from_conn_string(  # [!code highlight]
> >         DB_URI,
> >         index={"embed": embeddings, "dims": 1536},  # [!code highlight]
> >     ) as store,
> >     AsyncOracleSaver.from_conn_string(DB_URI) as checkpointer,
> > ):
> >     await store.setup()
> >     await checkpointer.setup()
> >
> >     async def call_model(
> >         state: MessagesState,
> >         config: RunnableConfig,
> >         *,
> >         store: BaseStore,  # [!code highlight]
> >     ):
> >         user_id = config["configurable"]["user_id"]
> >         namespace = ("memories", user_id)
> >         memories = await store.asearch(namespace, query=str(state["messages"][-1].content))  # [!code highlight]
> >         info = "\n".join([d.value["data"] for d in memories])
> >         system_msg = f"You are a helpful assistant talking to the user. User info: {info}"
> >
> >         # Store new memories if the user asks the model to remember
> >         last_message = state["messages"][-1]
> >         if "remember" in last_message.content.lower():
> >             memory = "User name is Bob"
> >             await store.aput(namespace, str(uuid7()), {"data": memory})  # [!code highlight]
> >
> >         response = await model.ainvoke(
> >             [{"role": "system", "content": system_msg}] + state["messages"]
> >         )
> >         return {"messages": response}
> >
> >     builder = StateGraph(MessagesState)
> >     builder.add_node(call_model)
> >     builder.add_edge(START, "call_model")
> >
> >     graph = builder.compile(
> >         checkpointer=checkpointer,
> >         store=store,  # [!code highlight]
> >     )
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "1",  # [!code highlight]
> >             "user_id": "1",  # [!code highlight]
> >         }
> >     }
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "Hi! Remember: my name is Bob"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> >
> >     config = {
> >         "configurable": {
> >             "thread_id": "2",  # [!code highlight]
> >             "user_id": "1",
> >         }
> >     }
> >
> >     stream = await graph.astream_events(
> >         {"messages": [{"role": "user", "content": "what is my name?"}]},
> >         config,  # [!code highlight]
> >         version="v3",
> >     )
> >     async for snapshot in stream.values:
> >         snapshot["messages"][-1].pretty_print()
> > ```

### 使用语义搜索 {#use-semantic-search}

在图的记忆存储中启用语义搜索，智能体就可以按语义相似度查找数据项。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.embeddings import init_embeddings
from langgraph.store.memory import InMemoryStore

# Create store with semantic search enabled
embeddings = init_embeddings("openai:text-embedding-3-small")
store = InMemoryStore(
    index={
        "embed": embeddings,
        "dims": 1536,
    }
)

store.put(("user_123", "memories"), "1", {"text": "I love pizza"})
store.put(("user_123", "memories"), "2", {"text": "I am a plumber"})

items = store.search(
    ("user_123", "memories"), query="I'm hungry", limit=1
)
```

> [accordion] 支持语义搜索的长期记忆
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>
> from langchain.embeddings import init_embeddings
> from langchain.chat_models import init_chat_model
> from langgraph.store.memory import InMemoryStore
> from langgraph.graph import START, MessagesState, StateGraph
> from langgraph.runtime import Runtime  # [!code highlight]
>
> model = init_chat_model("gpt-5.4-mini")
>
> # Create store with semantic search enabled
> embeddings = init_embeddings("openai:text-embedding-3-small")
> store = InMemoryStore(
>     index={
>         "embed": embeddings,
>         "dims": 1536,
>     }
> )
>
> store.put(("user_123", "memories"), "1", {"text": "I love pizza"})
> store.put(("user_123", "memories"), "2", {"text": "I am a plumber"})
>
> async def chat(state: MessagesState, runtime: Runtime):  # [!code highlight]
>     # Search based on user's last message
>     items = await runtime.store.asearch(  # [!code highlight]
>         ("user_123", "memories"), query=state["messages"][-1].content
>     )
>     memories = "\n".join(
>         item.value["text"]
>         for item in items
>         if item.score is not None and item.score > 0.2
>     )
>     memories = f"## Memories of user\n{memories}" if memories else ""
>     response = await model.ainvoke(
>         [
>             {"role": "system", "content": f"You are a helpful assistant.\n{memories}"},
>             *state["messages"],
>         ]
>     )
>     return {"messages": [response]}
>
>
> builder = StateGraph(MessagesState)
> builder.add_node(chat)
> builder.add_edge(START, "chat")
> graph = builder.compile(store=store)
>
> stream = await graph.astream_events(
>     {"messages": [{"role": "user", "content": "I'm hungry"}]},
>     version="v3",
> )
> async for message in stream.messages:
>     async for token in message.text:
>         print(token, end="", flush=True)
> ```

## 管理短期记忆 {#manage-short-term-memory}

启用[短期记忆](#add-short-term-memory)后，检查点保存器会在同一线程中跨轮次保留图状态。调用模型的节点决定将状态中的哪些数据作为模型输入。保存状态并不会自动将所有状态发送给模型。把过长的消息历史传给模型，可能超出其上下文窗口。常见的处理方法包括：

* [裁剪消息](#trim-messages)：调用大语言模型前，移除最前面或最后面的 N 条消息。
* [删除消息](#delete-messages)：从 LangGraph 状态中永久删除。
* [总结消息](#summarize-messages)：概括较早的历史消息，并用摘要替换原消息。
* [管理检查点](#manage-checkpoints)：保存和检索消息历史。
* 使用自定义策略，例如筛选消息。

这些方法让智能体可以记住对话进展，同时不超出大语言模型的上下文窗口。

### 裁剪消息 {#trim-messages}

大多数模型支持的上下文窗口都有上限，以词元数计算。一种做法是统计消息历史中的词元数，在接近上限时裁剪。使用 LangChain 时，可以用消息裁剪工具，指定要从列表中保留的词元数，以及边界处理的 `strategy`，例如保留最后 `max_tokens` 个词元。

在下例中，节点将裁剪后的消息列表传给模型，但不会从状态中移除消息。

调用 [`trim_messages`](https://reference.langchain.com/python/langchain-core/messages/utils/trim_messages) 函数，裁剪消息历史：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.messages.utils import (  # [!code highlight]
    trim_messages,  # [!code highlight]
    count_tokens_approximately  # [!code highlight]
)  # [!code highlight]

def call_model(state: MessagesState):
    messages = trim_messages(  # [!code highlight]
        state["messages"],
        strategy="last",
        token_counter=count_tokens_approximately,
        max_tokens=128,
        start_on="human",
        end_on=("human", "tool"),
    )
    response = model.invoke(messages)
    return {"messages": [response]}

builder = StateGraph(MessagesState)
builder.add_node(call_model)
...
```

> [accordion] 完整示例：裁剪消息
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_core.messages.utils import (
>     trim_messages,  # [!code highlight]
>     count_tokens_approximately  # [!code highlight]
> )
> from langchain.chat_models import init_chat_model
> from langgraph.graph import StateGraph, START, MessagesState
>
> model = init_chat_model("claude-sonnet-4-6")
> summarization_model = model.bind(max_tokens=128)
>
> def call_model(state: MessagesState):
>     messages = trim_messages(  # [!code highlight]
>         state["messages"],
>         strategy="last",
>         token_counter=count_tokens_approximately,
>         max_tokens=128,
>         start_on="human",
>         end_on=("human", "tool"),
>     )
>     response = model.invoke(messages)
>     return {"messages": [response]}
>
> checkpointer = InMemorySaver()
> builder = StateGraph(MessagesState)
> builder.add_node(call_model)
> builder.add_edge(START, "call_model")
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "1"}}
> graph.invoke({"messages": "hi, my name is bob"}, config)
> graph.invoke({"messages": "write a short poem about cats"}, config)
> graph.invoke({"messages": "now do the same but for dogs"}, config)
> final_response = graph.invoke({"messages": "what's my name?"}, config)
>
> final_response["messages"][-1].pretty_print()
> ```
>
> ```
> ================================== Ai Message ==================================
>
> Your name is Bob, as you mentioned when you first introduced yourself.
> ```

### 删除消息 {#delete-messages}

可以从图状态中删除消息以管理历史记录。这适合需要移除特定消息或彻底清空历史的情况。

使用 `RemoveMessage` 可从图状态中删除消息。要让 `RemoveMessage` 生效，状态键必须使用 [`add_messages`](https://reference.langchain.com/python/langgraph/graph/message/add_messages) [归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)，例如 [`MessagesState`](https://docs.langchain.com/oss/python/langgraph/graph-api#messagesstate) 中的消息键。

删除指定消息：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import RemoveMessage  # [!code highlight]

def delete_messages(state):
    messages = state["messages"]
    if len(messages) > 2:
        # remove the earliest two messages
        return {"messages": [RemoveMessage(id=m.id) for m in messages[:2]]}  # [!code highlight]
```

删除**全部**消息：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph.message import REMOVE_ALL_MESSAGES  # [!code highlight]

def delete_messages(state):
    return {"messages": [RemoveMessage(id=REMOVE_ALL_MESSAGES)]}  # [!code highlight]
```

> [!WARNING]
>
> 删除消息后，**务必确认**剩余消息历史仍然有效。请检查你使用的模型服务商的限制。例如：
>
> * 有的服务商要求消息历史以一条 `user` 消息开头。
> * 大多数服务商要求，含工具调用的 `assistant` 消息后面必须有对应的 `tool` 结果消息。

> [accordion] 完整示例：删除消息
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.messages import RemoveMessage  # [!code highlight]
>
> def delete_messages(state):
>     messages = state["messages"]
>     if len(messages) > 2:
>         # remove the earliest two messages
>         return {"messages": [RemoveMessage(id=m.id) for m in messages[:2]]}  # [!code highlight]
>
> def call_model(state: MessagesState):
>     response = model.invoke(state["messages"])
>     return {"messages": response}
>
> builder = StateGraph(MessagesState)
> builder.add_sequence([call_model, delete_messages])
> builder.add_edge(START, "call_model")
>
> checkpointer = InMemorySaver()
> app = builder.compile(checkpointer=checkpointer)
> config = {"configurable": {"thread_id": "1"}}
>
> stream = app.stream_events(
>     {"messages": [{"role": "user", "content": "hi! I'm bob"}]},
>     config,
>     version="v3"
> )
> for snapshot in stream.values:
>     print([(message.type, message.content) for message in snapshot["messages"]])
>
> stream = app.stream_events(
>     {"messages": [{"role": "user", "content": "what's my name?"}]},
>     config,
>     version="v3"
> )
> for snapshot in stream.values:
>     print([(message.type, message.content) for message in snapshot["messages"]])
> ```
>
> ```
> [('human', "hi! I'm bob")]
> [('human', "hi! I'm bob"), ('ai', 'Hi Bob! How are you doing today? Is there anything I can help you with?')]
> [('human', "hi! I'm bob"), ('ai', 'Hi Bob! How are you doing today? Is there anything I can help you with?'), ('human', "what's my name?")]
> [('human', "hi! I'm bob"), ('ai', 'Hi Bob! How are you doing today? Is there anything I can help you with?'), ('human', "what's my name?"), ('ai', 'Your name is Bob.')]
> [('human', "what's my name?"), ('ai', 'Your name is Bob.')]
> ```

### 总结消息 {#summarize-messages}

如上所示，裁剪或删除消息时，可能丢失消息队列中的信息。有些应用更适合使用聊天模型总结消息历史。

![消息摘要](https://mintcdn.com/langchain-5e9cc07a/ybiAaBfoBvFquMDz/oss/images/summary.png?fit=max\&auto=format\&n=ybiAaBfoBvFquMDz\&q=85\&s=c8ed3facdccd4ef5c7e52902c72ba938)

可以用提示词和编排逻辑来总结消息历史。例如，可以在 LangGraph 中扩展 [`MessagesState`](https://docs.langchain.com/oss/python/langgraph/graph-api#working-with-messages-in-graph-state)，加入一个 `summary` 键：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import MessagesState
class State(MessagesState):
    summary: str
```

这样就能生成对话历史的摘要，也可以将已有摘要作为下一次生成时的上下文。可以在 `messages` 状态键累计了一定数量的消息之后，调用 `summarize_conversation` 节点。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def summarize_conversation(state: State):

    # First, we get any existing summary
    summary = state.get("summary", "")

    # Create our summarization prompt
    if summary:

        # A summary already exists
        summary_message = (
            f"This is a summary of the conversation to date: {summary}\n\n"
            "Extend the summary by taking into account the new messages above:"
        )

    else:
        summary_message = "Create a summary of the conversation above:"

    # Add prompt to our history
    messages = state["messages"] + [HumanMessage(content=summary_message)]
    response = model.invoke(messages)

    # Delete all but the 2 most recent messages
    delete_messages = [RemoveMessage(id=m.id) for m in state["messages"][:-2]]
    return {"summary": response.content, "messages": delete_messages}
```

> [accordion] 完整示例：总结消息
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import Any, TypedDict
>
> from langchain.chat_models import init_chat_model
> from langchain.messages import AnyMessage
> from langchain_core.messages.utils import count_tokens_approximately
> from langgraph.graph import StateGraph, START, MessagesState
> from langgraph.checkpoint.memory import InMemorySaver
> from langmem.short_term import SummarizationNode, RunningSummary  # [!code highlight]
>
> model = init_chat_model("claude-sonnet-4-6")
> summarization_model = model.bind(max_tokens=128)
>
> class State(MessagesState):
>     context: dict[str, RunningSummary]  # [!code highlight]
>
> class LLMInputState(TypedDict):  # [!code highlight]
>     summarized_messages: list[AnyMessage]
>     context: dict[str, RunningSummary]
>
> summarization_node = SummarizationNode(  # [!code highlight]
>     token_counter=count_tokens_approximately,
>     model=summarization_model,
>     max_tokens=256,
>     max_tokens_before_summary=256,
>     max_summary_tokens=128,
> )
>
> def call_model(state: LLMInputState):  # [!code highlight]
>     response = model.invoke(state["summarized_messages"])
>     return {"messages": [response]}
>
> checkpointer = InMemorySaver()
> builder = StateGraph(State)
> builder.add_node(call_model)
> builder.add_node("summarize", summarization_node)  # [!code highlight]
> builder.add_edge(START, "summarize")
> builder.add_edge("summarize", "call_model")
> graph = builder.compile(checkpointer=checkpointer)
>
> # Invoke the graph
> config = {"configurable": {"thread_id": "1"}}
> graph.invoke({"messages": "hi, my name is bob"}, config)
> graph.invoke({"messages": "write a short poem about cats"}, config)
> graph.invoke({"messages": "now do the same but for dogs"}, config)
> final_response = graph.invoke({"messages": "what's my name?"}, config)
>
> final_response["messages"][-1].pretty_print()
> print("\nSummary:", final_response["context"]["running_summary"].summary)
> ```
>
> 1. 将持续更新的摘要保存在 `context` 字段中，
>
>    这是 `SummarizationNode` 所需的字段。
>
> 1. 定义私有状态，仅用于筛选
>
>    传给 `call_model` 节点的输入。
>
> 1. 此处传入私有输入状态，隔离摘要节点返回的消息。
>
> ```
> ================================== Ai Message ==================================
>
> From our conversation, I can see that you introduced yourself as Bob. That's the name you shared with me when we began talking.
>
> Summary: In this conversation, I was introduced to Bob, who then asked me to write a poem about cats. I composed a poem titled "The Mystery of Cats" that captured cats' graceful movements, independent nature, and their special relationship with humans. Bob then requested a similar poem about dogs, so I wrote "The Joy of Dogs," which highlighted dogs' loyalty, enthusiasm, and loving companionship. Both poems were written in a similar style but emphasized the distinct characteristics that make each pet special.
> ```

### 管理检查点 {#manage-checkpoints}

可以查看和删除检查点保存器记录的信息。

#### 查看线程状态 {#view-thread-state}

> [tab] 图 API
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {
>     "configurable": {
>         "thread_id": "1",  # [!code highlight]
>         # optionally provide an ID for a specific checkpoint,
>         # otherwise the latest checkpoint is shown
>         # "checkpoint_id": "1f029ca3-1f5b-6704-8004-820c16b69a5a"  # [!code highlight]
>
>     }
> }
> graph.get_state(config)  # [!code highlight]
> ```
>
> ```
> StateSnapshot(
>     values={'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today?), HumanMessage(content="what's my name?"), AIMessage(content='Your name is Bob.')]}, next=(),
>     config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1f5b-6704-8004-820c16b69a5a'}},
>     metadata={
>         'source': 'loop',
>         'writes': {'call_model': {'messages': AIMessage(content='Your name is Bob.')}},
>         'step': 4,
>         'parents': {},
>         'thread_id': '1'
>     },
>     created_at='2025-05-05T16:01:24.680462+00:00',
>     parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1790-6b0a-8003-baf965b6a38f'}},
>     tasks=(),
>     interrupts=()
> )
> ```

> [tab] 检查点保存器 API
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {
>     "configurable": {
>         "thread_id": "1",  # [!code highlight]
>         # optionally provide an ID for a specific checkpoint,
>         # otherwise the latest checkpoint is shown
>         # "checkpoint_id": "1f029ca3-1f5b-6704-8004-820c16b69a5a"  # [!code highlight]
>
>     }
> }
> checkpointer.get_tuple(config)  # [!code highlight]
> ```
>
> ```
> CheckpointTuple(
>     config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1f5b-6704-8004-820c16b69a5a'}},
>     checkpoint={
>         'v': 3,
>         'ts': '2025-05-05T16:01:24.680462+00:00',
>         'id': '1f029ca3-1f5b-6704-8004-820c16b69a5a',
>         'channel_versions': {'__start__': '00000000000000000000000000000005.0.5290678567601859', 'messages': '00000000000000000000000000000006.0.3205149138784782', 'branch:to:call_model': '00000000000000000000000000000006.0.14611156755133758'}, 'versions_seen': {'__input__': {}, '__start__': {'__start__': '00000000000000000000000000000004.0.5736472536395331'}, 'call_model': {'branch:to:call_model': '00000000000000000000000000000005.0.1410174088651449'}},
>         'channel_values': {'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today?), HumanMessage(content="what's my name?"), AIMessage(content='Your name is Bob.')]},
>     },
>     metadata={
>         'source': 'loop',
>         'writes': {'call_model': {'messages': AIMessage(content='Your name is Bob.')}},
>         'step': 4,
>         'parents': {},
>         'thread_id': '1'
>     },
>     parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1790-6b0a-8003-baf965b6a38f'}},
>     pending_writes=[]
> )
> ```

#### 查看线程历史 {#view-the-history-of-the-thread}

> [tab] 图 API
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {
>     "configurable": {
>         "thread_id": "1"  # [!code highlight]
>     }
> }
> list(graph.get_state_history(config))  # [!code highlight]
> ```
>
> ```
> [
>     StateSnapshot(
>         values={'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?'), HumanMessage(content="what's my name?"), AIMessage(content='Your name is Bob.')]},
>         next=(),
>         config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1f5b-6704-8004-820c16b69a5a'}},
>         metadata={'source': 'loop', 'writes': {'call_model': {'messages': AIMessage(content='Your name is Bob.')}}, 'step': 4, 'parents': {}, 'thread_id': '1'},
>         created_at='2025-05-05T16:01:24.680462+00:00',
>         parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1790-6b0a-8003-baf965b6a38f'}},
>         tasks=(),
>         interrupts=()
>     ),
>     StateSnapshot(
>         values={'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?'), HumanMessage(content="what's my name?")]},
>         next=('call_model',),
>         config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1790-6b0a-8003-baf965b6a38f'}},
>         metadata={'source': 'loop', 'writes': None, 'step': 3, 'parents': {}, 'thread_id': '1'},
>         created_at='2025-05-05T16:01:23.863421+00:00',
>         parent_config={...}
>         tasks=(PregelTask(id='8ab4155e-6b15-b885-9ce5-bed69a2c305c', name='call_model', path=('__pregel_pull', 'call_model'), error=None, interrupts=(), state=None, result={'messages': AIMessage(content='Your name is Bob.')}),),
>         interrupts=()
>     ),
>     StateSnapshot(
>         values={'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')]},
>         next=('__start__',),
>         config={...},
>         metadata={'source': 'input', 'writes': {'__start__': {'messages': [{'role': 'user', 'content': "what's my name?"}]}}, 'step': 2, 'parents': {}, 'thread_id': '1'},
>         created_at='2025-05-05T16:01:23.863173+00:00',
>         parent_config={...}
>         tasks=(PregelTask(id='24ba39d6-6db1-4c9b-f4c5-682aeaf38dcd', name='__start__', path=('__pregel_pull', '__start__'), error=None, interrupts=(), state=None, result={'messages': [{'role': 'user', 'content': "what's my name?"}]}),),
>         interrupts=()
>     ),
>     StateSnapshot(
>         values={'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')]},
>         next=(),
>         config={...},
>         metadata={'source': 'loop', 'writes': {'call_model': {'messages': AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')}}, 'step': 1, 'parents': {}, 'thread_id': '1'},
>         created_at='2025-05-05T16:01:23.862295+00:00',
>         parent_config={...}
>         tasks=(),
>         interrupts=()
>     ),
>     StateSnapshot(
>         values={'messages': [HumanMessage(content="hi! I'm bob")]},
>         next=('call_model',),
>         config={...},
>         metadata={'source': 'loop', 'writes': None, 'step': 0, 'parents': {}, 'thread_id': '1'},
>         created_at='2025-05-05T16:01:22.278960+00:00',
>         parent_config={...}
>         tasks=(PregelTask(id='8cbd75e0-3720-b056-04f7-71ac805140a0', name='call_model', path=('__pregel_pull', 'call_model'), error=None, interrupts=(), state=None, result={'messages': AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')}),),
>         interrupts=()
>     ),
>     StateSnapshot(
>         values={'messages': []},
>         next=('__start__',),
>         config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-0870-6ce2-bfff-1f3f14c3e565'}},
>         metadata={'source': 'input', 'writes': {'__start__': {'messages': [{'role': 'user', 'content': "hi! I'm bob"}]}}, 'step': -1, 'parents': {}, 'thread_id': '1'},
>         created_at='2025-05-05T16:01:22.277497+00:00',
>         parent_config=None,
>         tasks=(PregelTask(id='d458367b-8265-812c-18e2-33001d199ce6', name='__start__', path=('__pregel_pull', '__start__'), error=None, interrupts=(), state=None, result={'messages': [{'role': 'user', 'content': "hi! I'm bob"}]}),),
>         interrupts=()
>     )
> ]
> ```

> [tab] 检查点保存器 API
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {
>     "configurable": {
>         "thread_id": "1"  # [!code highlight]
>     }
> }
> list(checkpointer.list(config))  # [!code highlight]
> ```
>
> ```
> [
>     CheckpointTuple(
>         config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1f5b-6704-8004-820c16b69a5a'}},
>         checkpoint={
>             'v': 3,
>             'ts': '2025-05-05T16:01:24.680462+00:00',
>             'id': '1f029ca3-1f5b-6704-8004-820c16b69a5a',
>             'channel_versions': {'__start__': '00000000000000000000000000000005.0.5290678567601859', 'messages': '00000000000000000000000000000006.0.3205149138784782', 'branch:to:call_model': '00000000000000000000000000000006.0.14611156755133758'},
>             'versions_seen': {'__input__': {}, '__start__': {'__start__': '00000000000000000000000000000004.0.5736472536395331'}, 'call_model': {'branch:to:call_model': '00000000000000000000000000000005.0.1410174088651449'}},
>             'channel_values': {'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?'), HumanMessage(content="what's my name?"), AIMessage(content='Your name is Bob.')]},
>         },
>         metadata={'source': 'loop', 'writes': {'call_model': {'messages': AIMessage(content='Your name is Bob.')}}, 'step': 4, 'parents': {}, 'thread_id': '1'},
>         parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1790-6b0a-8003-baf965b6a38f'}},
>         pending_writes=[]
>     ),
>     CheckpointTuple(
>         config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-1790-6b0a-8003-baf965b6a38f'}},
>         checkpoint={
>             'v': 3,
>             'ts': '2025-05-05T16:01:23.863421+00:00',
>             'id': '1f029ca3-1790-6b0a-8003-baf965b6a38f',
>             'channel_versions': {'__start__': '00000000000000000000000000000005.0.5290678567601859', 'messages': '00000000000000000000000000000006.0.3205149138784782', 'branch:to:call_model': '00000000000000000000000000000006.0.14611156755133758'},
>             'versions_seen': {'__input__': {}, '__start__': {'__start__': '00000000000000000000000000000004.0.5736472536395331'}, 'call_model': {'branch:to:call_model': '00000000000000000000000000000005.0.1410174088651449'}},
>             'channel_values': {'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?'), HumanMessage(content="what's my name?")], 'branch:to:call_model': None}
>         },
>         metadata={'source': 'loop', 'writes': None, 'step': 3, 'parents': {}, 'thread_id': '1'},
>         parent_config={...},
>         pending_writes=[('8ab4155e-6b15-b885-9ce5-bed69a2c305c', 'messages', AIMessage(content='Your name is Bob.'))]
>     ),
>     CheckpointTuple(
>         config={...},
>         checkpoint={
>             'v': 3,
>             'ts': '2025-05-05T16:01:23.863173+00:00',
>             'id': '1f029ca3-1790-616e-8002-9e021694a0cd',
>             'channel_versions': {'__start__': '00000000000000000000000000000004.0.5736472536395331', 'messages': '00000000000000000000000000000003.0.7056767754077798', 'branch:to:call_model': '00000000000000000000000000000003.0.22059023329132854'},
>             'versions_seen': {'__input__': {}, '__start__': {'__start__': '00000000000000000000000000000001.0.7040775356287469'}, 'call_model': {'branch:to:call_model': '00000000000000000000000000000002.0.9300422176788571'}},
>             'channel_values': {'__start__': {'messages': [{'role': 'user', 'content': "what's my name?"}]}, 'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')]}
>         },
>         metadata={'source': 'input', 'writes': {'__start__': {'messages': [{'role': 'user', 'content': "what's my name?"}]}}, 'step': 2, 'parents': {}, 'thread_id': '1'},
>         parent_config={...},
>         pending_writes=[('24ba39d6-6db1-4c9b-f4c5-682aeaf38dcd', 'messages', [{'role': 'user', 'content': "what's my name?"}]), ('24ba39d6-6db1-4c9b-f4c5-682aeaf38dcd', 'branch:to:call_model', None)]
>     ),
>     CheckpointTuple(
>         config={...},
>         checkpoint={
>             'v': 3,
>             'ts': '2025-05-05T16:01:23.862295+00:00',
>             'id': '1f029ca3-178d-6f54-8001-d7b180db0c89',
>             'channel_versions': {'__start__': '00000000000000000000000000000002.0.18673090920108737', 'messages': '00000000000000000000000000000003.0.7056767754077798', 'branch:to:call_model': '00000000000000000000000000000003.0.22059023329132854'},
>             'versions_seen': {'__input__': {}, '__start__': {'__start__': '00000000000000000000000000000001.0.7040775356287469'}, 'call_model': {'branch:to:call_model': '00000000000000000000000000000002.0.9300422176788571'}},
>             'channel_values': {'messages': [HumanMessage(content="hi! I'm bob"), AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')]}
>         },
>         metadata={'source': 'loop', 'writes': {'call_model': {'messages': AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?')}}, 'step': 1, 'parents': {}, 'thread_id': '1'},
>         parent_config={...},
>         pending_writes=[]
>     ),
>     CheckpointTuple(
>         config={...},
>         checkpoint={
>             'v': 3,
>             'ts': '2025-05-05T16:01:22.278960+00:00',
>             'id': '1f029ca3-0874-6612-8000-339f2abc83b1',
>             'channel_versions': {'__start__': '00000000000000000000000000000002.0.18673090920108737', 'messages': '00000000000000000000000000000002.0.30296526818059655', 'branch:to:call_model': '00000000000000000000000000000002.0.9300422176788571'},
>             'versions_seen': {'__input__': {}, '__start__': {'__start__': '00000000000000000000000000000001.0.7040775356287469'}},
>             'channel_values': {'messages': [HumanMessage(content="hi! I'm bob")], 'branch:to:call_model': None}
>         },
>         metadata={'source': 'loop', 'writes': None, 'step': 0, 'parents': {}, 'thread_id': '1'},
>         parent_config={...},
>         pending_writes=[('8cbd75e0-3720-b056-04f7-71ac805140a0', 'messages', AIMessage(content='Hi Bob! How are you doing today? Is there anything I can help you with?'))]
>     ),
>     CheckpointTuple(
>         config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1f029ca3-0870-6ce2-bfff-1f3f14c3e565'}},
>         checkpoint={
>             'v': 3,
>             'ts': '2025-05-05T16:01:22.277497+00:00',
>             'id': '1f029ca3-0870-6ce2-bfff-1f3f14c3e565',
>             'channel_versions': {'__start__': '00000000000000000000000000000001.0.7040775356287469'},
>             'versions_seen': {'__input__': {}},
>             'channel_values': {'__start__': {'messages': [{'role': 'user', 'content': "hi! I'm bob"}]}}
>         },
>         metadata={'source': 'input', 'writes': {'__start__': {'messages': [{'role': 'user', 'content': "hi! I'm bob"}]}}, 'step': -1, 'parents': {}, 'thread_id': '1'},
>         parent_config=None,
>         pending_writes=[('d458367b-8265-812c-18e2-33001d199ce6', 'messages', [{'role': 'user', 'content': "hi! I'm bob"}]), ('d458367b-8265-812c-18e2-33001d199ce6', 'branch:to:call_model', None)]
>     )
> ]
> ```

#### 删除线程的全部检查点 {#delete-all-checkpoints-for-a-thread}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
thread_id = "1"
checkpointer.delete_thread(thread_id)
```

## 数据库管理 {#database-management}

如果用 Postgres、Redis、Oracle 等由数据库支持的实现存储短期记忆或长期记忆，需要先执行迁移来建立必要的数据结构，然后才能与数据库一起使用。

按惯例，大多数面向特定数据库的库会在检查点保存器或存储实例上定义 `setup()`，用来执行必要的迁移。不过，应查阅自己的 [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.base.BaseCheckpointSaver) 或 [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 实现，确认准确的方法名称和用法。

建议把迁移设为单独的部署步骤，也可以确保它在服务器启动时运行。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/add-memory.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
