---
source: https://reference.langchain.com/python/langgraph.store/base/BaseStore/asearch
title: asearch
kind: method
descriptionZh: 按命名空间前缀异步搜索存储条目。
qualifiedName: langgraph.store.base.BaseStore.asearch
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L1060
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

按命名空间前缀异步搜索存储条目。

## 签名 {#signature}

```python
async asearch(
    self,
    namespace_prefix: tuple[str, ...],
    /,
    *,
    query: str | None = None,
    filter: dict[str, Any] | None = None,
    limit: int = 10,
    offset: int = 0,
    refresh_ttl: bool | None = None,
) -> list[SearchItem]
```

自然语言搜索要求后端支持向量搜索，并使用可用的嵌入配置。

## 参数 {#parameters}

- <span id="namespace_prefix"></span>`namespace_prefix`（`tuple[str, ...]`）：要搜索的分层命名空间的前缀。
- <span id="query"></span>`query`（`str | None`）：可选的自然语言查询。
- <span id="filter"></span>`filter`（`dict[str, Any] | None`）：用于筛选结果的键值条件。
- <span id="limit"></span>`limit`（`int`）：最多返回的结果数。
- <span id="offset"></span>`offset`（`int`）：返回结果前跳过的数量，用于分页。
- <span id="refresh_ttl"></span>`refresh_ttl`（`bool | None`）：是否刷新返回条目的生存时间。条目未设置 TTL 时忽略；使用 `None` 时沿用存储的配置。

## 示例 {#examples}

通过元数据字段筛选。

```python
# Search for documents with specific metadata
results = await store.asearch(
    ("docs",),
    filter={"type": "article", "status": "published"}
)
```

通过自然语言查询相似条目（需要支持向量搜索的后端）。

```python
# Initialize store with embedding configuration
store = YourStore( # e.g., InMemoryStore, AsyncPostgresStore
    index={
        "dims": 1536,  # embedding dimensions
        "embed": your_embedding_function,  # function to create embeddings
        "fields": ["text"]  # fields to embed
    }
)

# Search for semantically similar documents

results = await store.asearch(
    ("docs",),
    query="machine learning applications in healthcare",
    filter={"type": "research_paper"},
    limit=5
)
```

## 返回值 {#returns}

`list[SearchItem]`：返回符合搜索条件的条目列表。
