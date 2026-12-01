---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_id
title: get_checkpoint_id
kind: function
descriptionZh: 从运行配置的 configurable 中读取检查点 ID。
qualifiedName: langgraph.checkpoint.base.get_checkpoint_id
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L781
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

从运行配置的 `configurable` 中读取检查点 ID。

未设置 `checkpoint_id` 时返回 `None`。

## 签名 {#signature}

```python
get_checkpoint_id(config: RunnableConfig) -> str | None
```
