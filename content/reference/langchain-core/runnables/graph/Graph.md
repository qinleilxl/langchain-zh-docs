---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph
title: Graph
kind: class
descriptionZh: 由节点和边组成的图结构。
qualifiedName: langchain_core.runnables.graph.Graph
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L257
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

由节点和边组成的图结构。

## 签名 {#signature}

```python
@dataclass
class Graph:
    nodes: dict[str, Node] = field(default_factory=dict)
    edges: list[Edge] = field(default_factory=list)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="nodes"></span>`nodes` | `dict[str, Node]` | 否 | 图中节点的字典，默认为空字典。 默认值：`dict()`。 |
| <span id="edges"></span>`edges` | `list[Edge]` | 否 | 图中边的列表，默认为空列表。 默认值：`list()`。 |

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    nodes: dict[str, Node] = dict(),
    edges: list[Edge] = list(),
) -> None
```

| 名称 | 类型 |
| ------ | ------ |
| `nodes` | `dict[str, Node]` |
| `edges` | `list[Edge]` |

## 属性 {#properties}

- <span id="member-nodes-0"></span>[`nodes`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/nodes)
- <span id="member-edges-1"></span>[`edges`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/edges)

## 方法 {#methods}

- <span id="member-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/to_json)
- <span id="member-next_id-1"></span>[`next_id`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/next_id)
- <span id="member-add_node-2"></span>[`add_node`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/add_node)
- <span id="member-remove_node-3"></span>[`remove_node`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/remove_node)
- <span id="member-add_edge-4"></span>[`add_edge`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/add_edge)
- <span id="member-extend-5"></span>[`extend`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/extend)
- <span id="member-reid-6"></span>[`reid`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/reid)
- <span id="member-first_node-7"></span>[`first_node`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/first_node)
- <span id="member-last_node-8"></span>[`last_node`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/last_node)
- <span id="member-trim_first_node-9"></span>[`trim_first_node`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/trim_first_node)
- <span id="member-trim_last_node-10"></span>[`trim_last_node`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/trim_last_node)
- <span id="member-draw_ascii-11"></span>[`draw_ascii`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_ascii)
- <span id="member-print_ascii-12"></span>[`print_ascii`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/print_ascii)
- <span id="member-draw_png-13"></span>[`draw_png`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_png)
- <span id="member-draw_mermaid-14"></span>[`draw_mermaid`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_mermaid)
- <span id="member-draw_mermaid_png-15"></span>[`draw_mermaid_png`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_mermaid_png)
