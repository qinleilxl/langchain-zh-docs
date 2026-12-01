---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/LabelsDict
title: LabelsDict
kind: class
descriptionZh: 保存图中节点和边标签的字典。
qualifiedName: langchain_core.runnables.graph.LabelsDict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L43
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存图中节点和边标签的字典。

## 签名 {#signature}

```python
class LabelsDict(TypedDict):
    nodes: dict[str, str]
    edges: dict[str, str]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    nodes: dict[str, str],
    edges: dict[str, str],
)
```

| 名称 | 类型 |
| ------ | ------ |
| `nodes` | `dict[str, str]` |
| `edges` | `dict[str, str]` |

## 属性 {#properties}

- <span id="member-nodes-0"></span>[`nodes`](https://reference.langchain.com/python/langchain-core/runnables/graph/LabelsDict/nodes)：用于覆盖节点标签的映射。
- <span id="member-edges-1"></span>[`edges`](https://reference.langchain.com/python/langchain-core/runnables/graph/LabelsDict/edges)：用于覆盖边标签的映射。
