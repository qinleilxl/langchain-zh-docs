---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/request_timeout"
title: "request_timeout"
kind: "attribute"
descriptionZh: "发送给 OpenAI 补全接口的请求超时设置。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.request_timeout"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L888"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

发送给 OpenAI 补全接口的请求超时设置。

可以使用浮点数、`httpx.Timeout` 或 `None`。


## 签名 {#signature}


~~~python
request_timeout: float | tuple[float, float] | Any | None = Field(default=None, alias='timeout')
~~~
