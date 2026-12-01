---
source: https://reference.langchain.com/python/langgraph.store/memory
title: memory
kind: module
descriptionZh: 基于内存字典的存储，支持可选的向量搜索。
qualifiedName: langgraph.store.memory
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/memory/__init__.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

基于内存字典的存储，支持可选的向量搜索。

数据全部在内存中，进程退出时会丢失。需要持久保存数据时，请选用 PostgreSQL 等数据库后端。

## 属性

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langgraph.store/memory/logger)：模块使用的日志记录器。

## 函数

- <span id="member-ensure_embeddings-0"></span>[`ensure_embeddings`](https://reference.langchain.com/python/langgraph.store/base/embed/ensure_embeddings)：把嵌入实现转换为 LangChain 的 `Embeddings` 接口。
- <span id="member-get_text_at_path-1"></span>[`get_text_at_path`](https://reference.langchain.com/python/langgraph.store/base/embed/get_text_at_path)：按路径表达式或已拆分的路径提取对象中的文本。
- <span id="member-tokenize_path-2"></span>[`tokenize_path`](https://reference.langchain.com/python/langgraph.store/base/embed/tokenize_path)：把路径拆分成各个组成部分。

## 类

- <span id="member-BaseStore-0"></span>[`BaseStore`](https://reference.langchain.com/python/langgraph.store/base/BaseStore)：持久化键值存储的抽象基类，可用于跨线程共享记忆。
- <span id="member-GetOp-1"></span>[`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp)：按命名空间和键读取指定条目。
- <span id="member-IndexConfig-2"></span>[`IndexConfig`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig)：配置存储条目的语义搜索索引。
- <span id="member-Item-3"></span>[`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)：包含元数据的存储条目。
- <span id="member-ListNamespacesOp-4"></span>[`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp)：列出并筛选命名空间。
- <span id="member-MatchCondition-5"></span>[`MatchCondition`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition)：按命名空间前缀或后缀匹配，可用通配符。
- <span id="member-PutOp-6"></span>[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp)：新增、更新或删除存储条目。
- <span id="member-SearchItem-7"></span>[`SearchItem`](https://reference.langchain.com/python/langgraph.store/base/SearchItem)：带附加搜索信息的存储条目。
- <span id="member-SearchOp-8"></span>[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp)：在指定命名空间前缀下筛选或搜索条目。
- <span id="member-InMemoryStore-9"></span>[`InMemoryStore`](https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore)：基于内存字典的存储，支持可选的向量搜索。

## 类型别名

- <span id="member-Op-0"></span>[`Op`](https://reference.langchain.com/python/langgraph.store/base/Op)：存储操作的联合类型。
- <span id="member-Result-1"></span>[`Result`](https://reference.langchain.com/python/langgraph.store/base/Result)：批处理操作结果的联合类型。

主要实现为 [`InMemoryStore`](https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore)。

## 示例 {#examples}

存储和读取键值对。

```python
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()
store.put(("users", "123"), "prefs", {"theme": "dark"})
item = store.get(("users", "123"), "prefs")
```

使用 LangChain 嵌入进行向量搜索。

```python
from langchain.embeddings import init_embeddings
from langgraph.store.memory import InMemoryStore

store = InMemoryStore(
    index={
        "dims": 1536,
        "embed": init_embeddings("openai:text-embedding-3-small")
    }
)

# Store documents
store.put(("docs",), "doc1", {"text": "Python tutorial"})
store.put(("docs",), "doc2", {"text": "TypeScript guide"})

# Search by similarity
results = store.search(("docs",), query="python programming")
```

通过 OpenAI SDK 直接获取嵌入并进行向量搜索。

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

# Store documents
store.put(("docs",), "doc1", {"text": "Python tutorial"})
store.put(("docs",), "doc2", {"text": "TypeScript guide"})

# Search by similarity
results = store.search(("docs",), query="python programming")
```

通过 OpenAI SDK 异步生成嵌入并进行向量搜索。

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

# Store documents
await store.aput(("docs",), "doc1", {"text": "Python tutorial"})
await store.aput(("docs",), "doc2", {"text": "TypeScript guide"})

# Search by similarity
results = await store.asearch(("docs",), query="python programming")
```

为提高向量搜索性能，可安装 NumPy。

```bash
pip install numpy
```
