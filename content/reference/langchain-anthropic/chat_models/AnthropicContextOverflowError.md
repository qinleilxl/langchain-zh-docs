---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicContextOverflowError"
title: "AnthropicContextOverflowError"
kind: "class"
descriptionZh: "输入超出 Anthropic 模型的上下文上限时引发的 BadRequestError。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.AnthropicContextOverflowError"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1217"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

输入超出 Anthropic 模型的上下文上限时引发的 `BadRequestError`。


## 签名 {#signature}


~~~python
AnthropicContextOverflowError()
~~~


## 继承 {#extends}

- `anthropic.BadRequestError`
- `ContextOverflowError`

## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
