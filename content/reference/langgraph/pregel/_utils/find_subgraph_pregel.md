---
source: https://reference.langchain.com/python/langgraph/pregel/_utils/find_subgraph_pregel
title: find_subgraph_pregel
kind: function
descriptionZh: 在 Runnable 中查找可作为子图使用的 Pregel 实现。
qualifiedName: langgraph.pregel._utils.find_subgraph_pregel
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_utils.py#L45
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

在 Runnable 中查找可作为子图使用的 Pregel 实现。

## 签名 {#signature}

```python
def find_subgraph_pregel(candidate: Runnable) -> PregelProtocol | None: ...
```

## 参数 {#parameters}

- `candidate`：作为搜索起点的 Runnable。

## 返回值 {#returns}

第一个符合条件的 `PregelProtocol` 实例，找不到时返回 `None`。

## 说明 {#notes}

检查受支持的顺序执行器、Runnable 依赖和函数引用；显式禁用检查点的本地 `Pregel` 不视为可选子图。
