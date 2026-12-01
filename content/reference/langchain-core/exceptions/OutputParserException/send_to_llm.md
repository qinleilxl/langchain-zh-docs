---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException/send_to_llm"
title: "send_to_llm"
qualifiedName: "langchain_core.exceptions.OutputParserException.send_to_llm"
descriptionZh: "标记是否应把解析错误说明和原始输出反馈给智能体使用的模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L70"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

标记是否应把解析错误说明和原始输出反馈给智能体使用的模型。

默认值为 `False`。为 `True` 时，构造器要求 `observation` 和 `llm_output` 均不为 `None`；仅创建异常不会主动联系模型。

## 签名 {#signature}

~~~python
send_to_llm: bool
~~~
