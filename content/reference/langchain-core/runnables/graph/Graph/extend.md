---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/extend
title: extend
kind: method
descriptionZh: 添加另一张图中的所有节点和边。
qualifiedName: langchain_core.runnables.graph.Graph.extend
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L389
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

添加另一张图中的所有节点和边。

此方法不检查重复项，也不会在两张图之间添加连接。

## 签名 {#signature}

```python
def extend(self, graph: Graph, *, prefix: str='') -> tuple[Node | None, Node | None]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="graph"></span>`graph` | `Graph` | 是 | 要添加的图。 |
| <span id="prefix"></span>`prefix` | `str` | 否 | 要添加到节点标识符前的前缀。 默认值：`''`。 |

## 返回值 {#returns}

`tuple[Node | None, Node | None]`

子图的首节点和末节点组成的二元组。
