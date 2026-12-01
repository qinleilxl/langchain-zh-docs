---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/trim_first_node
title: trim_first_node
kind: method
descriptionZh: 如果首节点存在且只有一条出边，则尝试移除它。
qualifiedName: langchain_core.runnables.graph.Graph.trim_first_node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L486
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

如果首节点存在且只有一条出边，则尝试移除它。

也就是说，移除后仍须有可识别的首节点。

## 签名 {#signature}

```python
def trim_first_node(self) -> None:
    ...
```
