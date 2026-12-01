---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/empty_checkpoint
title: empty_checkpoint
kind: function
descriptionZh: 为旧版 LangGraph 创建一个初始检查点。
qualifiedName: langgraph.checkpoint.base.empty_checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L843
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

为旧版 LangGraph 创建一个初始检查点。

新检查点的通道数据与各版本映射均为空，并包含新标识和当前 UTC 时间。

## 签名 {#signature}

```python
empty_checkpoint() -> Checkpoint
```
