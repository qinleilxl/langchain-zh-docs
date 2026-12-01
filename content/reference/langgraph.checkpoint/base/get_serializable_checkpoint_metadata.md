---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/get_serializable_checkpoint_metadata
title: get_serializable_checkpoint_metadata
kind: function
descriptionZh: 以向后兼容的方式提取可序列化的检查点元数据。
qualifiedName: langgraph.checkpoint.base.get_serializable_checkpoint_metadata
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L807
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

以向后兼容的方式提取可序列化的检查点元数据。

先用 `get_checkpoint_metadata()` 汇总元数据，再移除旧版 `writes` 字段。

## 签名 {#signature}

```python
get_serializable_checkpoint_metadata(
    config: RunnableConfig, metadata: CheckpointMetadata
) -> CheckpointMetadata
```
