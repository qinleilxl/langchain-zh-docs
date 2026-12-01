---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_tool_start"
title: "on_tool_start"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManager.on_tool_start"
descriptionZh: "工具开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2058"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

工具开始运行时调用。

## 签名 {#signature}

```python
async def on_tool_start(
    self,
    serialized: dict[str, Any] | None,
    input_str: str,
    run_id: UUID | None = None,
    parent_run_id: UUID | None = None,
    **kwargs: Any,
) -> AsyncCallbackManagerForToolRun:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any] \| None` | 是 | 工具的序列化表示。 |
| <span id="input_str"></span>`input_str` | `str` | 是 | 工具的输入。 |
| <span id="run_id"></span>`run_id` | `UUID \| None` | 否 | 运行的 ID。默认值：`None`。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`AsyncCallbackManagerForToolRun`

用于本次工具运行的异步回调管理器。
