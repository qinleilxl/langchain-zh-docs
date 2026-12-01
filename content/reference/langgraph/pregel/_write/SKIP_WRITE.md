---
source: https://reference.langchain.com/python/langgraph/pregel/_write/SKIP_WRITE
title: SKIP_WRITE
kind: property
descriptionZh: 指示写入器丢弃某一条写入的哨兵值。
qualifiedName: langgraph.pregel._write.SKIP_WRITE
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L22
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

指示写入器丢弃某一条写入的哨兵值。

## 签名 {#signature}

```python
SKIP_WRITE = object()
```

## 说明 {#notes}

`ChannelWriteEntry` 的值或转换结果是此对象时，该条目不会写入。
