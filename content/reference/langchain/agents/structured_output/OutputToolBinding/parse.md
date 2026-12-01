---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/parse"
title: "parse"
kind: "method"
descriptionZh: "按模式解析工具调用参数。"
qualifiedName: "langchain.agents.structured_output.OutputToolBinding.parse"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L359"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按模式解析工具调用参数。

## 签名 {#signature}

```python
parse(
    self,
    tool_args: dict[str, Any],
) -> SchemaT | dict[str, Any]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="tool_args"></span>`tool_args` | `dict[str, Any]` | 是 | 模型在工具调用中传入的参数。 |

## 返回值 {#returns}

`SchemaT | dict[str, Any]`。返回按模式类型解析后的响应。对于 JSON Schema 字典，解析器直接返回取出的参数，不按模式额外验证。

## 异常 {#raises}

无法按模式解析参数时抛出 `ValueError`。
