---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/arun
title: arun
kind: method
descriptionZh: 异步执行工具并处理回调，返回工具输出。
qualifiedName: langchain_core.tools.base.BaseTool.arun
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L1138
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步运行工具。

## 签名 {#signature}

```python
async def arun(
    self,
    tool_input: str | dict[str, Any],
    verbose: bool | None = None,
    start_color: str | None = "green",
    color: str | None = "green",
    callbacks: Callbacks = None,
    *,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    run_name: str | None = None,
    run_id: uuid.UUID | None = None,
    config: RunnableConfig | None = None,
    tool_call_id: str | None = None,
    **kwargs: Any,
) -> Any:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="tool_input"></span>`tool_input` | `str \| dict[str, Any]` | 是 | 传给工具的输入。 |
| <span id="verbose"></span>`verbose` | `bool \| None` | 否 | 是否记录工具运行的进度。默认值：`None`。 |
| <span id="start_color"></span>`start_color` | `str \| None` | 否 | 工具开始执行时使用的颜色。默认值：`'green'`。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 工具结束执行时使用的颜色。默认值：`'green'`。 |
| <span id="callbacks"></span>`callbacks` | `Callbacks` | 否 | 工具执行期间触发的回调。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 与工具关联的可选标签列表。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 与工具关联的可选元数据。默认值：`None`。 |
| <span id="run_name"></span>`run_name` | `str \| None` | 否 | 本次运行的名称。默认值：`None`。 |
| <span id="run_id"></span>`run_id` | `uuid.UUID \| None` | 否 | 本次运行的 ID。默认值：`None`。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 工具运行配置。默认值：`None`。 |
| <span id="tool_call_id"></span>`tool_call_id` | `str \| None` | 否 | 工具调用的 ID。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传递给工具回调的关键字参数。 |

## 返回值 {#returns}

`Any`

工具的输出。

## 异常 {#raises}

- `ToolException`：工具执行出错且未配置相应处理时抛出。可通过 [`handle_tool_error`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/handle_tool_error) 配置处理方式。
