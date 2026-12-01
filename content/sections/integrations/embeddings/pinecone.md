---
title: "Pinecone integration"
titleZh: "Pinecone 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/pinecone"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Pinecone 的嵌入模型。"
integration:
  name: Pinecone
  pypi: langchain-pinecone
---

# Pinecone 嵌入集成

`PineconeEmbeddings` 通过 Pinecone 的推理 API 生成文本嵌入。先安装所需的软件包：

```python
!pip install -qU "langchain-pinecone>=0.2.0"
```

接着[注册或登录 Pinecone](https://app.pinecone.io) 获取 API 密钥：

```python
import os
from getpass import getpass

os.environ["PINECONE_API_KEY"] = os.getenv("PINECONE_API_KEY") or getpass(
    "Enter your Pinecone API key: "
)
```

查看文档了解[可用模型](https://docs.pinecone.io/models/overview)，然后按以下方式初始化嵌入模型：

```python
from langchain_pinecone import PineconeEmbeddings

embeddings = PineconeEmbeddings(model="multilingual-e5-large")
```

初始化后，可以同步或异步生成嵌入。先看同步方式：使用 `embed_query` 将单条文本转为查询嵌入，也就是 RAG 检索时使用的向量：

```python
docs = [
    "Apple is a popular fruit known for its sweetness and crisp texture.",
    "The tech company Apple is known for its innovative products like the iPhone.",
    "Many people enjoy eating apples as a healthy snack.",
    "Apple Inc. has revolutionized the tech industry with its sleek designs and user-friendly interfaces.",
    "An apple a day keeps the doctor away, as the saying goes.",
]
```

```python
doc_embeds = embeddings.embed_documents(docs)
doc_embeds
```

```python
query = "Tell me about the tech company known as Apple"
query_embed = embeddings.embed_query(query)
query_embed
```
