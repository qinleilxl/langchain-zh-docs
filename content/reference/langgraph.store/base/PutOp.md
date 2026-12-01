---
source: https://reference.langchain.com/python/langgraph.store/base/PutOp
title: PutOp
kind: class
descriptionZh: 在存储中新增、更新或删除一个条目。
qualifiedName: langgraph.store.base.PutOp
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L431
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

在存储中新增、更新或删除一个条目。

由命名空间和键确定目标条目。将 `value` 设为 `None` 表示删除该条目。

## 签名 {#signature}

```python
PutOp(
    namespace: tuple[str, ...],
    key: str,
    value: Mapping[str, Any] | None,
    index: Literal[False] | list[str] | None = None,
    ttl: float | None = None,
)
```

## 继承关系 {#extends}

- `NamedTuple`

## 字段 {#properties}

### [`namespace`](https://reference.langchain.com/python/langgraph.store/base/PutOp/namespace) {#member-namespace-0}

类型：`tuple[str, ...]`。

标明条目位置的分层路径。命名空间像文件夹一样组织条目，元组中的每个字符串表示一层。

根级的文档命名空间：

```python
("documents",)
```

为特定用户划分的文档命名空间：

```python
("documents", "user123")
```

多层缓存命名空间：

```python
("cache", "embeddings", "v1")
```

### [`key`](https://reference.langchain.com/python/langgraph.store/base/PutOp/key) {#member-key-1}

类型：`str`。

条目在所属命名空间内的唯一标识符。键和命名空间一起构成条目的完整路径。例如，命名空间是 `("documents", "user123")`、键是 `"report1"`，对应的路径可写作 `"documents/user123/report1"`。

### [`value`](https://reference.langchain.com/python/langgraph.store/base/PutOp/value) {#member-value-2}

类型：`Mapping[str, Any] | None`。

要存储的数据。键必须为字符串，值必须可以序列化为 JSON。设为 `None` 表示删除条目。

值的结构示例：

```python
{
    "field1": "string value",
    "field2": 123,
    "nested": {"can": "contain", "any": "serializable data"}
}
```

### [`index`](https://reference.langchain.com/python/langgraph.store/base/PutOp/index) {#member-index-3}

类型：`Literal[False] | list[str] | None`。

控制哪些字段建立索引，以便通过搜索找到此条目。

- `None`：使用存储的默认索引配置（如果已配置）。默认配置通常会为整个条目生成嵌入向量。
- `False`：不为此条目建立索引。
- `list[str]`：指定要建立索引的 JSON 路径。

无论是否建立索引，都能用 `get()` 直接读取此条目。如果存储实现支持向量相似度搜索，则可通过自然语言查询已索引的字段。

路径写法：

- 顶层字段：`"field"`。
- 嵌套字段：`"parent.child.grandchild"`。
- 数组中指定位置的元素：`"array[0]"`。
- 数组的最后一个元素：`"array[-1]"`。
- 数组的所有元素，逐个取值：`"array[*]"`。

```python
[
    "metadata.title",                    # Nested field access
    "context[*].content",                # Index content from all context as separate vectors
    "authors[0].name",                   # First author's name
    "revisions[-1].changes",             # Most recent revision's changes
    "sections[*].paragraphs[*].text",    # All text from all paragraphs in all sections
    "metadata.tags[*]",                  # All tags in metadata
]
```

### [`ttl`](https://reference.langchain.com/python/langgraph.store/base/PutOp/ttl) {#member-ttl-4}

类型：`float | None`。

条目的生存时间（TTL），单位为分钟。默认值为 `None`，表示不过期。

如果存储支持 TTL，条目在最后一次访问后经过指定时间便会过期。读取（`get`、`search`）和写入（新增、更新）都可刷新计时，具体读取行为取决于 TTL 刷新配置。过期后，存储会尽力安排删除，并不保证立即删除。

## 相关指南 {#related-docs}

- [Aerospike 集成](https://docs.langchain.com/oss/python/integrations/providers/aerospike)
