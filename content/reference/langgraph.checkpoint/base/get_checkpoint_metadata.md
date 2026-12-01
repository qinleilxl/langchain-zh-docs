---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_metadata
title: get_checkpoint_metadata
kind: function
descriptionZh: 以向后兼容的方式取得检查点元数据。
qualifiedName: langgraph.checkpoint.base.get_checkpoint_metadata
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L786
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

以向后兼容的方式取得检查点元数据。

优先保留传入的元数据，再从配置的 `metadata` 和 `configurable` 补充尚未设置的简单值。合并时跳过内部键，并清除字符串值中的 NUL 字符。

## 签名 {#signature}

```python
get_checkpoint_metadata(
    config: RunnableConfig, metadata: CheckpointMetadata
) -> CheckpointMetadata
```
