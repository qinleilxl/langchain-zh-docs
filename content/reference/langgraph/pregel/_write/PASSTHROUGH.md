---
source: https://reference.langchain.com/python/langgraph/pregel/_write/PASSTHROUGH
title: PASSTHROUGH
kind: property
descriptionZh: 让写入器使用本次调用输入的哨兵值。
qualifiedName: langgraph.pregel._write.PASSTHROUGH
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L23
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

让写入器使用本次调用输入的哨兵值。

## 签名 {#signature}

```python
PASSTHROUGH = object()
```

## 说明 {#notes}

作为 Runnable 调用时，写入器将条目中的此对象替换成输入。直接调用 `do_write()` 时，可用 `allow_passthrough=False` 拒绝仍包含此标记的条目。
