---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/checkpoint
title: checkpoint
kind: method
descriptionZh: 获取表示当前通道状态的检查点值；没有可保存的值时可以返回 None。
qualifiedName: langgraph.checkpoint.serde.types.ChannelProtocol.checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L47
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

获取表示当前通道状态的检查点值；没有可保存的值时可以返回 `None`。

## 签名 {#signature}

```python
checkpoint(
    self,
) -> C | None
```
