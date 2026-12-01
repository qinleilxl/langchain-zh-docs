---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIRateLimitError"
title: "OpenAIRateLimitError"
kind: "class"
descriptionZh: "归类为 LangChain 模型错误的 OpenAI 请求限流错误。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.OpenAIRateLimitError"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L668"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

归类为 LangChain 模型错误的 OpenAI 请求限流错误。


## 签名 {#signature}


~~~python
OpenAIRateLimitError()
~~~


## 继承 {#extends}

- `openai.RateLimitError`
- `ModelRateLimitError`

## 继承自 `ModelRateLimitError`

- <span id="inherited-ModelRateLimitError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError/is_retryable)


## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
