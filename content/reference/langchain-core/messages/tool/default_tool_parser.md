---
source: https://reference.langchain.com/python/langchain-core/messages/tool/default_tool_parser
title: default_tool_parser
kind: function
descriptionZh: 尽可能解析工具调用。
qualifiedName: langchain_core.messages.tool.default_tool_parser
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L349
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

尽可能解析工具调用。

## 签名 {#signature}

```python
def default_tool_parser(
    raw_tool_calls: list[dict[str, Any]],
) -> tuple[list[ToolCall], list[InvalidToolCall]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="raw_tool_calls"></span>`raw_tool_calls` | `list[dict[str, Any]]` | 是 | 待解析的原始工具调用字典列表。 |

## 返回值 {#returns}

`tuple[list[ToolCall], list[InvalidToolCall]]`

成功解析的工具调用列表和无效的工具调用列表。
