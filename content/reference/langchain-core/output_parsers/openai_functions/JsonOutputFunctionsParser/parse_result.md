---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser/parse_result"
title: "parse_result"
kind: "method"
descriptionZh: "将大语言模型的调用结果解析为 JSON 对象。"
qualifiedName: "langchain_core.output_parsers.openai_functions.JsonOutputFunctionsParser.parse_result"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_functions.py#L80"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将大语言模型的调用结果解析为 JSON 对象。

## 签名 {#signature}

```python
def parse_result(self, result: list[Generation], *, partial: bool=False) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="result"></span>`result` | `list[Generation]` | 是 | 大语言模型的调用结果。 |
| <span id="partial"></span>`partial` | `bool` | 否 | 是否解析尚未完整的 JSON 对象。 默认值：`False`。 |

## 返回值 {#returns}

`Any`

解析得到的 JSON 对象。

## 异常 {#raises}

- `OutputParserException`：例如未恰好提供一条聊天生成结果，或在完整解析模式下无法将函数调用的参数解析为 JSON。
