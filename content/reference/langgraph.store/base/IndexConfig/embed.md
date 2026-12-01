---
source: https://reference.langchain.com/python/langgraph.store/base/IndexConfig/embed
title: embed
kind: attribute
descriptionZh: 指定如何将文本转换成嵌入向量。
qualifiedName: langgraph.store.base.IndexConfig.embed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L598
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`IndexConfig`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig#member-embed-1)。

## 定义 {#signature}

```python
embed: Embeddings | EmbeddingsFunc | AEmbeddingsFunc | str
```

## 说明 {#description}

指定如何将文本转换成嵌入向量。可以使用以下四种形式：

1. LangChain 的 `Embeddings` 实例。
2. 同步嵌入函数 [`EmbeddingsFunc`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsFunc)。
3. 异步嵌入函数 [`AEmbeddingsFunc`](https://reference.langchain.com/python/langgraph.store/base/embed/AEmbeddingsFunc)。
4. 表示提供方和模型的字符串，例如 `"openai:text-embedding-3-small"`。

通过 LangChain 的初始化函数配置 `InMemoryStore`：

```python
from langchain.embeddings import init_embeddings
from langgraph.store.memory import InMemoryStore
    
store = InMemoryStore(
    index={
        "dims": 1536,
        "embed": init_embeddings("openai:text-embedding-3-small")
    }
)
```

在 `InMemoryStore` 中使用自定义同步嵌入函数：

```python
from openai import OpenAI
from langgraph.store.memory import InMemoryStore
    
client = OpenAI()
    
def embed_texts(texts: list[str]) -> list[list[float]]:
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=texts
    )
    return [e.embedding for e in response.data]
        
store = InMemoryStore(
    index={
        "dims": 1536,
        "embed": embed_texts
    }
)
```

在 `InMemoryStore` 中使用异步嵌入函数：

```python
from openai import AsyncOpenAI
from langgraph.store.memory import InMemoryStore
    
client = AsyncOpenAI()
    
async def aembed_texts(texts: list[str]) -> list[list[float]]:
    response = await client.embeddings.create(
        model="text-embedding-3-small",
        input=texts
    )
    return [e.embedding for e in response.data]
        
store = InMemoryStore(
    index={
        "dims": 1536,
        "embed": aembed_texts
    }
)
```
