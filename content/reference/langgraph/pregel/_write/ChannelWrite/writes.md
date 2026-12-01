---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite/writes
title: writes
kind: property
descriptionZh: 要写入的条目序列。条目可以是通道写入、映射生成的多项写入，或用于调度任务的 Send 对象。
qualifiedName: langgraph.pregel._write.ChannelWrite.writes
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L66
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

要写入的条目序列。条目可以是通道写入、映射生成的多项写入，或用于调度任务的 `Send` 对象。

## 签名 {#signature}

```python
writes: list[ChannelWriteEntry | ChannelWriteTupleEntry | Send]
```
