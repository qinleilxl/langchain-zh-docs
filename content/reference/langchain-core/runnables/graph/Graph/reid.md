---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/reid
title: reid
kind: method
descriptionZh: 返回一张新图，并重新分配其中所有节点的标识符。
qualifiedName: langchain_core.runnables.graph.Graph.reid
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L427
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回一张新图，并重新分配其中所有节点的标识符。

如果某个易读的节点名唯一，则尽量使用它作为标识符。

## 签名 {#signature}

```python
def reid(self) -> Graph:
    ...
```
