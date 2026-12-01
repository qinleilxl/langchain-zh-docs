---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException/llm_output"
title: "llm_output"
qualifiedName: "langchain_core.exceptions.OutputParserException.llm_output"
descriptionZh: "引发解析错误的原始模型输出文本。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L69"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

引发解析错误的原始模型输出文本。

默认值为 `None`。与 `observation` 一起反馈时，模型可根据原始文本和错误说明尝试修正格式。

## 签名 {#signature}

~~~python
llm_output: str | None
~~~
