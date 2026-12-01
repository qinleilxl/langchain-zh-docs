---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/first_node
title: first_node
kind: method
descriptionZh: 找到唯一一个不是任何边的目标的节点。
qualifiedName: langchain_core.runnables.graph.Graph.first_node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L462
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

找到唯一一个不是任何边的目标的节点。

如果不存在这样的节点，或存在多个，则返回 `None`。绘图时，该节点会作为起点。

## 签名 {#signature}

```python
def first_node(self) -> Node | None:
    ...
```

## 返回值 {#returns}

`Node | None`

返回首节点。如果这样的节点不存在或不唯一，则返回 `None`。
