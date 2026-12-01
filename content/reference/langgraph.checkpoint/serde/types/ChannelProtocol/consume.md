---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/consume
title: consume
kind: method
descriptionZh: 通知通道其值已被消费；如果此操作改变了通道状态，则返回 True。
qualifiedName: langgraph.checkpoint.serde.types.ChannelProtocol.consume
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L55
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

通知通道其值已被消费；如果此操作改变了通道状态，则返回 `True`。

## 签名 {#signature}

```python
consume(
    self,
) -> bool
```
