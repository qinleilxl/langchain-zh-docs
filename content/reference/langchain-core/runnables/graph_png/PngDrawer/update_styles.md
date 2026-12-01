---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/update_styles
title: update_styles
kind: method
descriptionZh: 更新入口节点和结束节点的样式。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer.update_styles
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L204
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

更新入口节点和结束节点的样式。

## 签名 {#signature}

```python
@staticmethod
def update_styles(viz: Any, graph: Graph) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="viz"></span>`viz` | `Any` | 是 | 用于绘图的 Graphviz 对象。 |
| <span id="graph"></span>`graph` | `Graph` | 是 | 要绘制的图。 |
