---
source: https://reference.langchain.com/python/langchain-core/tools/convert/convert_runnable_to_tool
title: convert_runnable_to_tool
kind: function
descriptionZh: 将 Runnable 封装为 BaseTool。
qualifiedName: langchain_core.tools.convert.convert_runnable_to_tool
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/convert.py#L433
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 `Runnable` 转换为 `BaseTool`。

## 签名 {#signature}

```python
def convert_runnable_to_tool(
    runnable: Runnable[Any, Any],
    args_schema: TypeBaseModel | None = None,
    *,
    name: str | None = None,
    description: str | None = None,
    arg_types: dict[str, type] | None = None,
) -> BaseTool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="runnable"></span>`runnable` | `Runnable[Any, Any]` | 是 | 要转换的 `Runnable`。 |
| <span id="args_schema"></span>`args_schema` | `TypeBaseModel \| None` | 否 | 工具输入参数的模式。默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 工具名称。默认值：`None`。 |
| <span id="description"></span>`description` | `str \| None` | 否 | 工具描述。默认值：`None`。 |
| <span id="arg_types"></span>`arg_types` | `dict[str, type] \| None` | 否 | 参数及其类型。默认值：`None`。 |

## 返回值 {#returns}

`BaseTool`

生成的工具。

输入 JSON Schema 的类型为字符串时返回 [`Tool`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool)。其他情况会构建参数模式，并返回 [`StructuredTool`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool)。
