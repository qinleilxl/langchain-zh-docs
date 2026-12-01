---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer
title: PngDrawer
kind: class
descriptionZh: 将状态图绘制为 PNG 文件的辅助类。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L16
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将状态图绘制为 PNG 文件的辅助类。

此类需要安装 `graphviz` 和 `pygraphviz`。

## 签名 {#signature}

```python
class PngDrawer:
    ...

def PngDrawer(self, fontname: str | None=None, labels: LabelsDict | None=None) -> None:
    ...
```

## 说明 {#description}

**示例：**

```python
drawer = PngDrawer()
drawer.draw(state_graph, "graph.png")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="fontname"></span>`fontname` | `str \| None` | 否 | 标签使用的字体，默认为 `"arial"`。 默认值：`None`。 |
| <span id="labels"></span>`labels` | `LabelsDict \| None` | 否 | 覆盖图形标签的字典。键为原来的标签，值为新的标签。字典的结构见下方示例。 默认值：`None`。 |

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, fontname: str | None=None, labels: LabelsDict | None=None) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `fontname` | `str \| None` |
| `labels` | `LabelsDict \| None` |

## 属性 {#properties}

- <span id="member-fontname-0"></span>[`fontname`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/fontname)
- <span id="member-labels-1"></span>[`labels`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/labels)

## 方法 {#methods}

- <span id="member-get_node_label-0"></span>[`get_node_label`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/get_node_label)
- <span id="member-get_edge_label-1"></span>[`get_edge_label`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/get_edge_label)
- <span id="member-add_node-2"></span>[`add_node`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_node)
- <span id="member-add_edge-3"></span>[`add_edge`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_edge)
- <span id="member-draw-4"></span>[`draw`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/draw)
- <span id="member-add_nodes-5"></span>[`add_nodes`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_nodes)
- <span id="member-add_subgraph-6"></span>[`add_subgraph`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_subgraph)
- <span id="member-add_edges-7"></span>[`add_edges`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_edges)
- <span id="member-update_styles-8"></span>[`update_styles`](https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/update_styles)

## 标签覆盖示例 {#labels-example}

```json
{
    "nodes": {
        "node1": "CustomLabel1",
        "node2": "CustomLabel2",
        "__end__": "End Node"
    },
    "edges": {
        "continue": "ContinueLabel",
        "end": "EndLabel"
    }
}
```
