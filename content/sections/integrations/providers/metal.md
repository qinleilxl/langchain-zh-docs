---
title: "Metal integrations"
titleZh: "Metal 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/metal"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Metal。"
---

# Metal 集成

本页介绍如何在 LangChain 中使用 [Metal](https://getmetal.io)。

## 什么是 Metal？ {#what-is-metal}

Metal 是一个面向生产环境的托管检索与记忆平台。你可以轻松将数据索引到 `Metal`，然后执行语义搜索和检索。

## 快速入门 {#quick-start}

首先[创建 Metal 账号](https://app.getmetal.io/signup)。

接着，使用 `MetalRetriever` 类检索数据，用于语义搜索、构造提示中的上下文等。此类接受一个 `Metal` 实例和一个参数字典，这些参数会传给 Metal API。

```python
from langchain_classic.retrievers import MetalRetriever
from metal_sdk.metal import Metal


metal = Metal("API_KEY", "CLIENT_ID", "INDEX_ID");
retriever = MetalRetriever(metal, params={"limit": 2})

docs = retriever.invoke("search term")
```
