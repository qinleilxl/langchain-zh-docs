---
source: https://reference.langchain.com/python/langchain-core/messages/tool/invalid_tool_call
title: invalid_tool_call
kind: function
descriptionZh: 创建一个无效工具调用。
qualifiedName: langchain_core.messages.tool.invalid_tool_call
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L326
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个无效工具调用。

## 签名 {#signature}

```python
def invalid_tool_call(
    *,
    name: str | None=None,
    args: str | None=None,
    id: str | None=None,
    error: str | None=None,
) -> InvalidToolCall: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="name"></span>`name` | `str \| None` | 否 | 记录本次调用所指定的工具名称。 默认值：`None`。 |
| <span id="args"></span>`args` | `str \| None` | 否 | 以 JSON 字符串形式传入的工具调用参数。 默认值：`None`。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 用于将工具调用与对应结果关联起来的标识符。 默认值：`None`。 |
| <span id="error"></span>`error` | `str \| None` | 否 | 与工具调用关联的错误消息。 默认值：`None`。 |

## 返回值 {#returns}

`InvalidToolCall`

创建的无效工具调用。
