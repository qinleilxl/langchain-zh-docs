---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/PydanticOutputFunctionsParser/validate_schema"
title: "validate_schema"
kind: "method"
descriptionZh: "验证 Pydantic 模式。"
qualifiedName: "langchain_core.output_parsers.openai_functions.PydanticOutputFunctionsParser.validate_schema"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_functions.py#L229"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

验证 Pydantic 模式。

## 签名 {#signature}

```python
@classmethod
def validate_schema(cls, values: dict[str, Any]) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="values"></span>`values` | `dict[str, Any]` | 是 | 要验证的值。 |

## 返回值 {#returns}

`Any`

验证后的值。

## 异常 {#raises}

- `ValueError`：同时提供多个 Pydantic 模式并将 `args_only` 设为真时抛出。
