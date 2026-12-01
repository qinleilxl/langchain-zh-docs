---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/flat_writers
title: flat_writers
kind: property
descriptionZh: 返回优化后的写入器列表。连续出现在列表末尾的 ChannelWrite 会合并，原始写入器列表和对象保持不变。此属性会缓存计算结果。
qualifiedName: langgraph.pregel._read.PregelNode.flat_writers
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L210
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

返回优化后的写入器列表。连续出现在列表末尾的 `ChannelWrite` 会合并，原始写入器列表和对象保持不变。此属性会缓存计算结果。

## 签名 {#signature}

```python
flat_writers: list[Runnable]
```
