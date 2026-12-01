---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/blobs
title: blobs
kind: attribute
descriptionZh: 保存序列化通道值的实例映射。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.blobs
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L95
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

保存序列化通道值的实例映射。

键依次包含线程 ID、命名空间、通道名和通道版本。

## 签名 {#signature}

```python
blobs: dict[tuple[str, str, str, str | int | float], tuple[str, bytes]]
```
