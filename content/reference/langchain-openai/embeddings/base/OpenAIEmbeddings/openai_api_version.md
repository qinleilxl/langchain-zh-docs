---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_version"
title: "openai_api_version"
kind: "attribute"
descriptionZh: "使用的 OpenAI API 版本。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.openai_api_version"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L198"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

使用的 OpenAI API 版本。

未显式提供时，自动从环境变量 `OPENAI_API_VERSION` 读取。


## 签名 {#signature}


~~~python
openai_api_version: str | None = Field(default_factory=from_env('OPENAI_API_VERSION', default=None), alias='api_version')
~~~
