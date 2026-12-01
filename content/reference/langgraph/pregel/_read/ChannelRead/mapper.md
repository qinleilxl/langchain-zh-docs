---
source: https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/mapper
title: mapper
kind: property
descriptionZh: 可选的转换函数。读取通道后，先用它转换读到的值，再返回结果。
qualifiedName: langgraph.pregel._read.ChannelRead.mapper
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L51
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

可选的转换函数。读取通道后，先用它转换读到的值，再返回结果。

## 签名 {#signature}

```python
mapper: Callable[[Any], Any] | None = None
```
