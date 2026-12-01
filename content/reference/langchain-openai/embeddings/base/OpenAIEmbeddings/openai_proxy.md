---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_proxy"
title: "openai_proxy"
kind: "attribute"
descriptionZh: "OpenAI 请求的代理设置。从环境变量 `OPENAI_PROXY` 读取，默认值为 `None`。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.openai_proxy"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L227"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

OpenAI 请求的代理设置。从环境变量 `OPENAI_PROXY` 读取，默认值为 `None`。


## 签名 {#signature}


~~~python
openai_proxy: str | None = Field(default_factory=from_env('OPENAI_PROXY', default=None))
~~~
