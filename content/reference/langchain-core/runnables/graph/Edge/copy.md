---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Edge/copy
title: copy
kind: method
descriptionZh: 返回该边的副本，可指定新的源节点或目标节点。
qualifiedName: langchain_core.runnables.graph.Edge.copy
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L80
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回该边的副本，可指定新的源节点或目标节点。

## 签名 {#signature}

```python
def copy(self, *, source: str | None=None, target: str | None=None) -> Edge:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="source"></span>`source` | `str \| None` | 否 | 新的源节点 ID。 默认值：`None`。 |
| <span id="target"></span>`target` | `str \| None` | 否 | 新的目标节点 ID。 默认值：`None`。 |

## 返回值 {#returns}

`Edge`

使用新源节点和目标节点的边副本。
