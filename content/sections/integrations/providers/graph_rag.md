---
title: "Graph RAG integrations"
titleZh: "Graph RAG 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/graph_rag"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Graph RAG。"
---

# Graph RAG 集成

## 概述 {#overview}

[Graph RAG](https://datastax.github.io/graph-rag/) 提供检索器接口，
将向量的**非结构化**相似度搜索与元数据属性的
**结构化**遍历相结合，从而在**现有的**
向量存储上进行基于图的检索。

## 安装与配置 {#installation-and-setup}

```bash pip
pip install langchain-graph-retriever
```

```bash uv
uv add langchain-graph-retriever
```

## 检索器 {#retrievers}

```python
from langchain_graph_retriever import GraphRetriever
```

有关详情，请参阅 [Graph RAG 集成指南](/oss/integrations/retrievers/graph_rag)。
