---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/load
title: load
kind: method
descriptionZh: 从配置的文件恢复字典并更新内存中的内容。
qualifiedName: langgraph.checkpoint.memory.PersistentDict.load
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L693
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

从配置的文件恢复字典并更新内存中的内容。

`flag` 为 `"n"` 时不读取。当前实现只尝试 Pickle；对于使用 Pickle 的文件，应只从可信来源加载。

## 签名 {#signature}

```python
load(self) -> None
```
