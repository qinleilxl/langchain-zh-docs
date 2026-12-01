---
source: https://reference.langchain.com/python/langgraph.store/base/GetOp
title: GetOp
kind: class
descriptionZh: 按命名空间和键读取存储中的指定条目。
qualifiedName: langgraph.store.base.GetOp
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L157
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

按命名空间和键读取存储中的指定条目。

将完整的命名空间路径与条目的键组合起来，就能准确定位要读取的条目。

## 签名 {#signature}

```python
GetOp(
    namespace: tuple[str, ...],
    key: str,
    refresh_ttl: bool = True,
)
```

## 继承关系 {#extends}

- `NamedTuple`

## 示例 {#examples}

### 读取条目示例

```python
GetOp(namespace=("users", "profiles"), key="user123")
GetOp(namespace=("cache", "embeddings"), key="doc456")
```

## 字段 {#properties}

### [`namespace`](https://reference.langchain.com/python/langgraph.store/base/GetOp/namespace) {#member-namespace-0}

类型：`tuple[str, ...]`。

条目所在的分层路径。元组中的每个字符串表示一层。

```python
("users",)  # Root level users namespace
("users", "profiles")  # Profiles within users namespace
```

### [`key`](https://reference.langchain.com/python/langgraph.store/base/GetOp/key) {#member-key-1}

类型：`str`。

条目在所属命名空间内的唯一标识符。

```python
"user123"  # For a user profile
"doc456"  # For a document
```

### [`refresh_ttl`](https://reference.langchain.com/python/langgraph.store/base/GetOp/refresh_ttl) {#member-refresh_ttl-2}

类型：`bool`。

是否刷新返回条目的生存时间（TTL）。默认为 `True`。如果条目没有设置 TTL，或者所用存储适配器未启用 TTL 功能，此字段不起作用。

## 相关指南 {#related-docs}

- [Aerospike 集成](https://docs.langchain.com/oss/python/integrations/providers/aerospike)
