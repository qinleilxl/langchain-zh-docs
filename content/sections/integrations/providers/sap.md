---
title: "Sap integrations"
titleZh: "SAP 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/sap"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 SAP。"
---

# SAP 集成

> [SAP SE](https://www.sap.com/about/company.html) 是一家德国跨国
> 软件公司，开发用于管理业务运营及客户关系的企业软件。
> 该公司是全球领先的
> 企业资源规划（ERP）软件供应商。

## 安装与配置 {#installation-and-setup}

安装 Python 软件包 `langchain-hana`。

```bash pip
pip install langchain-hana
```

```bash uv
uv add langchain-hana
```

## 向量存储 {#vectorstore}

> [SAP HANA Cloud Vector Engine](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-vector-engine-guide/sap-hana-cloud-sap-hana-database-vector-engine-guide) 是
> 完全集成在 `SAP HANA Cloud` 数据库中的向量存储。

请参阅[使用示例](/oss/integrations/vectorstores/sap_hanavector)。

```python
from langchain_hana import HanaDB
```

## 自查询检索器 {#self-query-retriever}
> [SAP HANA Cloud Vector Engine](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-vector-engine-guide/sap-hana-cloud-sap-hana-database-vector-engine-guide) 提供
> 通过 `HanaTranslator` 类实现的自查询检索器。

请参阅[使用示例](https://pypi.org/project/langchain-hana/)。

```python
from langchain_hana import HanaTranslator
```

## 图 {#graph}
> [SAP HANA Cloud Knowledge Graph Engine](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-knowledge-graph-guide/sap-hana-cloud-sap-hana-database-knowledge-graph-engine-guide) 支持
> 通过 `HanaRdfGraph` 类使用知识图谱。

请参阅[使用示例](/oss/integrations/graphs/sap_hana_rdf_graph)。

```python
from langchain_hana import HanaRdfGraph
```

## 链 {#chains}
此外还提供 `SparqlQAChain`，可以与 `HanaRdfGraph` 搭配完成 SPARQL 问答任务。

请参阅[使用示例](/oss/integrations/chains/sap_hana_sparql_qa_chain)。

```python
from langchain_hana import HanaSparqlQAChain
```

## 智能体 {#agents}
`HanaSparqlQAAgent` 能在 `HanaRdfGraph` 上迭代生成和执行 SPARQL 查询，并支持本体检索与自我纠错。

请参阅[使用示例](/oss/integrations/agents/sap_hana_sparql_qa_agent)。

```python
from langchain_hana import HanaSparqlQAAgent
```
