---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_kwargs"
title: "model_kwargs"
kind: "attribute"
descriptionZh: "保存 `create` 调用接受、但未在此封装中单独声明的模型参数。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.model_kwargs"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L811"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

保存 `create` 调用接受、但未在此封装中单独声明的模型参数。


## 签名 {#signature}


~~~python
model_kwargs: dict[str, Any] = Field(default_factory=dict)
~~~
