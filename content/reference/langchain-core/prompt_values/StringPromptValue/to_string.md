---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/to_string"
title: "to_string"
qualifiedName: "langchain_core.prompt_values.StringPromptValue.to_string"
descriptionZh: "以字符串形式返回提示。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L71"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以字符串形式返回提示。

直接返回 `text` 字段，不更改内容。

## 签名 {#signature}

~~~python
def to_string(self) -> str:
~~~

## 返回值 {#returns}

`str`：提示的原始文本。
