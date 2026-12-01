---
source: "https://reference.langchain.com/python/langchain-mistralai/chat_models/MistralAIRateLimitError"
title: "MistralAIRateLimitError"
kind: "class"
descriptionZh: "归类为 LangChain 模型错误的 Mistral AI 请求限流错误。"
status: "translated"
qualifiedName: "langchain_mistralai.chat_models.MistralAIRateLimitError"
version: "1.2.0"
since: "1.2"
sourceDate: "2026-11-17"
codeSource: "https://github.com/langchain-ai/langchain/blob/2529c2d1f2f98c7467e02ade9edcd21c80a9c34e/libs/partners/mistralai/langchain_mistralai/chat_models.py#L247"
licenseSource: "https://github.com/langchain-ai/langchain/blob/2529c2d1f2f98c7467e02ade9edcd21c80a9c34e/libs/partners/mistralai/LICENSE"
---

归类为 LangChain 模型错误的 Mistral AI 请求限流错误。

## 签名 {#signature}

~~~python
MistralAIRateLimitError()
~~~

## 继承 {#extends}

- `httpx.HTTPStatusError`
- [`ModelRateLimitError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError)

## 继承自 `ModelRateLimitError`

- <span id="inherited-ModelRateLimitError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError/is_retryable)

## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
