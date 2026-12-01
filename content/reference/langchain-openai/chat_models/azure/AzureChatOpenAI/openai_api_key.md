---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/openai_api_key"
title: "openai_api_key"
kind: "attribute"
descriptionZh: "未显式提供 Azure OpenAI API 密钥时，自动从环境变量 `AZURE_OPENAI_API_KEY` 读取。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.openai_api_key"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L516"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

未显式提供 Azure OpenAI API 密钥时，自动从环境变量 `AZURE_OPENAI_API_KEY` 读取。


## 签名 {#signature}


~~~python
openai_api_key: SecretStr | None = Field(alias='api_key', default_factory=secret_from_env(['AZURE_OPENAI_API_KEY', 'OPENAI_API_KEY'], default=None))
~~~
