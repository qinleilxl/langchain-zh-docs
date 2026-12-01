---
source: https://reference.langchain.com/python/langchain-core/messages/tool/default_tool_chunk_parser
title: default_tool_chunk_parser
kind: function
descriptionZh: 尽可能解析工具调用分块。
qualifiedName: langchain_core.messages.tool.default_tool_chunk_parser
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L386
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

尽可能解析工具调用分块。

## 签名 {#signature}

```python
def default_tool_chunk_parser(raw_tool_calls: list[dict[str, Any]]) -> list[ToolCallChunk]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="raw_tool_calls"></span>`raw_tool_calls` | `list[dict[str, Any]]` | 是 | 待解析的原始工具调用字典列表。 |

## 返回值 {#returns}

`list[ToolCallChunk]`

经过解析后得到的 `ToolCallChunk` 对象列表。
