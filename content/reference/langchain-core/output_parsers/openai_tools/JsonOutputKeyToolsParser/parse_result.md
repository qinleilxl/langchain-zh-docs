---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser/parse_result"
title: "parse_result"
kind: "method"
descriptionZh: "将大语言模型的调用结果解析为工具调用列表。"
qualifiedName: "langchain_core.output_parsers.openai_tools.JsonOutputKeyToolsParser.parse_result"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L233"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将大语言模型的调用结果解析为工具调用列表。

## 签名 {#signature}

```python
def parse_result(self, result: list[Generation], *, partial: bool=False) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="result"></span>`result` | `list[Generation]` | 是 | 大语言模型的调用结果。 |
| <span id="partial"></span>`partial` | `bool` | 否 | 是否解析尚未完整的 JSON。设为 `True` 时，返回包含目前已收到的所有键的 JSON 对象；设为 `False` 时，返回完整的 JSON 对象。 默认值：`False`。 |

## 返回值 {#returns}

`Any`

解析得到的工具调用。

## 异常 {#raises}

- `ModelRefusalError`：模型拒绝作答。
- `OutputParserException`：提供的生成结果不是聊天生成结果。

解析器仅保留工具名称与 `key_name` 匹配的调用。若 `return_id` 为 `False`，则仅返回匹配调用的参数。
