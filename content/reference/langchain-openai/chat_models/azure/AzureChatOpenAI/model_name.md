---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/model_name"
title: "model_name"
kind: "attribute"
descriptionZh: "已部署的 OpenAI 模型名称。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.model_name"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L568"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

已部署的 OpenAI 模型名称。

它与 Azure 用户设定的部署名称不同，用于追踪和词元计数。


### 注意

此参数不会影响模型生成的结果。


## 签名 {#signature}


~~~python
model_name: str | None = Field(default=None, alias='model')
~~~
