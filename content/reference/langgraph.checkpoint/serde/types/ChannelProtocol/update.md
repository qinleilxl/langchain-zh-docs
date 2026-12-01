---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/update
title: update
kind: method
descriptionZh: 把一组更新应用于通道；返回值表示通道状态是否发生变化。
qualifiedName: langgraph.checkpoint.serde.types.ChannelProtocol.update
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L51
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

把一组更新应用于通道；返回值表示通道状态是否发生变化。

## 签名 {#signature}

```python
update(
    self,
    values: Sequence[Update],
) -> bool
```
