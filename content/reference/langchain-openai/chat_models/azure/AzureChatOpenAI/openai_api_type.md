---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/openai_api_type"
title: "openai_api_type"
kind: "attribute"
descriptionZh: "为兼容 `openai<1.0.0` 保留的旧版 API 类型字段。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.openai_api_type"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L558"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

为兼容 `openai<1.0.0` 保留的旧版 API 类型字段。


## 签名 {#signature}


~~~python
openai_api_type: str | None = Field(default_factory=from_env('OPENAI_API_TYPE', default='azure'))
~~~
