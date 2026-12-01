---
title: "Memgraph integrations"
titleZh: "Memgraph 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/memgraph"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Memgraph。"
---

# Memgraph 集成

> Memgraph 是一个高性能内存图数据库，针对实时查询和分析进行了优化。
> 请访问 [Memgraph 网站](https://memgraph.com/)开始使用。

## 安装与配置 {#installation-and-setup}

- 执行 `pip install langchain-memgraph` 安装 Python SDK。

## MemgraphQAChain {#memgraphqachain}

Memgraph 数据库封装可以根据用户输入生成 Cypher 语句，
并用这些语句从数据库中检索相关信息。

```python
from langchain_memgraph.chains.graph_qa import MemgraphQAChain
from langchain_memgraph.graphs.memgraph import MemgraphLangChain
```

请参阅[使用示例](/oss/integrations/graphs/memgraph)。

## 从非结构化数据构建知识图谱 {#constructing-a-knowledge-graph-from-unstructured-data}

可以使用此集成从非结构化数据构建知识图谱。

> [!WARNING]
>
> `langchain-experimental` 软件包已停止维护。从 `langchain_experimental` 导入的示例可能已经过时或无法运行，请谨慎使用。

```python
from langchain_memgraph.graphs.memgraph import MemgraphLangChain
from langchain_neo4j import LLMGraphTransformer
```

请参阅[使用示例](/oss/integrations/graphs/memgraph)。

## Memgraph 工具和工具包 {#memgraph-tools-and-toolkit}

Memgraph 还提供一个工具包，可用于操作 Memgraph 数据库。
请参阅[使用示例](https://github.com/memgraph/langchain-memgraph)。

```python
from langchain_memgraph import MemgraphToolkit
```
