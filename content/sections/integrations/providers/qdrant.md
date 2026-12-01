---
title: "Qdrant integrations"
titleZh: "Qdrant 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/qdrant"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Qdrant。"
---

# Qdrant 集成

> [Qdrant](https://qdrant.tech/documentation/)（读音同 quadrant）是一个向量相似度搜索引擎。
> 它提供适用于生产环境的服务和易用的 API，可存储、搜索和管理数据点，
> 也就是带附加负载（payload）的向量。`Qdrant` 提供了丰富的筛选功能。


## 安装与配置 {#installation-and-setup}

安装 Python 合作伙伴集成包：

```bash pip
pip install langchain-qdrant
```

```bash uv
uv add langchain-qdrant
```

## 嵌入模型 {#embedding-models}

### FastEmbedSparse {#fastembedsparse}

```python
from langchain_qdrant import FastEmbedSparse
```

### SparseEmbeddings {#sparseembeddings}

```python
from langchain_qdrant import SparseEmbeddings
```

## 向量存储 {#vector-store}

`Qdrant` 索引的封装可以将索引用作向量存储，
用于语义搜索或示例选择。

按以下方式导入此向量存储：
```python
from langchain_qdrant import QdrantVectorStore
```

有关 Qdrant 封装的详细用法，请参阅[此笔记本](/oss/integrations/vectorstores/qdrant)。
