---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_edge
title: add_edge
kind: method
descriptionZh: 在图中添加一条边。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer.add_edge
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L94
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在图中添加一条边。

## 签名 {#signature}

```python
def add_edge(self, viz: Any, source: str, target: str, label: str | None=None, conditional: bool=False) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="viz"></span>`viz` | `Any` | 是 | 用于绘图的 Graphviz 对象。 |
| <span id="source"></span>`source` | `str` | 是 | 边的源节点。 |
| <span id="target"></span>`target` | `str` | 是 | 边的目标节点。 |
| <span id="label"></span>`label` | `str \| None` | 否 | 此边所用的标签。 默认值：`None`。 |
| <span id="conditional"></span>`conditional` | `bool` | 否 | 表示此边是否为条件边。 默认值：`False`。 |
