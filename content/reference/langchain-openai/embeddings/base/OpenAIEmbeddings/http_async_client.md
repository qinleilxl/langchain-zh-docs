---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/http_async_client"
title: "http_async_client"
kind: "attribute"
descriptionZh: "可选的 `httpx.AsyncClient`。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.http_async_client"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L327"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

可选的 `httpx.AsyncClient`。

仅用于异步调用。如果同步调用也要使用自定义客户端，需要另行指定 `http_client`。


## 签名 {#signature}


~~~python
http_async_client: Any | None = None
~~~
