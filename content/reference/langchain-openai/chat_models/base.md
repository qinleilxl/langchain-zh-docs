---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base"
title: "base"
kind: "module"
descriptionZh: "OpenAI 聊天模型的 LangChain 封装。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

OpenAI 聊天模型的 LangChain 封装。


### 适用的 API 范围

`ChatOpenAI` 仅遵循[官方 OpenAI API 规范](https://github.com/openai/openai-openapi)，不会提取或保留第三方提供方添加的非标准响应字段，如 `reasoning_content` 和 `reasoning_details`。如果 `base_url` 指向 OpenRouter、vLLM 或 DeepSeek 等提供方，请使用相应的 LangChain 集成，例如 `ChatDeepSeek` 或 `ChatOpenRouter`。


## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-openai/chat_models/base/logger)
- <span id="member-global_ssl_context-1"></span>[`global_ssl_context`](https://reference.langchain.com/python/langchain-openai/chat_models/base/global_ssl_context)
- <span id="member-WellKnownTools-2"></span>[`WellKnownTools`](https://reference.langchain.com/python/langchain-openai/chat_models/base/WellKnownTools)

## 类

- <span id="member-OpenAIContextOverflowError-0"></span>[`OpenAIContextOverflowError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIContextOverflowError)
- <span id="member-OpenAIAPIContextOverflowError-1"></span>[`OpenAIAPIContextOverflowError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIAPIContextOverflowError)
- <span id="member-OpenAIAuthenticationError-2"></span>[`OpenAIAuthenticationError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIAuthenticationError)
- <span id="member-OpenAIPermissionDeniedError-3"></span>[`OpenAIPermissionDeniedError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIPermissionDeniedError)
- <span id="member-OpenAIInvalidRequestError-4"></span>[`OpenAIInvalidRequestError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIInvalidRequestError)
- <span id="member-OpenAIModelNotFoundError-5"></span>[`OpenAIModelNotFoundError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIModelNotFoundError)
- <span id="member-OpenAIRateLimitError-6"></span>[`OpenAIRateLimitError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIRateLimitError)
- <span id="member-OpenAIAPIError-7"></span>[`OpenAIAPIError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIAPIError)
- <span id="member-OpenAIConnectionError-8"></span>[`OpenAIConnectionError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIConnectionError)
- <span id="member-OpenAITimeoutError-9"></span>[`OpenAITimeoutError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAITimeoutError)
- <span id="member-BaseChatOpenAI-10"></span>[`BaseChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI)
- <span id="member-ChatOpenAI-11"></span>[`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI)
- <span id="member-OpenAIRefusalError-12"></span>[`OpenAIRefusalError`](https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIRefusalError)
