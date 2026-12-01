---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/from_checkpoint
title: from_checkpoint
kind: method
descriptionZh: 根据给定的检查点值创建并返回恢复后的通道实例。
qualifiedName: langgraph.checkpoint.serde.types.ChannelProtocol.from_checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L49
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据给定的检查点值创建并返回恢复后的通道实例。

## 签名 {#signature}

```python
from_checkpoint(
    self,
    checkpoint: C | None,
) -> Self
```
