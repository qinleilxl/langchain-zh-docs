---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/OpenAIRefusalError"
title: "OpenAIRefusalError"
kind: "class"
descriptionZh: "OpenAI 模型拒绝结构化输出请求时引发的错误。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.OpenAIRefusalError"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L4514"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

OpenAI 模型拒绝结构化输出请求时引发的错误。

使用 OpenAI Structured Outputs API 处理用户生成的输入时，模型有时会出于安全原因拒绝请求。如果响应因内容过滤而停止（`finish_reason="content_filter"`），也会引发同一错误。

此异常继承 `ModelRefusalError`，不依赖特定提供方的代码可以直接捕获该基类。

参见[关于拒绝响应的说明](https://platform.openai.com/docs/guides/structured-outputs/refusals)。


## 签名 {#signature}


~~~python
OpenAIRefusalError()
~~~


## 继承 {#extends}

- `ModelRefusalError`

## 继承自 `ModelRefusalError`

- <span id="inherited-ModelRefusalError-raw_message-0"></span>[`raw_message`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError/raw_message)
- <span id="inherited-ModelRefusalError-from_refusal-0"></span>[`from_refusal()`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError/from_refusal)


## 继承自 `ModelError`

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)
