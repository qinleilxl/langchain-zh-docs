---
title: "NVIDIARAGRetriever integration"
titleZh: "NVIDIA RAG 检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/nvidia"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 NVIDIARAGRetriever。"
integration:
  name: NVIDIARAGRetriever
  pypi: langchain-nvidia-ai-endpoints
  self_host: true
  cloud_offering: false
  package_md: '[`langchain-nvidia-ai-endpoints`](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/retrievers/NVIDIARAGRetriever)'
---

# NVIDIA RAG 检索器集成

`NVIDIARAGRetriever` 将 LangChain 连接到正在运行的 [NVIDIA RAG Blueprint](https://docs.nvidia.com/rag/latest/index.html) 服务器，通过 `/v1/search` 端点检索相关文档。它支持同步和异步检索、重排序、查询改写和元数据筛选。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可在本地运行 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| [`NVIDIARAGRetriever`](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/retrievers/NVIDIARAGRetriever) | [`langchain-nvidia-ai-endpoints`](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints) | ✅ | 测试版 | ❌ | ![PyPI 下载量](https://img.shields.io/pypi/dm/langchain_nvidia_ai_endpoints?style=flat-square&label=%20) | ![PyPI 版本](https://img.shields.io/pypi/v/langchain_nvidia_ai_endpoints?style=flat-square&label=%20) |

## 准备工作 {#setup}

`NVIDIARAGRetriever` 需要有一台正在运行的 NVIDIA RAG Blueprint 服务器。部署说明见 [NVIDIA RAG Blueprint 文档](https://docs.nvidia.com/rag/latest/index.html)。服务器默认监听 `http://localhost:8081`，要求向量数据库至少有一个已导入数据的集合。

检索器不需要 API 密钥，由 RAG 服务器处理认证。

### 安装 {#installation}

```bash
pip install -qU langchain-nvidia-ai-endpoints
```

## 实例化 {#instantiation}

```python
from langchain_nvidia_ai_endpoints import NVIDIARAGRetriever

retriever = NVIDIARAGRetriever(
    base_url="http://localhost:8081",
    k=4,
    collection_names=["my_collection"],
)
```

主要参数：

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `base_url` | `str` | — | RAG Blueprint 服务器的基础 URL |
| `k` | `int` | `10` | 返回的文档数量（0 至 25） |
| `collection_names` | `list[str]` | `["multimodal_data"]` | 要搜索的向量数据库集合 |
| `vdb_top_k` | `int` | `100` | 重排序前检索的结果数量（0 至 400） |
| `enable_reranker` | `bool` | `True` | 启用对检索结果的重排序 |
| `enable_query_rewriting` | `bool` | `False` | 在搜索前启用查询改写 |
| `confidence_threshold` | `float` | `0.0` | 纳入文档所需的最低相关性得分（0.0 至 1.0） |
| `timeout` | `float` | `60` | HTTP 请求超时，单位为秒 |

## 使用方法 {#usage}

```python
docs = retriever.invoke("What is NVIDIA NIM?")
for doc in docs:
    print(doc.page_content)
```

检索器也支持异步检索：

```python
docs = await retriever.ainvoke("What is NVIDIA NIM?")
```

## 在链中使用 {#use-within-a-chain}

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_nvidia_ai_endpoints import ChatNVIDIA, NVIDIARAGRetriever

retriever = NVIDIARAGRetriever(base_url="http://localhost:8081", k=4)
llm = ChatNVIDIA(model="meta/llama3-8b-instruct")

prompt = ChatPromptTemplate.from_template(
    "Answer the question based only on the following context:\n{context}\n\nQuestion: {question}"
)


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

chain.invoke("What is NVIDIA NIM?")
```


## API 参考 {#api-reference}

有关 `NVIDIARAGRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-nvidia-ai-endpoints/retrievers/NVIDIARAGRetriever)。

## 相关主题 {#related-topics}

- [NVIDIA 提供商页面](/oss/integrations/providers/nvidia)
- [`ChatNVIDIA` 集成](/oss/integrations/chat/nvidia_ai_endpoints)
- [`NVIDIAEmbeddings` 集成](/oss/integrations/embeddings/nvidia_ai_endpoints)
- [NVIDIA RAG Blueprint 文档](https://docs.nvidia.com/rag/latest/index.html)
