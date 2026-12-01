---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_responses_api"
title: "use_responses_api"
kind: "attribute"
descriptionZh: "是否改用 Responses API，而不是聊天补全 API。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.use_responses_api"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L1278"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

是否改用 Responses API，而不是聊天补全 API。

未显式指定时，如果实例配置要求使用 Responses API，则此选项设为 `True`。


### 自 `langchain-openai` 0.3.9 起提供。


## 签名 {#signature}


~~~python
use_responses_api: bool | None = None
~~~
