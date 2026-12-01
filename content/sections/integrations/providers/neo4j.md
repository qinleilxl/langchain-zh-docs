---
title: "Neo4j integrations"
titleZh: "Neo4j 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/neo4j"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Neo4j。"
---

# Neo4j 集成

> - Neo4j 是一个开源数据库管理系统，专注于图数据库技术。
> - Neo4j 允许用节点和边表示并存储数据，适合处理相互连接的数据及其关系。
> - Neo4j 提供 Cypher 查询语言，便于查询和操作图数据。
> - 使用 Neo4j 可以执行高性能的图遍历和查询，适用于生产级系统。

> 请访问 [Neo4j 网站](https://neo4j.com/)开始使用。

## 安装与配置 {#installation-and-setup}

- 执行 `pip install neo4j langchain-neo4j`，安装 Python SDK。


## 向量存储 {#vectorstore}

可将 Neo4j 向量索引用作向量存储，
用于语义搜索或示例选择。

```python
from langchain_neo4j import Neo4jVector
```

请参阅[使用示例](/oss/integrations/vectorstores/neo4jvector)。

## GraphCypherQAChain {#graphcypherqachain}

Neo4j 图数据库的封装可根据用户输入生成 Cypher 语句，
并通过这些语句从数据库中检索相关信息。

```python
from langchain_neo4j import GraphCypherQAChain, Neo4jGraph
```

请参阅[使用示例](/oss/integrations/graphs/neo4j_cypher)。

## 从文本构建知识图谱 {#constructing-a-knowledge-graph-from-text}

文本数据往往含有丰富的关系和信息，可用于各类数据分析、推荐引擎和知识管理应用。
Diffbot 的自然语言处理 API 能从非结构化文本中提取实体、关系和语义。
将 Diffbot 的自然语言处理 API 与 Neo4j 图数据库结合，可以根据从文本中提取的信息构建灵活的动态图结构。
这些图结构支持完整查询，也能集成到各种应用中。

> [!WARNING]
>
> `langchain-experimental` 软件包已停止维护。从 `langchain_experimental` 导入的示例可能已经过时或无法运行，请谨慎使用。

```python
from langchain_neo4j import Neo4jGraph
from langchain_experimental.graph_transformers.diffbot import DiffbotGraphTransformer
```

## 检查点保存器 {#checkpoint-saver}

这是基于 Neo4j 的 LangGraph 检查点保存器实现，可用于持久化 GitHub 智能体的记忆，支持带分支的时间回溯。检查点保存器在每个超步持久化图状态，支持会话记忆、人工介入流程、时间回溯和容错。
可用于 LangGraph 图和 LangChain 智能体：

```python
from langchain.agents import create_agent
from langchain_neo4j import Neo4jSaver

with Neo4jSaver.from_conn_string(
    uri="bolt://localhost:7687",
    user="neo4j",
    password="password"
) as checkpointer:
    checkpointer.setup()  # Create indexes (run once)
    # Create agent with checkpointer
    agent = create_agent(
        model="google_genai:gemini-4-hydrogen",
        tools=[get_weather],
        system_prompt="You are a helpful assistant",
        checkpointer=checkpointer
    )
```
