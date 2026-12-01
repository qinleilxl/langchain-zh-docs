---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/adelete_thread
title: adelete_thread
kind: method
descriptionZh: 异步删除指定线程的全部检查点和关联写入。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.adelete_thread
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L536
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步删除指定线程的全部检查点和关联写入。

## 签名 {#signature}

```python
async adelete_thread(
    self,
    thread_id: str,
) -> None
```

## 参数 {#parameters}

- <span id="thread_id"></span>`thread_id`（`str`）：要删除其检查点及写入的线程 ID。

## 返回值 {#returns}

`None`：不返回值。
