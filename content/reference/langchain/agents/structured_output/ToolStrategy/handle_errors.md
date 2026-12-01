---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy/handle_errors"
title: "handle_errors"
kind: "attribute"
descriptionZh: "配置工具调用策略如何处理结构化输出异常。"
qualifiedName: "langchain.agents.structured_output.ToolStrategy.handle_errors"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L253"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

配置工具调用策略如何处理结构化输出异常。

## 签名 {#signature}

```python
handle_errors: bool | str | type[Exception] | tuple[type[Exception], ...] | Callable[[Exception], str]
```

- `True`：捕获所有结构化输出异常，使用默认错误消息模板。
- `str`：捕获所有结构化输出异常，使用传入字符串作为错误消息。
- `type[Exception]`：仅捕获指定类型的异常，使用默认错误消息。
- `tuple[type[Exception], ...]`：仅捕获元组中列出的异常类型，使用默认错误消息。
- `Callable[[Exception], str]`：调用自定义函数，根据异常生成错误消息。
- `False`：不重试，让异常向上传播。

> [!WARNING]
> **原始 JSON Schema 字典不会用于验证。** 如果 `schema` 是原始 JSON Schema `dict`，模型的工具调用参数会原样返回，不会按模式校验。因此，`handle_errors` 不会为这种模式提供校验失败后的重试。如需校验和自动重试，请改用 Pydantic 模型、`dataclass` 或 `TypedDict`。
