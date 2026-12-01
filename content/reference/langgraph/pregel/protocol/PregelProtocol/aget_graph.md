---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aget_graph
title: aget_graph
kind: method
descriptionZh: 异步获取计算图的可绘制表示。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.aget_graph
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L39
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步获取计算图的可绘制表示。

## 签名 {#signature}

```python
async def aget_graph(
    self,
    config: RunnableConfig | None = None,
    *,
    xray: int | bool = False,
) -> DrawableGraph: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：与图的默认配置合并的可选运行配置。
- <span id="xray"></span>`xray`：是否展开子图。默认 `False`，不展开；`True` 递归展开；也可用正整数限制展开层数。

## 返回值 {#returns}

包含节点和边的 `Graph`，可用于图形化展示。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`aget_graph()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_graph) 了解其具体行为。
