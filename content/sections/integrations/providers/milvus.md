---
title: "Milvus integrations"
titleZh: "Milvus 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/milvus"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Milvus。"
---

# Milvus 集成

> [Milvus](https://milvus.io/docs/overview.md) 是一个数据库，用于存储、索引和管理
> 深度神经网络及其他机器学习（ML）模型生成的大量嵌入向量。


## 安装与配置 {#installation-and-setup}

安装 Python SDK：

```bash pip
pip install langchain-milvus
```

```bash uv
uv add langchain-milvus
```

## 向量存储 {#vector-store}

请参阅[使用示例](/oss/integrations/vectorstores/milvus)。

按以下方式导入此向量存储：
```python
from langchain_milvus import Milvus
```
