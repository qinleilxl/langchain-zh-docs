---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata
title: CheckpointMetadata
kind: class
descriptionZh: 检查点的关联元数据。
qualifiedName: langgraph.checkpoint.base.CheckpointMetadata
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L39
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点的关联元数据。

这是 `total=False` 的 `TypedDict`，所有键均可省略。

## 签名 {#signature}

```python
class CheckpointMetadata(TypedDict, total=False):
    source: Literal['input', 'loop', 'update', 'fork']
    step: int
    parents: dict[str, str]
    run_id: str
    counters_since_delta_snapshot: dict[str, tuple[int, int]]
```

## 构造 {#constructors}

<span id="member-__init__-0"></span>

用带相应键的字典构造；字段名称与类型见下方。

## 字段 {#properties}

- <span id="member-source-0"></span>[`source`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/source)：`Literal['input', 'loop', 'update', 'fork']`。检查点的来源。
- <span id="member-step-1"></span>[`step`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/step)：`int`。检查点对应的步骤编号。
- <span id="member-parents-2"></span>[`parents`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/parents)：`dict[str, str]`。父检查点的标识。
- <span id="member-run_id-3"></span>[`run_id`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/run_id)：`str`。创建此检查点的运行 ID。
- <span id="member-counters_since_delta_snapshot-4"></span>[`counters_since_delta_snapshot`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/counters_since_delta_snapshot)：`dict[str, tuple[int, int]]`。各通道在上一次写入 `_DeltaSnapshot` 后的计数。

## 相关文档 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers)
