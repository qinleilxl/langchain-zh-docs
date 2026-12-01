---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser/parse"
title: "parse"
kind: "method"
descriptionZh: "将大语言模型的调用输出解析为 JSON 对象。"
qualifiedName: "langchain_core.output_parsers.openai_functions.JsonOutputFunctionsParser.parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_functions.py#L145"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将大语言模型的调用输出解析为 JSON 对象。

## 签名 {#signature}

```python
def parse(self, text: str) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 大语言模型的调用输出。 |

## 返回值 {#returns}

`Any`

解析得到的 JSON 对象。

当前实现直接抛出 `NotImplementedError`。请使用 [`parse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser/parse_result) 解析包含 OpenAI 函数调用的聊天生成结果。
