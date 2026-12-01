---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_subgraph
title: add_subgraph
kind: method
descriptionZh: 向图中添加子图。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer.add_subgraph
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L166
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

向图中添加子图。

## 签名 {#signature}

```python
def add_subgraph(self, viz: Any, nodes: list[list[str]], parent_prefix: list[str] | None=None) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="viz"></span>`viz` | `Any` | 是 | 用于绘图的 Graphviz 对象。 |
| <span id="nodes"></span>`nodes` | `list[list[str]]` | 是 | 要加入的节点。 |
| <span id="parent_prefix"></span>`parent_prefix` | `list[str] \| None` | 否 | 父级子图的前缀。 默认值：`None`。 |
