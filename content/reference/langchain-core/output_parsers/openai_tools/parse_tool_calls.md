---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/parse_tool_calls"
title: "parse_tool_calls"
kind: "function"
descriptionZh: "解析一组工具调用。"
qualifiedName: "langchain_core.output_parsers.openai_tools.parse_tool_calls"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L102"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析一组工具调用。

## 签名 {#signature}

```python
def parse_tool_calls(
    raw_tool_calls: list[dict[str, Any]],
    *,
    partial: bool=False,
    strict: bool=False,
    return_id: bool=True,
) -> list[dict[str, Any]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="raw_tool_calls"></span>`raw_tool_calls` | `list[dict[str, Any]]` | 是 | 要解析的原始工具调用列表。 |
| <span id="partial"></span>`partial` | `bool` | 否 | 是否解析尚未完整的 JSON。 默认值：`False`。 |
| <span id="strict"></span>`strict` | `bool` | 否 | 是否接受不符合 JSON 规范的字符串。 默认值：`False`。 |
| <span id="return_id"></span>`return_id` | `bool` | 否 | 是否返回工具调用 ID。 默认值：`True`。 |

## 返回值 {#returns}

`list[dict[str, Any]]`

解析得到的工具调用。

## 异常 {#raises}

- `OutputParserException`：有任一工具调用的参数不是有效的 JSON，且单项解析因此抛出异常时，汇总错误并抛出。
