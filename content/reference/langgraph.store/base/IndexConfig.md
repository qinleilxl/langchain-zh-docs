---
source: https://reference.langchain.com/python/langgraph.store/base/IndexConfig
title: IndexConfig
kind: class
descriptionZh: 为存储配置语义搜索所需的索引。
qualifiedName: langgraph.store.base.IndexConfig
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L578
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

为存储配置语义搜索所需的索引。

不提供此配置时，存储不支持向量搜索，`put()` 和 `aput()` 接收的 `index` 参数也不会生效。

## 类型定义 {#signature}

```python
class IndexConfig(TypedDict, total=False):
    dims: int
    embed: Embeddings | EmbeddingsFunc | AEmbeddingsFunc | str
    fields: list[str] | None
```

## 继承关系 {#extends}

- `TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>这是使用 `total=False` 声明的类型化字典。从类型声明上看，各键都可以省略；具体存储实现可能要求提供某些配置。

## 字段 {#properties}

### [`dims`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig/dims) {#member-dims-0}

类型：`int`。

嵌入向量的维度。以下是一些常见模型的维度：

| 模型 | 维度 |
| --- | ---: |
| `openai:text-embedding-3-large` | `3072` |
| `openai:text-embedding-3-small` | `1536` |
| `openai:text-embedding-ada-002` | `1536` |
| `cohere:embed-english-v3.0` | `1024` |
| `cohere:embed-english-light-v3.0` | `384` |
| `cohere:embed-multilingual-v3.0` | `1024` |
| `cohere:embed-multilingual-light-v3.0` | `384` |

### [`embed`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig/embed) {#member-embed-1}

类型：`Embeddings | EmbeddingsFunc | AEmbeddingsFunc | str`。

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

### [`fields`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig/fields) {#member-fields-2}

类型：`list[str] | None`。

指定从条目的哪些字段提取文本以生成嵌入向量。路径采用 JSON 路径写法：

- `["$"]`：为整个 JSON 对象生成一个嵌入向量（默认）。
- `["field1", "field2"]`：为指定的顶层字段生成嵌入向量。
- `["parent.child"]`：用点号访问嵌套字段。
- `["array[*].field"]`：分别为每个数组元素的指定字段生成嵌入向量。

调用 `put()` 或 `aput()` 存储条目时，可传入 `index` 覆盖默认配置。条目不包含的字段会跳过；数组通配符会为匹配的元素分别生成嵌入向量，也支持 `"a.b[*].c.d"` 这样的多层路径。

```python
# Embed entire document (default)
fields=["$"]
    
# Embed specific fields
fields=["text", "summary"]
    
# Embed nested fields
fields=["metadata.title", "content.body"]
    
# Embed from arrays
fields=["messages[*].content"]  # Each message content separately
fields=["context[0].text"]      # First context item's text
```

## 相关指南 {#related-docs}

- [如何使用自定义存储](https://docs.langchain.com/langsmith/custom-store)
