---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Node/copy
title: copy
kind: method
descriptionZh: 返回节点副本，可指定新的标识符和名称。
qualifiedName: langchain_core.runnables.graph.Node.copy
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L110
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回节点副本，可指定新的标识符和名称。

## 签名 {#signature}

```python
def copy(self, *, id: str | None=None, name: str | None=None) -> Node:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="id"></span>`id` | `str \| None` | 否 | 新的节点标识符。 默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 新的节点名称。 默认值：`None`。 |

## 返回值 {#returns}

`Node`

使用新标识符和名称的节点副本。
