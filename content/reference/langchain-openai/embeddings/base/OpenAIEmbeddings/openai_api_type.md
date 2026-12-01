---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_type"
title: "openai_api_type"
kind: "attribute"
descriptionZh: "API 类型配置，对应环境变量 `OPENAI_API_TYPE`，未设置时默认值为 `None`。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.openai_api_type"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L222"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

API 类型配置，对应环境变量 `OPENAI_API_TYPE`，未设置时默认值为 `None`。


## 签名 {#signature}


~~~python
openai_api_type: str | None = Field(default_factory=from_env('OPENAI_API_TYPE', default=None))
~~~
