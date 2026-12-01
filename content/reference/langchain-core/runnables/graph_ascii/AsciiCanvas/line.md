---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/line
title: line
kind: method
descriptionZh: 在 ASCII 画布上绘制一条线。
qualifiedName: langchain_core.runnables.graph_ascii.AsciiCanvas.line
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py#L117
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在 ASCII 画布上绘制一条线。

## 签名 {#signature}

```python
def line(self, x0: int, y0: int, x1: int, y1: int, char: str) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="x0"></span>`x0` | `int` | 是 | 绘线起点的 x 坐标。 |
| <span id="y0"></span>`y0` | `int` | 是 | 绘线起点的 y 坐标。 |
| <span id="x1"></span>`x1` | `int` | 是 | 绘线终点的 x 坐标。 |
| <span id="y1"></span>`y1` | `int` | 是 | 绘线终点的 y 坐标。 |
| <span id="char"></span>`char` | `str` | 是 | 用于绘线的字符。 |
