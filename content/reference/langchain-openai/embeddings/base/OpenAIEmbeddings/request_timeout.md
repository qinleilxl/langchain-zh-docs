---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/request_timeout"
title: "request_timeout"
kind: "attribute"
descriptionZh: "发送到 OpenAI API 的请求超时设置。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.request_timeout"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L265"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

发送到 OpenAI API 的请求超时设置。

支持浮点数、`httpx.Timeout` 或 `None`。


## 签名 {#signature}


~~~python
request_timeout: float | tuple[float, float] | Any | None = Field(default=None, alias='timeout')
~~~
