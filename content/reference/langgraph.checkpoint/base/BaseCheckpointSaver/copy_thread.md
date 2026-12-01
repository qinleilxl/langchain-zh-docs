---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/copy_thread
title: copy_thread
kind: method
descriptionZh: 将一个线程的全部检查点和关联写入复制到另一个线程。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.copy_thread
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L374
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将一个线程的全部检查点和关联写入复制到另一个线程。

> **增量通道（`DeltaChannel`）：** 实现应复制完整父链及每个祖先的 `checkpoint_writes`。只复制链头，会因缺少通往 `_DeltaSnapshot` 的有效路径而无法重建增量通道。至少应复制足够多的祖先，让每个增量通道对应的键都能读到一个保存在 `channel_values` 的 `_DeltaSnapshot`，或者获得一直到链根的完整写入历史。

## 签名 {#signature}

```python
copy_thread(
    self,
    source_thread_id: str,
    target_thread_id: str,
) -> None
```

## 参数 {#parameters}

- <span id="source_thread_id"></span>`source_thread_id`（`str`）：要复制的源线程 ID。
- <span id="target_thread_id"></span>`target_thread_id`（`str`）：接收副本的目标线程 ID。
