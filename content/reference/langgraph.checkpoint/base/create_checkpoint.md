---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/create_checkpoint
title: create_checkpoint
kind: function
descriptionZh: 根据给定通道生成检查点。
qualifiedName: langgraph.checkpoint.base.create_checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L858
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据给定通道生成检查点。

这是旧版 LangGraph 使用的辅助函数。提供通道映射时，只为已有版本记录的通道读取快照，并跳过尚未写入的通道。省略 `id` 时，使用由 `step` 提供序列号的 UUIDv6。

## 签名 {#signature}

```python
create_checkpoint(
    checkpoint: Checkpoint,
    channels: Mapping[str, ChannelProtocol] | None,
    step: int,
    *,
    id: str | None = None,
) -> Checkpoint
```
