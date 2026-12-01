---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_endpoint"
title: "azure_endpoint"
kind: "attribute"
descriptionZh: "包含资源名称的 Azure 端点。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.azure.AzureOpenAIEmbeddings.azure_endpoint"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/azure.py#L97"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

包含资源名称的 Azure 端点。

未显式提供时，自动从环境变量 `AZURE_OPENAI_ENDPOINT` 读取。

例如：`https://example-resource.azure.openai.com/`。


## 签名 {#signature}


~~~python
azure_endpoint: str | None = Field(default_factory=from_env('AZURE_OPENAI_ENDPOINT', default=None))
~~~
