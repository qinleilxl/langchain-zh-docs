---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/add_edge
title: add_edge
kind: method
descriptionZh: 在图中添加一条边，并返回该边。
qualifiedName: langchain_core.runnables.graph.Graph.add_edge
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L356
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在图中添加一条边，并返回该边。

## 签名 {#signature}

```python
def add_edge(self, source: Node, target: Node, data: Stringifiable | None=None, conditional: bool=False) -> Edge:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="source"></span>`source` | `Node` | 是 | 边的源节点。 |
| <span id="target"></span>`target` | `Node` | 是 | 边的目标节点。 |
| <span id="data"></span>`data` | `Stringifiable \| None` | 否 | 与此边关联的可选数据。 默认值：`None`。 |
| <span id="conditional"></span>`conditional` | `bool` | 否 | 表示此边是否为条件边。 默认值：`False`。 |

## 返回值 {#returns}

`Edge`

刚添加到图中的边。
