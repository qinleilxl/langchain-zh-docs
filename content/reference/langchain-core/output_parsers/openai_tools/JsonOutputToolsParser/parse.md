---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/parse"
title: "parse"
kind: "method"
descriptionZh: "将大语言模型的调用输出解析为工具调用列表。"
qualifiedName: "langchain_core.output_parsers.openai_tools.JsonOutputToolsParser.parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L215"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将大语言模型的调用输出解析为工具调用列表。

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

解析得到的工具调用。

当前实现直接抛出 `NotImplementedError`。请使用 [`parse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/parse_result) 解析包含工具调用的聊天生成结果。
