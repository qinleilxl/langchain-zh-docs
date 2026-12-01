---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/mapper
title: mapper
kind: property
descriptionZh: 可选的转换函数，在把通道输入交给 bound 之前调用。
qualifiedName: langgraph.pregel._read.PregelNode.mapper
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L173
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

可选的转换函数，在把通道输入交给 `bound` 之前调用。

## 签名 {#signature}

```python
mapper: Callable[[Any], Any] | None
```
