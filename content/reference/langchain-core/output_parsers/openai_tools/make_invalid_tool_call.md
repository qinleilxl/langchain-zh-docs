---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/make_invalid_tool_call"
title: "make_invalid_tool_call"
kind: "function"
descriptionZh: "从原始工具调用构造 `InvalidToolCall`。"
qualifiedName: "langchain_core.output_parsers.openai_tools.make_invalid_tool_call"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L81"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从原始工具调用构造 `InvalidToolCall`。

## 签名 {#signature}

```python
def make_invalid_tool_call(
    raw_tool_call: dict[str, Any],
    error_msg: str | None,
) -> InvalidToolCall: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="raw_tool_call"></span>`raw_tool_call` | `dict[str, Any]` | 是 | 原始工具调用。 |
| <span id="error_msg"></span>`error_msg` | `str \| None` | 是 | 错误消息。 |

## 返回值 {#returns}

`InvalidToolCall`

带有错误消息的 `InvalidToolCall` 实例。
