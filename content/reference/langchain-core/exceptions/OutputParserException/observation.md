---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException/observation"
title: "observation"
qualifiedName: "langchain_core.exceptions.OutputParserException.observation"
descriptionZh: "可反馈给模型的解析错误说明。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L68"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

可反馈给模型的解析错误说明。

默认值为 `None`。启用 `send_to_llm` 时，须同时提供此字段和 `llm_output`。

## 签名 {#signature}

~~~python
observation: str | None
~~~
