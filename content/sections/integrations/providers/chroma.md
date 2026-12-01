---
title: "Chroma integrations"
titleZh: "Chroma 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/chroma"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Chroma。"
---

# Chroma 集成

> [Chroma](https://docs.trychroma.com/docs/overview/getting-started) 是一个用于借助嵌入构建 AI 应用的数据库。

## 安装与配置 {#installation-and-setup}

```bash pip
pip install langchain-chroma
```

```bash uv
uv add langchain-chroma
```


## 向量存储 {#vectorstore}

LangChain 提供了 Chroma 向量数据库的封装，可以把它用作向量存储，
用于语义搜索或示例选择。

```python
from langchain_chroma import Chroma
```

有关 Chroma 封装的更详细用法，请参阅[此笔记本](/oss/integrations/vectorstores/chroma)。

## 检索器 {#retriever}

```python
from langchain_classic.retrievers import SelfQueryRetriever
```
