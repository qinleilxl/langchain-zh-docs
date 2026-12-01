---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIContextOverflowError"
title: "OpenAIContextOverflowError"
kind: "class"
descriptionZh: "输入超过 OpenAI 的上下文上限时引发的 `BadRequestError`。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.OpenAIContextOverflowError"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L642"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

输入超过 OpenAI 的上下文上限时引发的 `BadRequestError`。


## 签名 {#signature}


~~~python
OpenAIContextOverflowError()
~~~


## 继承 {#extends}

- `openai.BadRequestError`
- `ContextOverflowError`

## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
