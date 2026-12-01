---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/draw
title: draw
kind: method
descriptionZh: 将指定的状态图绘制为 PNG 文件。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer.draw
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L120
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将指定的状态图绘制为 PNG 文件。

需要安装 `graphviz` 和 `pygraphviz`。

## 签名 {#signature}

```python
def draw(self, graph: Graph, output_path: str | None=None) -> bytes | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="graph"></span>`graph` | `Graph` | 是 | 要绘制的状态图。 |
| <span id="output_path"></span>`output_path` | `str \| None` | 否 | 保存 PNG 的路径。若为 `None`，则返回 PNG 字节数据。 默认值：`None`。 |

## 返回值 {#returns}

`bytes | None`

若 `output_path` 为 `None`，则返回 PNG 字节数据；否则返回 `None`。
