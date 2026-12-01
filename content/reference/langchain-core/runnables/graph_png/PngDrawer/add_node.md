---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/add_node
title: add_node
kind: method
descriptionZh: 在图中添加一个节点。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer.add_node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L78
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在图中添加一个节点。

## 签名 {#signature}

```python
def add_node(self, viz: Any, node: str) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="viz"></span>`viz` | `Any` | 是 | 用于绘图的 Graphviz 对象。 |
| <span id="node"></span>`node` | `str` | 是 | 要添加的节点。 |
