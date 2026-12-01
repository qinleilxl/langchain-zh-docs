---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aget_tuple
title: aget_tuple
kind: method
descriptionZh: 根据配置异步读取检查点元组。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.aget_tuple
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L453
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据配置异步读取检查点元组。

## 签名 {#signature}

```python
async aget_tuple(self, config: RunnableConfig) -> CheckpointTuple | None
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig`）：标识要读取的检查点的运行配置。

## 返回值 {#returns}

`CheckpointTuple | None`：返回读取到的检查点元组；未找到时返回 `None`。返回的 `pending_writes` 按 `writes_sort_key` 排序。
