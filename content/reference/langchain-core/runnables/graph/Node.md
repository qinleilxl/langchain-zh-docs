---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Node
title: Node
kind: class
descriptionZh: 表示图中的一个节点。
qualifiedName: langchain_core.runnables.graph.Node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L98
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

表示图中的一个节点。

## 签名 {#signature}

```python
class Node(NamedTuple):
    id: str
    name: str
    data: TypeBaseModel | RunnableType[Any, Any] | None
    metadata: dict[str, Any] | None
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/runnables/graph/Node/id)：节点的唯一标识符。
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/graph/Node/name)：此节点使用的名称。
- <span id="member-data-2"></span>[`data`](https://reference.langchain.com/python/langchain-core/runnables/graph/Node/data)：节点所包含的数据。
- <span id="member-metadata-3"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/runnables/graph/Node/metadata)：节点的可选元数据。

## 方法 {#methods}

- <span id="member-copy-0"></span>[`copy`](https://reference.langchain.com/python/langchain-core/runnables/graph/Node/copy)：返回节点副本，可指定新的标识符和名称。
