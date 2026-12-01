---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_ad_token_provider"
title: "azure_ad_token_provider"
kind: "attribute"
descriptionZh: "返回 Azure Active Directory 令牌的函数。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.azure.AzureOpenAIEmbeddings.azure_ad_token_provider"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/azure.py#L143"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

返回 Azure Active Directory 令牌的函数。

每次同步请求都会调用此函数；对于异步请求，只在未设置 `azure_ad_async_token_provider` 时调用。


## 签名 {#signature}


~~~python
azure_ad_token_provider: Callable[[], str] | None = None
~~~
