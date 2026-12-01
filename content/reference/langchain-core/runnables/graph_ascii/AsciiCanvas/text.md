---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/text
title: text
kind: method
descriptionZh: 在 ASCII 画布上绘制一段文本。
qualifiedName: langchain_core.runnables.graph_ascii.AsciiCanvas.text
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py#L149
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在 ASCII 画布上绘制一段文本。

## 签名 {#signature}

```python
def text(self, x: int, y: int, text: str) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="x"></span>`x` | `int` | 是 | 文本起点的 x 坐标。 |
| <span id="y"></span>`y` | `int` | 是 | 文本起点的 y 坐标。 |
| <span id="text"></span>`text` | `str` | 是 | 要绘制的字符串。 |
