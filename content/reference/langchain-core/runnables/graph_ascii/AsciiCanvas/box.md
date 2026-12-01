---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/box
title: box
kind: method
descriptionZh: 在 ASCII 画布上绘制一个矩形框。
qualifiedName: langchain_core.runnables.graph_ascii.AsciiCanvas.box
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py#L160
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在 ASCII 画布上绘制一个矩形框。

## 签名 {#signature}

```python
def box(self, x0: int, y0: int, width: int, height: int) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="x0"></span>`x0` | `int` | 是 | 矩形框左上角的 x 坐标。 |
| <span id="y0"></span>`y0` | `int` | 是 | 矩形框左上角的 y 坐标。 |
| <span id="width"></span>`width` | `int` | 是 | 矩形框的宽度。 |
| <span id="height"></span>`height` | `int` | 是 | 矩形框的高度。 |
