---
source: https://reference.langchain.com/python/langchain-core/messages/tool/tool_call
title: tool_call
kind: function
descriptionZh: 创建一个工具调用。
qualifiedName: langchain_core.messages.tool.tool_call
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L242
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个工具调用。

## 签名 {#signature}

```python
def tool_call(*, name: str, args: dict[str, Any], id: str | None) -> ToolCall: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="name"></span>`name` | `str` | 是 | 记录本次调用所指定的工具名称。 |
| <span id="args"></span>`args` | `dict[str, Any]` | 是 | 以字典形式传入的工具调用参数。 |
| <span id="id"></span>`id` | `str \| None` | 是 | 用于将工具调用与对应结果关联起来的标识符。 |

## 返回值 {#returns}

`ToolCall`

创建的工具调用。
