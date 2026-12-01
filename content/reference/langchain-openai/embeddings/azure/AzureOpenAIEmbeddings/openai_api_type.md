---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/openai_api_type"
title: "openai_api_type"
kind: "attribute"
descriptionZh: "Azure 封装使用的 API 类型。从 `OPENAI_API_TYPE` 读取，默认值为 `'azure'`。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.azure.AzureOpenAIEmbeddings.openai_api_type"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/azure.py#L154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

Azure 封装使用的 API 类型。从 `OPENAI_API_TYPE` 读取，默认值为 `'azure'`。


## 签名 {#signature}


~~~python
openai_api_type: str | None = Field(default_factory=from_env('OPENAI_API_TYPE', default='azure'))
~~~
