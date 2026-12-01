---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Edge
title: Edge
kind: class
descriptionZh: 图中连接两个节点的边。
qualifiedName: langchain_core.runnables.graph.Edge
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L68
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

图中连接两个节点的边。

## 签名 {#signature}

```python
class Edge(NamedTuple):
    source: str
    target: str
    data: Stringifiable | None = None
    conditional: bool = False
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-source-0"></span>[`source`](https://reference.langchain.com/python/langchain-core/runnables/graph/Edge/source)：此边的源节点标识符。
- <span id="member-target-1"></span>[`target`](https://reference.langchain.com/python/langchain-core/runnables/graph/Edge/target)：目标节点的标识符。
- <span id="member-data-2"></span>[`data`](https://reference.langchain.com/python/langchain-core/runnables/graph/Edge/data)：与此边关联的可选数据。
- <span id="member-conditional-3"></span>[`conditional`](https://reference.langchain.com/python/langchain-core/runnables/graph/Edge/conditional)：表示此边是否为条件边。

## 方法 {#methods}

- <span id="member-copy-0"></span>[`copy`](https://reference.langchain.com/python/langchain-core/runnables/graph/Edge/copy)：返回该边的副本，可指定新的源节点或目标节点。
