---
source: https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore
title: InMemoryStore
kind: class
descriptionZh: 使用内存字典实现的键值存储，可选向量搜索。
qualifiedName: langgraph.store.memory.InMemoryStore
version: 4.3.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/memory/__init__.py#L136
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
---

以字典作为后端的内存存储，可选择启用向量搜索。

**示例**
基本键值存储：
```python
store = InMemoryStore()
store.put(("users", "123"), "prefs", {"theme": "dark"})
item = store.get(("users", "123"), "prefs")
```

使用嵌入向量进行搜索：
```python
from langchain.embeddings import init_embeddings
store = InMemoryStore(index={
    "dims": 1536,
    "embed": init_embeddings("openai:text-embedding-3-small"),
    "fields": ["text"],
})

# Store documents
store.put(("docs",), "doc1", {"text": "Python tutorial"})
store.put(("docs",), "doc2", {"text": "TypeScript guide"})

# Search by similarity
results = store.search(("docs",), query="python programming")
```

## 签名 {#signature}

```python
InMemoryStore(
    self,
    *,
    index: IndexConfig | None = None,
)
```

## 说明 {#description}

**注意：**

语义搜索默认关闭。创建存储时可以传入 `index` 配置来启用。未配置时，传给 `put` 或 `aput` 的 `index` 参数不会生效。

**警告：**

此存储把所有数据都留在内存中，进程退出后数据会丢失。需要持久化时，请使用以数据库为后端的存储，例如 `PostgresStore`。

**提示：**

安装 NumPy 可以提高向量搜索的性能：
```bash
pip install numpy
```

## 继承 {#extends}

- `BaseStore`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    index: IndexConfig | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `index` | `IndexConfig \| None` |


## 属性 {#properties}

- `index_config`
- `embeddings`

## 方法 {#methods}

- [`batch()`](https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore/batch)
- [`abatch()`](https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore/abatch)
