---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/sync
title: sync
kind: method
descriptionZh: 把字典写入磁盘。
qualifiedName: langgraph.checkpoint.memory.PersistentDict.sync
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L660
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

把字典写入磁盘。

只读模式下直接返回。其他模式先写入临时文件，再将文件移到目标位置；配置了 `mode` 时还会设置目标文件的权限。

## 签名 {#signature}

```python
sync(self) -> None
```
