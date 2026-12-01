---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory/writes
title: writes
kind: attribute
descriptionZh: 已按顺序筛选出的对应通道写入。
qualifiedName: langgraph.checkpoint.base.DeltaChannelHistory.writes
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L181
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

已按顺序筛选出的对应通道写入。

字段始终存在，可为空；不包含目标检查点留给下一超步的写入。

## 签名 {#signature}

```python
writes: list[PendingWrite]
```
