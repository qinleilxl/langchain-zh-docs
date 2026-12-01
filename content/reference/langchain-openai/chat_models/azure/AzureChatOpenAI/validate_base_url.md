---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/validate_base_url"
title: "validate_base_url"
kind: "attribute"
descriptionZh: "传入旧参数 `openai_api_base` 时，尝试判断该值是 `base_url` 还是 `azure_endpoint`，再相应调整客户端参数。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.validate_base_url"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L563"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

传入旧参数 `openai_api_base` 时，尝试判断该值是 `base_url` 还是 `azure_endpoint`，再相应调整客户端参数。


## 签名 {#signature}


~~~python
validate_base_url: bool = True
~~~
