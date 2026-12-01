---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/parse_tool_call"
title: "parse_tool_call"
kind: "function"
descriptionZh: "解析单个工具调用。"
qualifiedName: "langchain_core.output_parsers.openai_tools.parse_tool_call"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L27"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析单个工具调用。

## 签名 {#signature}

```python
def parse_tool_call(
    raw_tool_call: dict[str, Any],
    *,
    partial: bool=False,
    strict: bool=False,
    return_id: bool=True,
) -> dict[str, Any] | None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="raw_tool_call"></span>`raw_tool_call` | `dict[str, Any]` | 是 | 要解析的原始工具调用。 |
| <span id="partial"></span>`partial` | `bool` | 否 | 是否解析尚未完整的 JSON。 默认值：`False`。 |
| <span id="strict"></span>`strict` | `bool` | 否 | 是否接受不符合 JSON 规范的字符串。 默认值：`False`。 |
| <span id="return_id"></span>`return_id` | `bool` | 否 | 是否返回工具调用 ID。 默认值：`True`。 |

## 返回值 {#returns}

`dict[str, Any] | None`

解析得到的工具调用。

## 异常 {#raises}

- `OutputParserException`：在完整解析模式下，工具调用的参数不是有效的 JSON。

若找不到 `function` 字段，返回 `None`。如果部分解析遇到 `JSONDecodeError` 或 `TypeError`，也返回 `None`。
