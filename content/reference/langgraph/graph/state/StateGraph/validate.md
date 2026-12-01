---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/validate
title: validate
kind: method
descriptionZh: 检查图的入口、边、条件目标和中断点。
qualifiedName: langgraph.graph.state.StateGraph.validate
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1129
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

验证图的结构。它检查是否有从 `START` 出发的入口，并检查普通边、条件分支和声明目标所引用的节点，以及指定的中断节点是否存在。

验证成功后将 `compiled` 设为 `True`。此方法不创建可执行图；运行图之前仍须调用 `compile()`。

## 签名 {#signature}

```python
validate(self, interrupt: Sequence[str] | None = None) -> Self
```

## 参数 {#parameters}

- <span id="interrupt"></span>`interrupt`（`Sequence[str] | None`）：要检查是否存在的中断节点名序列；默认为 `None`。

## 返回值 {#returns}

当前 `StateGraph` 实例。

## 异常 {#raises}

`ValueError`：未配置从 `START` 出发的入口，或边、分支、中断点引用了不存在的节点。

## 相关指南 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers)
- [使用自定义检查点保存器](https://docs.langchain.com/langsmith/custom-checkpointer)
