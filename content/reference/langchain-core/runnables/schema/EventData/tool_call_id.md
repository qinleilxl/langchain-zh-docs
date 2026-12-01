---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/tool_call_id
title: tool_call_id
kind: attribute
descriptionZh: 与本次工具执行关联的工具调用 ID。
qualifiedName: langchain_core.runnables.schema.EventData.tool_call_id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L48
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

与本次工具执行关联的工具调用 ID。

此字段用于 `on_tool_error` 事件。在无状态智能体中，可用它将错误关联到具体的工具调用。

## 签名 {#signature}

```python
tool_call_id: NotRequired[str | None]
```
