---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicRateLimitError"
title: "AnthropicRateLimitError"
kind: "class"
descriptionZh: "Anthropic 请求达到速率限制，在 LangChain 中归类为模型限流错误。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.AnthropicRateLimitError"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1241"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 请求达到速率限制，在 LangChain 中归类为模型限流错误。


## 签名 {#signature}


~~~python
AnthropicRateLimitError()
~~~


## 继承 {#extends}

- `anthropic.RateLimitError`
- `ModelRateLimitError`

## 继承自 `ModelRateLimitError`

- <span id="inherited-ModelRateLimitError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError/is_retryable)


## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
