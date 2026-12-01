---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/VertexViewer
title: VertexViewer
kind: class
descriptionZh: 图中顶点的显示对象。
qualifiedName: langchain_core.runnables.graph_ascii.VertexViewer
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py#L27
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

图中顶点的显示对象。

为顶点定义矩形边界，供 grandalf 计算图布局时使用。

## 签名 {#signature}

```python
class VertexViewer:
    ...

def VertexViewer(self, name: str) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 是 | 要显示的顶点名称。 |

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, name: str) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `name` | `str` |

## 属性 {#properties}

- <span id="member-HEIGHT-0"></span>[`HEIGHT`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/VertexViewer/HEIGHT)：顶点所在矩形框的高度。
- <span id="member-h-1"></span>[`h`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/VertexViewer/h)：顶点所在矩形框的高度。
- <span id="member-w-2"></span>[`w`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/VertexViewer/w)：顶点所在矩形框的宽度。
