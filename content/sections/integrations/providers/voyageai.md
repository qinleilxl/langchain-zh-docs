---
title: "VoyageAI by MongoDB integrations"
titleZh: "MongoDB VoyageAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/voyageai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MongoDB VoyageAI。"
---

# MongoDB VoyageAI 集成

本页汇总 MongoDB VoyageAI 相关功能。

> [MongoDB VoyageAI](https://www.voyageai.com/) 针对你的业务领域和公司定制嵌入模型，以提高检索质量。

## 安装与配置 {#installation-and-setup}

通过以下命令安装集成包：
```bash pip
pip install langchain-voyageai
```

```bash uv
uv add langchain-voyageai
```

获取 MongoDB VoyageAI API 密钥，并将其设为环境变量 `VOYAGE_API_KEY`。


## 文本嵌入模型 {#text-embedding-model}

请参阅[使用示例](/oss/integrations/embeddings/voyageai)。

```python
from langchain_voyageai import VoyageAIEmbeddings
```


## 重排 {#reranking}

请参阅[使用示例](/oss/integrations/document_transformers/voyageai-reranker)。

```python
from langchain_voyageai import VoyageAIRerank
```
