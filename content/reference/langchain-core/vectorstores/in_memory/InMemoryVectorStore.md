---
source: https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore
title: InMemoryVectorStore
kind: class
descriptionZh: 通过字典和余弦相似度实现的内存向量存储。
qualifiedName: langchain_core.vectorstores.in_memory.InMemoryVectorStore
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L34
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在内存字典中保存数据，并使用 NumPy 计算余弦相似度以执行搜索。

## 签名 {#signature}

```python
InMemoryVectorStore(
    self,
    embedding: Embeddings,
)
```

## 说明 {#description}

### 安装 {#setup}

安装 `langchain-core`。构造时需传入一个 `Embeddings` 实现。

```bash
pip install -U langchain-core
```

### 实例化 {#instantiate}

```python
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_openai import OpenAIEmbeddings

vector_store = InMemoryVectorStore(OpenAIEmbeddings())
```

### 管理文档 {#manage-documents}

添加文档：

```python
from langchain_core.documents import Document

document_1 = Document(id="1", page_content="foo", metadata={"baz": "bar"})
document_2 = Document(id="2", page_content="thud", metadata={"bar": "baz"})
document_3 = Document(id="3", page_content="i will be deleted :(")

documents = [document_1, document_2, document_3]
vector_store.add_documents(documents=documents)
```

查看文档：

```python
top_n = 10
for index, (id, doc) in enumerate(vector_store.store.items()):
    if index < top_n:
        # docs have keys 'id', 'vector', 'text', 'metadata'
        print(f"{id}: {doc['text']}")
    else:
        break
```

删除文档：

```python
vector_store.delete(ids=["3"])
```

### 搜索 {#search}

```python
results = vector_store.similarity_search(query="thud", k=1)
for doc in results:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

```txt
* thud [{'bar': 'baz'}]
```

**按条件过滤**

```python
def _filter_function(doc: Document) -> bool:
    return doc.metadata.get("bar") == "baz"

results = vector_store.similarity_search(
    query="thud", k=1, filter=_filter_function
)
for doc in results:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

```txt
* thud [{'bar': 'baz'}]
```

**返回相似度分数**

```python
results = vector_store.similarity_search_with_score(query="qux", k=1)
for doc, score in results:
    print(f"* [SIM={score:3f}] {doc.page_content} [{doc.metadata}]")
```

```txt
* [SIM=0.832268] foo [{'baz': 'bar'}]
```

### 异步调用 {#async}

```python
# add documents
# await vector_store.aadd_documents(documents=documents)

# delete documents
# await vector_store.adelete(ids=["3"])

# search
# results = vector_store.asimilarity_search(query="thud", k=1)

# search with score
results = await vector_store.asimilarity_search_with_score(query="qux", k=1)
for doc, score in results:
    print(f"* [SIM={score:3f}] {doc.page_content} [{doc.metadata}]")
```

```txt
* [SIM=0.832268] foo [{'baz': 'bar'}]
```

### 转换为检索器 {#use-as-retriever}

```python
retriever = vector_store.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 1, "fetch_k": 2, "lambda_mult": 0.5},
)
retriever.invoke("thud")
```

```txt
[Document(id='2', metadata={'bar': 'baz'}, page_content='thud')]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `embedding` | `Embeddings` | 是 | 执行嵌入的 `Embeddings` 实现。 |

## 继承关系 {#extends}

- `VectorStore`

## 构造器 {#constructors}

```python
__init__(
    self,
    embedding: Embeddings,
) -> None
```

| 名称 | 类型 |
| --- | --- |
| `embedding` | `Embeddings` |

## 属性 {#properties}

- `store`
- `embedding`
- `embeddings`

## 方法 {#methods}

- [`delete()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/delete)
- [`adelete()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/adelete)
- [`add_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/add_documents)
- [`aadd_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/aadd_documents)
- [`get_by_ids()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/get_by_ids)
- [`aget_by_ids()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/aget_by_ids)
- [`similarity_search_with_score_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/similarity_search_with_score_by_vector)
- [`similarity_search_with_score()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/similarity_search_with_score)
- [`asimilarity_search_with_score()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/asimilarity_search_with_score)
- [`similarity_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/similarity_search_by_vector)
- [`asimilarity_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/asimilarity_search_by_vector)
- [`similarity_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/similarity_search)
- [`asimilarity_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/asimilarity_search)
- [`max_marginal_relevance_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/max_marginal_relevance_search_by_vector)
- [`max_marginal_relevance_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/max_marginal_relevance_search)
- [`amax_marginal_relevance_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/amax_marginal_relevance_search)
- [`from_texts()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/from_texts)
- [`afrom_texts()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/afrom_texts)
- [`load()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/load)
- [`dump()`](https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/dump)
