---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/acopy_thread
title: acopy_thread
kind: method
descriptionZh: 异步将一个线程的全部检查点和关联写入复制到另一个线程。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.acopy_thread
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L565
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步将一个线程的全部检查点和关联写入复制到另一个线程。

> **增量通道（`DeltaChannel`）：** 参见 [`copy_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/copy_thread)。复制应包含完整父链，至少应追溯到每个增量通道对应的 `_DeltaSnapshot` 祖先，才能在目标线程重建增量状态。

## 签名 {#signature}

```python
async acopy_thread(
    self,
    source_thread_id: str,
    target_thread_id: str,
) -> None
```

## 参数 {#parameters}

- `source_thread_id`（`str`）：要复制的源线程 ID。
- `target_thread_id`（`str`）：接收副本的目标线程 ID。
