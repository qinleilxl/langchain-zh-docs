---
title: "Kùzu integrations"
titleZh: "Kùzu 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/kuzu"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Kùzu。"
---

# Kùzu 集成

> [Kùzu](https://kuzudb.com/) 是一个可嵌入、可扩展的高速图数据库。
> 它采用宽松的 MIT 许可证，源代码可在 [GitHub](https://github.com/kuzudb/kuzu) 查看。

> Kùzu 的主要特点：
> - 性能和可扩展性：实现了先进的图连接算法。
> - 易用性：采用嵌入式架构，不需要服务器，易于配置和上手。
> - 互操作性：可以方便地扫描并复制外部列式格式、CSV、JSON 和关系数据库中的数据。
> - 结构化属性图模型：在属性图模型的基础上加入额外的结构。
> - 支持 Cypher：可以用声明式查询语言 Cypher 方便地查询图。

> 阅读 Kùzu 的[文档](https://docs.kuzudb.com/)开始使用。


## 安装与配置 {#installation-and-setup}

按以下方式安装 Python SDK：

```bash pip
pip install -U langchain-kuzu
```

```bash uv
uv add langchain-kuzu
```

## 用法 {#usage}

## 图 {#graphs}

请参阅[使用示例](/oss/integrations/graphs/kuzu_db)。

```python
from langchain_kuzu.graphs.kuzu_graph import KuzuGraph
```

## 链 {#chains}

请参阅[使用示例](/oss/integrations/graphs/kuzu_db/#creating-kuzuqachain)。

```python
from langchain_kuzu.chains.graph_qa.kuzu import KuzuQAChain
```
