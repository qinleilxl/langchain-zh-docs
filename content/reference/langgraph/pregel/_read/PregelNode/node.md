---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/node
title: node
kind: property
descriptionZh: 返回合并 bound 与写入器得到的 Runnable。既无实际绑定也无写入器时返回 None；如只需执行一个已有 Runnable，则直接返回它。此属性会缓存计算结果。
qualifiedName: langgraph.pregel._read.PregelNode.node
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L227
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

返回合并 `bound` 与写入器得到的 Runnable。既无实际绑定也无写入器时返回 `None`；如只需执行一个已有 Runnable，则直接返回它。此属性会缓存计算结果。

## 签名 {#signature}

```python
node: Runnable[Any, Any] | None
```
