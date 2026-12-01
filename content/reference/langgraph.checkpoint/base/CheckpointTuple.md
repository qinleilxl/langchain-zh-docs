---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple
title: CheckpointTuple
kind: class
descriptionZh: 将检查点及其关联数据封装成命名元组。
qualifiedName: langgraph.checkpoint.base.CheckpointTuple
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L140
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将检查点及其关联数据封装成命名元组。

## 签名 {#signature}

```python
class CheckpointTuple(NamedTuple):
    config: RunnableConfig
    checkpoint: Checkpoint
    metadata: CheckpointMetadata
    parent_config: RunnableConfig | None = None
    pending_writes: list[PendingWrite] | None = None
```

## 字段 {#properties}

- [`config`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple/config)：`RunnableConfig`。读取或保存此检查点所用的运行配置。
- [`checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple/checkpoint)：`Checkpoint`。实际保存的检查点。
- [`metadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple/metadata)：`CheckpointMetadata`。该检查点的关联元数据。
- [`parent_config`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple/parent_config)：`RunnableConfig | None`。父检查点的运行配置。 默认值为 `None`。
- [`pending_writes`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple/pending_writes)：`list[PendingWrite] | None`。与此检查点关联的待提交写入。 默认值为 `None`。

## 相关文档 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers)
