---
source: https://reference.langchain.com/python/langgraph/pregel/_draw/add_edge
title: add_edge
kind: function
descriptionZh: 向用于绘图的图对象添加一条边。
qualifiedName: langgraph.pregel._draw.add_edge
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_draw.py#L284
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

将一条边添加到图中。

## 签名 {#signature}

```python
add_edge(
    graph: Graph,
    source: str,
    target: str,
    *,
    data: Any | None = None,
    conditional: bool = False,
) -> None
```
