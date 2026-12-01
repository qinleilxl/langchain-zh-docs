---
source: https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/from_function
title: from_function
kind: method
descriptionZh: 从同步函数或协程函数创建结构化工具，可自动推断参数模式。
qualifiedName: langchain_core.tools.structured.StructuredTool.from_function
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py#L187
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从给定函数创建工具。

这是用于把函数封装为工具的类方法。

## 签名 {#signature}

```python
def from_function(
    cls,
    func: Callable[..., Any] | None = None,
    coroutine: Callable[..., Awaitable[Any]] | None = None,
    name: str | None = None,
    description: str | None = None,
    return_direct: bool = False,
    args_schema: ArgsSchema | None = None,
    infer_schema: bool = True,
    *,
    response_format: Literal["content", "content_and_artifact"] = "content",
    parse_docstring: bool = False,
    error_on_invalid_docstring: bool = False,
    **kwargs: Any,
) -> StructuredTool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="func"></span>`func` | `Callable[..., Any] \| None` | 否 | 用于创建工具的同步函数。默认值：`None`。 |
| <span id="coroutine"></span>`coroutine` | `Callable[..., Awaitable[Any]] \| None` | 否 | 用于创建工具的异步函数。默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 工具名称。默认沿用函数名。默认值：`None`。 |
| <span id="description"></span>`description` | `str \| None` | 否 | 工具描述。默认使用函数的文档字符串。默认值：`None`。 |
| <span id="return_direct"></span>`return_direct` | `bool` | 否 | 是否直接返回结果。默认值：`False`。 |
| <span id="args_schema"></span>`args_schema` | `ArgsSchema \| None` | 否 | 工具输入参数的模式。默认值：`None`。 |
| <span id="infer_schema"></span>`infer_schema` | `bool` | 否 | 是否根据函数签名推断参数模式。默认值：`True`。 |
| <span id="response_format"></span>`response_format` | `Literal['content', 'content_and_artifact']` | 否 | 工具的响应格式。设为 `'content'` 时，工具输出作为 `ToolMessage` 的正文；设为 `'content_and_artifact'` 时，工具应返回二元组，对应 `ToolMessage` 的 `(content, artifact)`。默认值：`'content'`。 |
| <span id="parse_docstring"></span>`parse_docstring` | `bool` | 否 | 同时启用 `infer_schema` 和 `parse_docstring` 时，尝试从 Google 风格的函数文档字符串中提取参数说明。默认值：`False`。 |
| <span id="error_on_invalid_docstring"></span>`error_on_invalid_docstring` | `bool` | 否 | 启用 `parse_docstring` 时，控制遇到无效的 Google 风格文档字符串是否抛出 `ValueError`。默认值：`False`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给工具的其他关键字参数。 |

## 返回值 {#returns}

`StructuredTool`

生成的工具。

至少提供 `func` 或 `coroutine`。没传入 `args_schema` 且启用 `infer_schema` 时，由所提供的函数推断模式。

## 异常 {#raises}

- `ValueError`：未提供函数，或未提供描述且无法从文档字符串或参数模式取得描述。
- `TypeError`：用于取得描述的参数模式既不是 Pydantic 模型类也不是字典。
