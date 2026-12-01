---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/remove_node
title: remove_node
kind: method
descriptionZh: 从图中删除节点及其连接的所有边。
qualifiedName: langchain_core.runnables.graph.Graph.remove_node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L345
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从图中删除节点及其连接的所有边。

## 签名 {#signature}

```python
def remove_node(self, node: Node) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `Node` | 是 | 要从图中移除的节点。 |
