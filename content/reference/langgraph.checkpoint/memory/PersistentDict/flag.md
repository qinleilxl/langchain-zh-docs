---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/flag
title: flag
kind: attribute
descriptionZh: 文件访问模式，初始值为 "c"。
qualifiedName: langgraph.checkpoint.memory.PersistentDict.flag
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L654
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

文件访问模式，初始值为 `"c"`。

`"r"` 表示只读，调用 `sync()` 时不会写入；`"n"` 表示使用新数据，调用 `load()` 时不会读取原文件。

## 签名 {#signature}

```python
self.flag = 'c'
```
