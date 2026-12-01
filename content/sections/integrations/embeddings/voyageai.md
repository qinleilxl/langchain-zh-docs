---
title: "VoyageAI by MongoDB integration"
titleZh: "MongoDB Voyage AI 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/voyageai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MongoDB Voyage AI 嵌入模型。"
integration:
  name: Voyage AI
  pypi: langchain-voyageai
---

# MongoDB Voyage AI 嵌入集成

> [MongoDB Voyage AI](https://www.voyageai.com/) 提供先进的嵌入模型，可将输入转为向量。

现在来加载 MongoDB Voyage AI 的嵌入类。先用 `pip install langchain-voyageai` 安装 LangChain 合作伙伴软件包。

```python
from langchain_voyageai import VoyageAIEmbeddings
```

MongoDB Voyage AI 使用 API 密钥跟踪用量和管理权限。请在 [Voyage AI 主页](https://www.voyageai.com)创建账号并获取密钥，再用密钥创建 `VoyageAIEmbeddings` 对象。支持以下模型（参见[模型文档](https://docs.voyageai.com/docs/embeddings)）：

- `voyage-4-large`
- `voyage-4`
- `voyage-4-lite`
- `voyage-code-4`
- `voyage-context-4`
- `voyage-context-3`
- `voyage-3.5`
- `voyage-3.5-lite`
- `voyage-3-large`
- `voyage-3`
- `voyage-3-lite`
- `voyage-large-2`
- `voyage-code-2`
- `voyage-2`
- `voyage-law-2`
- `voyage-large-2-instruct`
- `voyage-finance-2`
- `voyage-multilingual-2`

```python
embeddings = VoyageAIEmbeddings(
    voyage_api_key="[ Your Voyage API key ]", model="voyage-law-2"
)
```

准备好文档后，使用 `embed_documents` 获取文档嵌入。

```python
documents = [
    "Caching embeddings enables the storage or temporary caching of embeddings, eliminating the necessity to recompute them each time.",
    "An LLMChain is a chain that composes basic LLM functionality. It consists of a PromptTemplate and a language model (either an LLM or chat model). It formats the prompt template using the input key values provided (and also memory key values, if available), passes the formatted string to LLM and returns the LLM output.",
    "A Runnable represents a generic unit of work that can be invoked, batched, streamed, and/or transformed.",
]
```

```python
documents_embds = embeddings.embed_documents(documents)
```

```python
documents_embds[0][:5]
```

```text
[0.0562174916267395,
 0.018221192061901093,
 0.0025736060924828053,
 -0.009720131754875183,
 0.04108370840549469]
```

类似地，使用 `embed_query` 为查询生成嵌入。

```python
query = "What's an LLMChain?"
```

```python
query_embd = embeddings.embed_query(query)
```

```python
query_embd[:5]
```

```text
[-0.0052348352037370205,
 -0.040072452276945114,
 0.0033957737032324076,
 0.01763271726667881,
 -0.019235141575336456]
```

## 极简检索系统 {#a-minimalist-retrieval-system}

嵌入的一项主要用途是用两个嵌入向量的余弦相似度衡量对应原始段落在语义上的相关程度。因此可以利用嵌入进行语义检索。

使用 LangChain 的 `InMemoryVectorStore` 按余弦相似度查找最接近的文档嵌入，并检索出相应的文档。

```python
from langchain_core.vectorstores import InMemoryVectorStore

vectorstore = InMemoryVectorStore.from_texts(documents, embedding=embeddings)
retriever = vectorstore.as_retriever(search_kwargs={"k": 1})

# retrieve the most relevant documents
result = retriever.invoke(query)
top1_retrieved_doc = result[0].page_content  # return the top1 retrieved result

print(top1_retrieved_doc)
```

```text
An LLMChain is a chain that composes basic LLM functionality. It consists of a PromptTemplate and a language model (either an LLM or chat model). It formats the prompt template using the input key values provided (and also memory key values, if available), passes the formatted string to LLM and returns the LLM output.
```

## 结合上下文的分块嵌入 {#contextualized-chunk-embeddings}

上下文模型（`voyage-context-4` 和 `voyage-context-3`）会结合相同文档中相邻分块的上下文，为每个分块生成嵌入（参见[上下文分块嵌入文档](https://docs.voyageai.com/docs/contextualized-chunk-embeddings)）。`VoyageAIEmbeddings` 直接支持这些模型：处理文档时会以 `enable_auto_chunking=True` 调用 `contextualized_embed` 端点。因此，可以把整个文档作为普通字符串传入。

```python
embeddings = VoyageAIEmbeddings(model="voyage-context-4")

documents_embds = embeddings.embed_documents(documents)
query_embd = embeddings.embed_query(query)
```
