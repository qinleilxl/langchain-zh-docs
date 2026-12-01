---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/trim_last_node
title: trim_last_node
kind: method
descriptionZh: 如果末节点存在且只有一条入边，则尝试移除它。
qualifiedName: langchain_core.runnables.graph.Graph.trim_last_node
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L499
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

如果末节点存在且只有一条入边，则尝试移除它。

也就是说，移除后仍须有可识别的末节点。

## 签名 {#signature}

```python
def trim_last_node(self) -> None:
    ...
```
