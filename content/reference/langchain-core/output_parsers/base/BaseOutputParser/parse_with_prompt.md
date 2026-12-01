---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/parse_with_prompt"
title: "parse_with_prompt"
kind: "method"
descriptionZh: "以输入提示为上下文，解析大语言模型的调用输出。"
qualifiedName: "langchain_core.output_parsers.base.BaseOutputParser.parse_with_prompt"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L315"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以输入提示为上下文，解析大语言模型的调用输出。

当 `OutputParser` 需要根据提示重试或修正输出时，可以使用这个参数获取所需信息。

## 签名 {#signature}

```python
def parse_with_prompt(self, completion: str, prompt: PromptValue) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="completion"></span>`completion` | `str` | 是 | 语言模型的字符串输出。 |
| <span id="prompt"></span>`prompt` | `PromptValue` | 是 | 输入的 `PromptValue`。 |

## 返回值 {#returns}

`Any`

结构化输出。
