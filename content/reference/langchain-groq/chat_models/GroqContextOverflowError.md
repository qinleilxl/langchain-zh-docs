---
source: "https://reference.langchain.com/python/langchain-groq/chat_models/GroqContextOverflowError"
title: "GroqContextOverflowError"
kind: "class"
descriptionZh: "输入超出 Groq 模型的上下文上限时抛出的 BadRequestError。"
status: "translated"
qualifiedName: "langchain_groq.chat_models.GroqContextOverflowError"
version: "1.2.0"
since: "1.2"
sourceDate: "2026-11-17"
codeSource: "https://github.com/langchain-ai/langchain/blob/3a3c2b3172fa6f3b32373481b8a37a6277e08f2b/libs/partners/groq/langchain_groq/chat_models.py#L93"
licenseSource: "https://github.com/langchain-ai/langchain/blob/3a3c2b3172fa6f3b32373481b8a37a6277e08f2b/libs/partners/groq/LICENSE"
---

输入超出 Groq 模型的上下文上限时抛出的 `BadRequestError`。

## 签名 {#signature}

~~~python
GroqContextOverflowError()
~~~

## 继承 {#extends}

- `groq.BadRequestError`
- [`ContextOverflowError`](https://reference.langchain.com/python/langchain-core/exceptions/ContextOverflowError)

## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
