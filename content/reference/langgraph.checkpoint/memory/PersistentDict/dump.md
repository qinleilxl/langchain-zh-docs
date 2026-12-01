---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/dump
title: dump
kind: method
descriptionZh: 将字典序列化写入已打开的文件对象。
qualifiedName: langgraph.checkpoint.memory.PersistentDict.dump
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L687
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将字典序列化写入已打开的文件对象。

当前实现以协议版本 2 写入 Pickle。指定其他格式时抛出 `NotImplementedError`。

## 签名 {#signature}

```python
dump(self, fileobj: Any) -> None
```
