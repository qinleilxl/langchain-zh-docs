---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/add_node
title: add_node
kind: method
descriptionZh: 在图中添加一个节点，并返回该节点。
qualifiedName: langchain_core.runnables.graph.Graph.add_node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L317
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在图中添加一个节点，并返回该节点。

## 签名 {#signature}

```python
def add_node(self, data: TypeBaseModel | RunnableType[Any, Any] | None, id: str | None=None, *, metadata: dict[str, Any] | None=None) -> Node:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="data"></span>`data` | `TypeBaseModel \| RunnableType[Any, Any] \| None` | 是 | 节点所包含的数据。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 节点的标识符。 默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 节点的可选元数据。 默认值：`None`。 |

## 返回值 {#returns}

`Node`

刚添加到图中的节点。
