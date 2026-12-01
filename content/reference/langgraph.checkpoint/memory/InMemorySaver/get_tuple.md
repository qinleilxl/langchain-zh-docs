---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/get_tuple
title: get_tuple
kind: method
descriptionZh: 从内存中按配置读取检查点元组。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.get_tuple
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L239
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

从内存中按配置读取检查点元组。

如果配置给出 `checkpoint_id`，则在相应线程和 `checkpoint_ns` 中读取匹配的检查点；否则读取该范围内标识最大的检查点。未指定命名空间时使用空字符串。

## 签名 {#signature}

```python
get_tuple(self, config: RunnableConfig) -> CheckpointTuple | None
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig`）：标识要读取的检查点的运行配置。

## 返回值 {#returns}

`CheckpointTuple | None`：返回读取到的检查点元组；未找到时返回 `None`。返回的 `pending_writes` 按 `writes_sort_key` 排序。
