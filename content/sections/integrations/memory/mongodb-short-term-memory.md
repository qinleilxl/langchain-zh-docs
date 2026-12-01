---
title: "Short-term memory with MongoDB Atlas"
titleZh: "使用 MongoDB Atlas 实现短期记忆"
source: "https://docs.langchain.com/oss/python/integrations/memory/mongodb-short-term-memory"
status: "translated"
descriptionZh: "使用 MongoDBSaver 和 MongoDB Atlas 持久化智能体的短期记忆。"
---

# 使用 MongoDB Atlas 实现短期记忆

[短期记忆](/oss/langchain/short-term-memory)让智能体记住同一线程或会话中之前的交互。本指南演示如何使用 [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) 作为持久化检查点后端。

MongoDB 将会话状态以文档形式存入集合，因此线程可以在进程重启或重新部署后继续运行。

> [!TIP]
>
> 需要**跨会话**记住信息？使用 [MongoDB Atlas 长期记忆](/oss/integrations/memory/mongodb-long-term-memory)，在不同线程和会话间存储及检索数据。


## 设置 {#setup}

### 安装 {#installation}

```bash pip
pip install -U langgraph-checkpoint-mongodb pymongo
```

```bash uv
uv add langgraph-checkpoint-mongodb pymongo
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

使用 `from_conn_string` 创建 `MongoDBSaver`，然后传给 `create_agent`。上下文管理器进入时会创建所需的集合和索引。与 Postgres 检查点后端不同，不需要单独调用 `setup()`。

```python
import os

from langchain.agents import create_agent
from langgraph.checkpoint.mongodb import MongoDBSaver

def get_user_info() -> str:
    """Look up information about the current user."""
    return "No user profile on file."

MONGODB_ATLAS_URI = os.environ["MONGODB_ATLAS_URI"]

with MongoDBSaver.from_conn_string(MONGODB_ATLAS_URI) as checkpointer:
    agent = create_agent(
        "anthropic:claude-sonnet-4-6",
        tools=[get_user_info],
        checkpointer=checkpointer,
    )

    thread_config = {"configurable": {"thread_id": "1"}}
    response = agent.invoke(
        {"messages": [{"role": "user", "content": "Hi! My name is Bob."}]},
        thread_config,
    )["messages"][-1].content

    print(response)

    response = agent.invoke(
        {"messages": [{"role": "user", "content": "What's my name?"}]},
        thread_config,
    )["messages"][-1].content

    print(response)
```

`MongoDBSaver` 还提供 `aget` 和 `aput` 等异步方法，可用于异步图。没有单独的 `AsyncMongoDBSaver` 类。

## 后续操作 {#next-steps}

- 参阅[短期记忆](/oss/langchain/short-term-memory)指南，了解如何自定义智能体状态、裁剪或总结历史记录，以及在工具中访问记忆。继续将同一个 `MongoDBSaver` 作为 `checkpointer` 传入。
- 有关其他后端，请参阅[检查点集成](/oss/integrations/checkpointers)列表。
- 如需跨线程持久化，请参阅 [MongoDB Atlas 长期记忆](/oss/integrations/memory/mongodb-long-term-memory)。
