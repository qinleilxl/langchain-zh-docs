---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_tool_start"
title: "on_tool_start"
qualifiedName: "langchain_core.callbacks.manager.CallbackManager.on_tool_start"
descriptionZh: "工具开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1517"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

工具开始运行时调用。

## 签名 {#signature}

```python
def on_tool_start(
    self,
    serialized: dict[str, Any] | None,
    input_str: str,
    run_id: UUID | None = None,
    parent_run_id: UUID | None = None,
    inputs: dict[str, Any] | None = None,
    **kwargs: Any,
) -> CallbackManagerForToolRun:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any] \| None` | 是 | 工具的序列化表示。 |
| <span id="input_str"></span>`input_str` | `str` | 是 | 工具输入的字符串表示。非字符串输入会转换为字符串。 |
| <span id="run_id"></span>`run_id` | `UUID \| None` | 否 | 运行的 ID。默认值：`None`。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="inputs"></span>`inputs` | `dict[str, Any] \| None` | 否 | 工具的原始输入，可选。如果需要原始输入，建议使用此参数而非 `input_str`。传入时应使用字典，键对应工具中按名称传入的参数。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给事件处理器的关键字参数。 |

## 返回值 {#returns}

`CallbackManagerForToolRun`

用于本次工具运行的回调管理器。
