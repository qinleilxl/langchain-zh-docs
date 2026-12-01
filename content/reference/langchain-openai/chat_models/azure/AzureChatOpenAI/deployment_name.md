---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/deployment_name"
title: "deployment_name"
kind: "attribute"
descriptionZh: "模型部署名称。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.deployment_name"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L500"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

模型部署名称。

如果指定，会在客户端的基础 URL 中加入 `/deployments/{azure_deployment}`。


### 说明

这样便无法访问不属于该部署的端点。


## 签名 {#signature}


~~~python
deployment_name: str | None = Field(default=None, alias='azure_deployment')
~~~
