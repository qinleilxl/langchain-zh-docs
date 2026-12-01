---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/writes
title: writes
kind: attribute
descriptionZh: 保存待提交写入的实例映射。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.writes
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L94
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

保存待提交写入的实例映射。

外层键由线程 ID、命名空间和检查点 ID 组成；内层以任务 ID 和写入索引定位记录。

## 签名 {#signature}

```python
writes: defaultdict[tuple[str, str, str], dict[tuple[str, int], tuple[str, str, tuple[str, bytes], str]]]
```
