---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas
title: AsciiCanvas
kind: class
descriptionZh: 用于绘制 ASCII 图形的类。
qualifiedName: langchain_core.runnables.graph_ascii.AsciiCanvas
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py#L57
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于绘制 ASCII 图形的类。

## 签名 {#signature}

```python
class AsciiCanvas:
    ...

def AsciiCanvas(self, cols: int, lines: int) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="cols"></span>`cols` | `int` | 是 | 画布包含的列数，必须 `> 1`。 |
| <span id="lines"></span>`lines` | `int` | 是 | 画布包含的行数，必须 `> 1`。 |

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, cols: int, lines: int) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `cols` | `int` |
| `lines` | `int` |

## 属性 {#properties}

- <span id="member-TIMEOUT-0"></span>[`TIMEOUT`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/TIMEOUT)
- <span id="member-cols-1"></span>[`cols`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/cols)
- <span id="member-lines-2"></span>[`lines`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/lines)
- <span id="member-canvas-3"></span>[`canvas`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/canvas)

## 方法 {#methods}

- <span id="member-draw-0"></span>[`draw`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/draw)：生成可显示的 ASCII 画布字符串。
- <span id="member-point-1"></span>[`point`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/point)：在 ASCII 画布上放置一个点。
- <span id="member-line-2"></span>[`line`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/line)：在 ASCII 画布上绘制一条线。
- <span id="member-text-3"></span>[`text`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/text)：在 ASCII 画布上绘制一段文本。
- <span id="member-box-4"></span>[`box`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas/box)：在 ASCII 画布上绘制一个矩形框。

## 异常 {#raises}

任一维度不大于 1 时，构造函数会抛出 `ValueError`。
