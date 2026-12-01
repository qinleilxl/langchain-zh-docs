---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy"
title: "ToolStrategy"
kind: "class"
descriptionZh: "通过工具调用获取模型的结构化响应。"
qualifiedName: "langchain.agents.structured_output.ToolStrategy"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L197"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过工具调用获取模型的结构化响应。

## 签名 {#signature}

```python
ToolStrategy(
    self,
    schema: type[SchemaT] | UnionType | dict[str, Any],
    *,
    tool_message_content: str | None = None,
    handle_errors: bool | str | type[Exception] | tuple[type[Exception], ...] | Callable[[Exception], str] = True,
)
```

LangChain 根据响应模式构造一个用于结构化输出的工具，让模型通过工具调用的参数返回结果。

## 基类 {#extends}

- `Generic[SchemaT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    schema: type[SchemaT] | UnionType | dict[str, Any],
    *,
    tool_message_content: str | None = None,
    handle_errors: bool | str | type[Exception] | tuple[type[Exception], ...] | Callable[[Exception], str] = True,
) -> None
```

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `schema` | `type[SchemaT] \| UnionType \| dict[str, Any]` | 必填 | 定义工具调用参数的响应模式。 |
| `tool_message_content` | `str \| None` | `None` | 设置工具调用后的返回消息内容。 |
| `handle_errors` | `bool \| str \| type[Exception] \| tuple[type[Exception], ...] \| Callable[[Exception], str]` | `True` | 控制结构化输出失败时如何处理错误。 |

## 属性 {#properties}

### `schema` {#member-schema-0}

类型为 `type[SchemaT] | UnionType | dict[str, Any]`。工具调用使用的模式，支持 Pydantic 模型、`dataclass`、`TypedDict` 和 JSON Schema 字典，也可以使用联合类型指定多种模式。

### `schema_specs` {#member-schema_specs-1}

类型为 `list[_SchemaSpec[Any]]`。各工具调用对应的模式规格。构造函数会拆分联合类型或 JSON Schema 的 `oneOf`，为各个可选模式分别生成规格。

### `tool_message_content` {#member-tool_message_content-2}

类型为 `str | None`。模型调用为结构化输出而创建的工具时，返回的工具消息内容。

### `handle_errors` {#member-handle_errors-3}

类型为 `bool | str | type[Exception] | tuple[type[Exception], ...] | Callable[[Exception], str]`。指定通过 `ToolStrategy` 生成的结构化输出如何处理错误。

- `True`：捕获所有结构化输出错误，使用默认错误消息模板。
- `str`：捕获所有结构化输出错误，使用传入的字符串作为错误消息。
- `type[Exception]`：仅捕获指定的异常类型，使用默认错误消息。
- `tuple[type[Exception], ...]`：仅捕获元组中列出的异常类型，使用默认错误消息。
- `Callable[[Exception], str]`：调用自定义函数，根据异常生成错误消息。
- `False`：不重试，让异常向上传播。

> [!WARNING]
> **原始 JSON Schema 字典不会用于验证。** 如果 `schema` 是原始 JSON Schema `dict`，而不是 Pydantic 模型、`dataclass` 或 `TypedDict`，模型的工具调用参数会原样返回，不会按照模式验证。因此，`handle_errors` 不会对这类模式提供验证失败后的重试。需要验证和自动重试时，请改用 Pydantic 模型、`dataclass` 或 `TypedDict`。

## 相关文档 {#related-docs}

- [结构化输出](/docs/structured-output/)
- [LangChain v1 迁移指南（英文）](https://docs.langchain.com/oss/python/migrate/langchain-v1)
- [LangChain v1 新特性（英文）](https://docs.langchain.com/oss/python/releases/langchain-v1)
