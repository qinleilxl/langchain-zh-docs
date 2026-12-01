---
title: "Aerospike integrations"
titleZh: "Aerospike 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/aerospike"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Aerospike，为 LangGraph 保存检查点并持久化存储数据。"
---

# Aerospike 集成

> [Aerospike](https://aerospike.com/) 是面向大规模实时应用的高性能分布式 NoSQL 数据库。它具备亚毫秒级延迟、强一致性和跨集群自动分布数据的能力，适合需要快速可靠地持久化状态的 AI 工作负载。

Aerospike 采用无共享架构，可以线性横向扩展。其混合内存架构使用 DRAM 索引与 SSD/NVMe 数据存储。它支持按命名空间选择强一致性或宽松一致性，提供用于让记录自动过期的内置 TTL、跨数据中心双活复制，以及对键值、文档、图和向量数据的多模型支持。

Aerospike 的 LangGraph 集成提供检查点保存器，用于持久化图执行状态；还提供存储组件，用于保存用户档案、抽取的实体和缓存的工具输出等长期智能体数据。

## 开始使用 {#get-started}

实现位于 [aerospike-community/aerospike-langgraph](https://github.com/aerospike-community/aerospike-langgraph) 仓库。其中包括基于 Docker 配置 Aerospike 的说明、`AerospikeSaver` 和 `AerospikeStore` 的参考实现，以及用于测试从检查点恢复、TTL 行为和按命名空间访问存储的基础测试。

可以启动 Aerospike 容器，在 LangGraph 应用中配置保存器和存储，然后运行附带的示例，观察如何恢复执行和持久化智能体状态。

## 安装 {#installation}

安装两个软件包：

```bash
pip install -U langgraph-store-aerospike langgraph-checkpoint-aerospike
```

## 本地运行 Aerospike {#run-aerospike-locally}

使用 Aerospike Docker 镜像启动 Aerospike：

```bash
docker run -d --name aerospike \
  -p 3000-3002:3000-3002 \
  container.aerospike.com/aerospike/aerospike-server
```

## 配置 {#configuration}

存储组件和检查点保存器使用相同的 Aerospike 连接设置：

```bash
export AEROSPIKE_HOST=127.0.0.1
export AEROSPIKE_PORT=3000
```

## LangGraph 检查点保存器 {#langgraph-checkpointer}

Aerospike 检查点保存器持久化 LangGraph 执行状态，并支持从任意检查点恢复。

```python
import aerospike
from langgraph.checkpoint.aerospike import AerospikeSaver

client = aerospike.client(
    {"hosts": [("127.0.0.1", 3000)]}
).connect()

saver = AerospikeSaver(
    client=client,
    namespace="langgraph",
)

compiled = graph.compile(checkpointer=saver)

compiled.invoke(
    {"input": "hello"},
    config={
        "configurable": {
            "thread_id": "demo-thread"
        }
    }
)
```

## LangGraph 存储 {#langgraph-store}

Aerospike 存储用于保存用户档案、抽取的实体和缓存的工具输出等长期智能体数据。

```python
import aerospike
from langgraph.store.aerospike import AerospikeStore
from langgraph.store.base import PutOp, GetOp, SearchOp

client = aerospike.client(
    {"hosts": [("127.0.0.1", 3000)]}
).connect()

store = AerospikeStore(
    client=client,
    namespace="langgraph",
    set="store",
)

# Write data
store.put(
    namespace=("users", "profiles"),
    key="user_123",
    value={"name": "Alice", "age": 30},
)

# Read data
item = store.get(
    namespace=("users", "profiles"),
    key="user_123",
)
print(item.value)

# Batch operations
results = store.batch([
    PutOp(namespace=("documents",), key="doc1", value={"status": "draft"}),
    GetOp(namespace=("documents",), key="doc1"),
])

# Search within a namespace
search_results = store.search(
    namespace_prefix=("documents",),
    filter={"status": {"$eq": "draft"}},
    limit=10,
)

# Delete data
store.delete(namespace=("users", "profiles"), key="user_123")
```

## 资源 {#resources}

- [PyPI 上的 langgraph-checkpoint-aerospike](https://pypi.org/project/langgraph-checkpoint-aerospike/)
- [PyPI 上的 langgraph-store-aerospike](https://pypi.org/project/langgraph-store-aerospike/)
- [GitHub 上的 aerospike-community/aerospike-langgraph](https://github.com/aerospike-community/aerospike-langgraph)
- [Aerospike 文档](https://aerospike.com/docs/)
