---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry/mapper
title: mapper
kind: property
descriptionZh: 把值转换为 (通道名, 值) 元组序列的函数。返回 None 或空序列时不产生写入。
qualifiedName: langgraph.pregel._write.ChannelWriteTupleEntry.mapper
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L38
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把值转换为 `(通道名, 值)` 元组序列的函数。返回 `None` 或空序列时不产生写入。

## 签名 {#signature}

```python
mapper: Callable[[Any], Sequence[tuple[str, Any]] | None]
```
