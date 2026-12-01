---
title: "UpstageEmbeddings integration"
titleZh: "UpstageEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/upstage"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 UpstageEmbeddings 嵌入模型。"
integration:
  name: UpstageEmbeddings
  pypi: langchain-upstage
---

# UpstageEmbeddings 集成

本 Notebook 介绍如何开始使用 Upstage 嵌入模型。

## 安装 {#installation}

安装 `langchain-upstage` 包。

```bash
pip install -U langchain-upstage
```

## 配置环境 {#environment-setup}

请确保设置以下环境变量：

- `UPSTAGE_API_KEY`：从 [Upstage 控制台](https://console.upstage.ai/)获取的 API 密钥。

```python
import os

os.environ["UPSTAGE_API_KEY"] = "YOUR_API_KEY"
```

## 用法 {#usage}

初始化 `UpstageEmbeddings` 类。

```python
from langchain_upstage import UpstageEmbeddings

embeddings = UpstageEmbeddings(model="solar-embedding-1-large")
```

使用 `embed_documents` 为一组文本或文档生成嵌入。

```python
doc_result = embeddings.embed_documents(
    ["Sung is a professor.", "This is another document"]
)
print(doc_result)
```

使用 `embed_query` 为查询字符串生成嵌入。

```python
query_result = embeddings.embed_query("What does Sung do?")
print(query_result)
```

使用 `aembed_documents` 和 `aembed_query` 异步生成嵌入。

```python
# async embed query
await embeddings.aembed_query("My query to look up")
```

```python
# async embed documents
await embeddings.aembed_documents(
    ["This is a content of the document", "This is another document"]
)
```

## 搭配向量存储使用 {#using-with-vector-store}

`UpstageEmbeddings` 可以与向量存储组件搭配使用。下面是一个简单示例。

> [!WARNING]
> `langchain-community` 包已不再维护。从 `langchain_community` 导入模块的示例可能已过时或无法运行，请谨慎使用。

```python
from langchain_community.vectorstores import DocArrayInMemorySearch

vectorstore = DocArrayInMemorySearch.from_texts(
    ["harrison worked at kensho", "bears like to eat honey"],
    embedding=UpstageEmbeddings(model="solar-embedding-1-large"),
)
retriever = vectorstore.as_retriever()
docs = retriever.invoke("Where did Harrison work?")
print(docs)
```
