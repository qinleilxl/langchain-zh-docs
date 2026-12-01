---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/model_version"
title: "model_version"
kind: "attribute"
descriptionZh: "模型版本，例如 `'gpt-3.5-0125'` 对应的 `'0125'`。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.model_version"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L545"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

模型版本，例如 `'gpt-3.5-0125'` 对应的 `'0125'`。

Azure OpenAI 默认不随响应返回模型版本。如需在下游使用此信息，例如计算费用，需要手动指定。

指定后，版本会追加到响应中的模型名。填写正确的版本可帮助准确计算费用。此字段不会校验版本，请确认填写无误。


## 签名 {#signature}


~~~python
model_version: str = ''
~~~
