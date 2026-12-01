---
title: "Long-term memory with MongoDB Atlas"
titleZh: "使用 MongoDB Atlas 实现长期记忆"
source: "https://docs.langchain.com/oss/python/integrations/memory/mongodb-long-term-memory"
status: "translated"
descriptionZh: "使用 MongoDBStore 和 MongoDB Atlas 持久化智能体的长期记忆。"
---

# 使用 MongoDB Atlas 实现长期记忆

[长期记忆](/oss/langchain/long-term-memory)让智能体能跨不同会话存储和检索信息。本指南演示如何使用 [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) 作为持久化存储后端。

MongoDB 将记忆以文档形式存入集合。配置 Atlas Vector Search 索引后，可以在同一个存储上对记忆进行语义搜索。

> [!TIP]
>
> 若要深入了解记忆类型和写入记忆的策略，请参阅[记忆概念指南](/oss/concepts/memory#long-term-memory)。


## 设置 {#setup}

### 安装 {#installation}

安装存储软件包（`langgraph-store-mongodb`）：

```bash pip
pip install -U langgraph-store-mongodb pymongo
```

```bash uv
uv add langgraph-store-mongodb pymongo
```

### 凭据 {#credentials}

设置 Atlas 连接字符串：

```python
import getpass
import os

if not os.environ.get("MONGODB_ATLAS_URI"):
    os.environ["MONGODB_ATLAS_URI"] = getpass.getpass("Enter your MongoDB Atlas URI: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/home) API 密钥：

```python
if not os.environ.get("LANGSMITH_API_KEY"):
    os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 用法 {#usage}

创建 `MongoDBStore` 并传给 `create_agent`。`from_conn_string` 上下文管理器进入时会创建所需的索引，无需单独调用 `setup()`。

```python
import os

from langchain.agents import create_agent
from langgraph.store.mongodb import MongoDBStore

MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]

with MongoDBStore.from_conn_string(MONGODB_ATLAS_URI) as store:
    agent = create_agent(
        "anthropic:claude-sonnet-4-6",
        tools=[],
        store=store,
    )
```

## 存储记忆 {#memory-storage}

LangGraph 将记忆保存为 JSON 文档，按 `namespace` 和 `key` 组织。命名空间通常包含用户或组织 ID，以限定记忆的访问范围。

以下示例配置向量索引，让 `store.search` 可以执行语义查询。调用 `create_vector_index_config`，将结果作为 `index_config` 传入：

```python
import os
from collections.abc import Sequence

from langgraph.store.mongodb import MongoDBStore, create_vector_index_config

def embed(texts: Sequence[str]) -> list[list[float]]:
    # Replace with an embeddings model or LangChain Embeddings instance
    return [[1.0, 2.0] for _ in texts]

MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]

with MongoDBStore.from_conn_string(
    MONGODB_ATLAS_URI,
    index_config=create_vector_index_config(embed=embed, dims=2),
) as store:
    user_id = "my-user"
    application_context = "chitchat"
    namespace = (user_id, application_context)
    store.put(
        namespace,
        "a-memory",
        {
            "rules": [
                "User likes short, direct language",
                "User only speaks English and Python",
            ],
            "my-key": "my-value",
        },
    )
    item = store.get(namespace, "a-memory")
    items = store.search(
        namespace, filter={"my-key": "my-value"}, query="language preferences"
    )
```

有关存储操作的更多信息，请参阅[存储](/oss/langgraph/stores)指南。

## 从工具中读取长期记忆 {#read-long-term-memory-in-tools}

工具可以通过 `runtime` 参数读取存储，LangGraph 会自动注入该参数：

```python
import os
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain.tools import ToolRuntime, tool
from langgraph.store.mongodb import MongoDBStore

@dataclass
class Context:
    user_id: str

MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]

with MongoDBStore.from_conn_string(MONGODB_ATLAS_URI) as store:
    store.put(("users",), "user_123", {"name": "John Smith", "language": "English"})

    @tool
    def get_user_info(runtime: ToolRuntime[Context]) -> str:
        """Look up user info."""
        assert runtime.store is not None
        user_info = runtime.store.get(("users",), runtime.context.user_id)
        return str(user_info.value) if user_info else "Unknown user"

    agent = create_agent(
        "anthropic:claude-sonnet-4-6",
        tools=[get_user_info],
        store=store,
        context_schema=Context,
    )

    agent.invoke(
        {"messages": [{"role": "user", "content": "look up user information"}]},
        context=Context(user_id="user_123"),
    )
```

## 从工具中写入长期记忆 {#write-long-term-memory-from-tools}

工具也可以通过 `runtime.store.put` 写入存储，将数据持久保留在不同线程之间：

```python
import os
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain.tools import ToolRuntime, tool
from langgraph.store.mongodb import MongoDBStore
from typing_extensions import TypedDict

@dataclass
class Context:
    user_id: str

class UserInfo(TypedDict):
    name: str

@tool
def save_user_info(user_info: UserInfo, runtime: ToolRuntime[Context]) -> str:
    """Save user info."""
    assert runtime.store is not None
    runtime.store.put(("users",), runtime.context.user_id, dict(user_info))
    return "Successfully saved user info."

MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]

with MongoDBStore.from_conn_string(MONGODB_ATLAS_URI) as store:
    agent = create_agent(
        "anthropic:claude-sonnet-4-6",
        tools=[save_user_info],
        store=store,
        context_schema=Context,
    )

    agent.invoke(
        {"messages": [{"role": "user", "content": "My name is John Smith"}]},
        context=Context(user_id="user_123"),
    )
```

## 另请参阅 {#see-also}

- [长期记忆](/oss/langchain/long-term-memory)
- [存储集成](/oss/integrations/long-term-memory)
- [MongoDB Atlas 短期记忆](/oss/integrations/memory/mongodb-short-term-memory)
