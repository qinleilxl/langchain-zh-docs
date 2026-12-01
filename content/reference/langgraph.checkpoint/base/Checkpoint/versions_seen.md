---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/versions_seen
title: versions_seen
kind: attribute
descriptionZh: 记录每个节点已处理的通道版本。
qualifiedName: langgraph.checkpoint.base.Checkpoint.versions_seen
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L116
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

记录每个节点已处理的通道版本。

外层按节点 ID 索引，内层按通道名称索引。运行时可据此判断接下来应执行哪些节点。

## 签名 {#signature}

```python
versions_seen: dict[str, ChannelVersions]
```
