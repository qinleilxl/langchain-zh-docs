---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/openai_api_version"
title: "openai_api_version"
kind: "attribute"
descriptionZh: "未显式提供 API 版本时，自动从环境变量 `OPENAI_API_VERSION` 读取。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.openai_api_version"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L508"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

未显式提供 API 版本时，自动从环境变量 `OPENAI_API_VERSION` 读取。


## 签名 {#signature}


~~~python
openai_api_version: str | None = Field(alias='api_version', default_factory=from_env('OPENAI_API_VERSION', default=None))
~~~
