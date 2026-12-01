---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/http_client"
title: "http_client"
kind: "attribute"
descriptionZh: "可选的 `httpx.Client`。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.http_client"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L320"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

可选的 `httpx.Client`。

仅用于同步调用。如果异步调用也要使用自定义客户端，需要另行指定 `http_async_client`。


## 签名 {#signature}


~~~python
http_client: Any | None = None
~~~
