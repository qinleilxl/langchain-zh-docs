---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/Update
title: Update
kind: attribute
descriptionZh: 表示通道接收的更新类型的逆变类型变量。
qualifiedName: langgraph.checkpoint.serde.types.Update
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L35
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

表示通道接收的更新类型的逆变类型变量。

## 定义 {#signature}

```python
Update = TypeVar('Update', contravariant=True)
```
