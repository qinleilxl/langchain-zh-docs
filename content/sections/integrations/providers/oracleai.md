---
title: "OracleAI vector search integrations"
titleZh: "OracleAI 向量搜索集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/oracleai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OracleAI 向量搜索。"
---

# OracleAI 向量搜索集成

Oracle AI Database 面向 AI 工作负载，可按数据的**含义**（语义）查询，而不仅是按关键词匹配。它在同一个系统中提供**非结构化内容的语义搜索**和**业务数据的关系筛选**，让你可以构建 RAG 等 AI 检索工作流，无需额外引入向量数据库或将数据分散到多个平台。

### 优势 {#why-it-matters}

- **AI 和业务数据共用系统：** 向量与运营数据可放在一起。
- **减少数据分散：** 比单独使用向量存储涉及更少的组件。
- **数据库级保障：** 同一个 AI 工作负载可享受数据库的安全、事务、扩展和可用性保障。

## 前提条件 {#prerequisites}

安装 `langchain-oracledb`，它会自动安装依赖项 `python-oracledb` 驱动程序。

```bash pip
pip install -qU langchain-oracledb
```
```bash uv
uv add langchain-oracledb
```

## 文档加载器 {#document-loaders}

请参阅[使用示例](/oss/integrations/document_loaders/oracleai)。

```python
from langchain_oracledb.document_loaders.oracleai import OracleDocLoader
```

## 文本拆分器 {#text-splitter}

请参阅[使用示例](/oss/integrations/document_loaders/oracleai)。

```python
from langchain_oracledb.document_loaders.oracleai import OracleTextSplitter
```

## 嵌入模型 {#embeddings}

请参阅[使用示例](/oss/integrations/embeddings/oracleai)。

```python
from langchain_oracledb.embeddings.oracleai import OracleEmbeddings
```

## 摘要 {#summary}

请参阅[使用示例](/oss/integrations/tools/oracleai)。

```python
from langchain_oracledb.utilities.oracleai import OracleSummary
```

## 向量存储 {#vector-store}

请参阅[使用示例](/oss/integrations/vectorstores/oracle)。

```python
from langchain_oracledb.vectorstores.oraclevs import OracleVS
```

## 端到端演示 {#end-to-end-demo}

请参阅 [Oracle AI 向量搜索端到端演示指南](https://github.com/langchain-ai/langchain/blob/v0.3/cookbook/oracleai_demo.ipynb)。

## 其他资源 {#additional-resources}

- [GitHub 仓库](https://github.com/oracle/langchain-oracle)：官方 `oracle/langchain-oracle` 单体仓库。其中还提供 [`langgraph-oracledb`](https://github.com/oracle/langchain-oracle/tree/main/libs/langgraph-oracledb)（使用 Oracle Database 的 LangGraph 检查点保存器和存储）以及适用于 LangChain.js 的 [`@oracle/langchain-oracledb`](https://github.com/oracle/langchain-oracle/tree/main/libs/js/langchain-oracledb)。
- [示例](https://github.com/oracle/langchain-oracle/tree/main/samples)：按顺序编号的学习路径，涵盖使用 Oracle 数据存储进行对话、构建智能体、调用工具、生成结构化输出、生成嵌入和实现 RAG。
- [`langchain-oracledb` 软件包文档](https://github.com/oracle/langchain-oracle/tree/main/libs/oracledb)
