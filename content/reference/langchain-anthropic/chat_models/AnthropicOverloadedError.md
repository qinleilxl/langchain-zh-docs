---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicOverloadedError"
title: "AnthropicOverloadedError"
kind: "class"
descriptionZh: "Anthropic 服务过载（HTTP 529），在 LangChain 中归类为模型 API 错误。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.AnthropicOverloadedError"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1249"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 服务过载（HTTP 529），在 LangChain 中归类为模型 API 错误。


## 签名 {#signature}


~~~python
AnthropicOverloadedError()
~~~


## 继承 {#extends}

- `anthropic.OverloadedError`
- `ModelAPIError`

## 继承自 `ModelAPIError`

- <span id="inherited-ModelAPIError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelAPIError/is_retryable)


## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
