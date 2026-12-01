---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_ad_token"
title: "azure_ad_token"
kind: "attribute"
descriptionZh: "Azure Active Directory 令牌。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.azure.AzureOpenAIEmbeddings.azure_ad_token"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/azure.py#L134"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

Azure Active Directory 令牌。

未显式提供时，自动从环境变量 `AZURE_OPENAI_AD_TOKEN` 读取。

[了解 Azure Active Directory（Microsoft Entra ID）](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id)。


## 签名 {#signature}


~~~python
azure_ad_token: SecretStr | None = Field(default_factory=secret_from_env('AZURE_OPENAI_AD_TOKEN', default=None))
~~~
