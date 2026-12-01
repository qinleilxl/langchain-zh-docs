---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_png
title: draw_png
kind: method
descriptionZh: 将图绘制为 PNG 图像。
qualifiedName: langchain_core.runnables.graph.Graph.draw_png
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L546
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将图绘制为 PNG 图像。

## 签名 {#signature}

```python
@overload
def draw_png(self, output_file_path: str, fontname: str | None=None, labels: LabelsDict | None=None) -> None:
    ...

@overload
def draw_png(self, output_file_path: None, fontname: str | None=None, labels: LabelsDict | None=None) -> bytes:
    ...

def draw_png(self, output_file_path: str | None=None, fontname: str | None=None, labels: LabelsDict | None=None) -> bytes | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="output_file_path"></span>`output_file_path` | `str \| None` | 否 | 保存图像的路径。若为 `None`，则不保存图像。 默认值：`None`。 |
| <span id="fontname"></span>`fontname` | `str \| None` | 否 | 用于绘制的字体名称。 默认值：`None`。 |
| <span id="labels"></span>`labels` | `LabelsDict \| None` | 否 | 图中节点和边的可选标签，默认为 `None`。 默认值：`None`。 |

## 返回值 {#returns}

`bytes | None`

若 `output_file_path` 为 `None`，则返回 PNG 图像的字节数据；否则返回 `None`。
