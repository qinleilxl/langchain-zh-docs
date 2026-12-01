---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/draw_ascii
title: draw_ascii
kind: function
descriptionZh: 构建有向无环图（DAG），并用 ASCII 字符绘制。
qualifiedName: langchain_core.runnables.graph_ascii.draw_ascii
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py#L247
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

构建有向无环图（DAG），并用 ASCII 字符绘制。

## 签名 {#signature}

```python
def draw_ascii(vertices: Mapping[str, str], edges: Sequence[LangEdge]) -> str:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables.graph_ascii import draw_ascii

vertices = {1: "1", 2: "2", 3: "3", 4: "4"}
edges = [
    (source, target, None, None)
    for source, target in [(1, 2), (2, 3), (2, 4), (1, 4)]
]

print(draw_ascii(vertices, edges))
```

```txt

         +---+
         | 1 |
         +---+
         *    *
        *     *
       *       *
    +---+       *
    | 2 |       *
    +---+**     *
      *    **   *
      *      ** *
      *        **
    +---+     +---+
    | 3 |     | 4 |
    +---+     +---+
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="vertices"></span>`vertices` | `Mapping[str, str]` | 是 | 图的顶点列表。 |
| <span id="edges"></span>`edges` | `Sequence[LangEdge]` | 是 | 图的边列表。 |

## 返回值 {#returns}

`str`

图形的 ASCII 表示。
