---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_tool_start"
title: "on_tool_start"
qualifiedName: "langchain_core.callbacks.base.AsyncCallbackHandler.on_tool_start"
descriptionZh: "工具开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L782"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

工具开始运行时调用。

## 签名 {#signature}

```python
async def on_tool_start(
    self,
    serialized: dict[str, Any],
    input_str: str,
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    inputs: dict[str, Any] | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any]` | 是 | 工具的序列化表示。 |
| <span id="input_str"></span>`input_str` | `str` | 是 | 输入字符串。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 当前运行的 ID。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 元数据。默认值：`None`。 |
| <span id="inputs"></span>`inputs` | `dict[str, Any] \| None` | 否 | 输入。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
