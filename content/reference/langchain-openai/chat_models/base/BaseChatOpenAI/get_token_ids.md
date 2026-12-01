---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_token_ids"
title: "get_token_ids"
kind: "method"
descriptionZh: "使用 tiktoken 对文本分词并返回词元 ID。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.get_token_ids"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L2399"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

使用 tiktoken 对文本分词并返回词元 ID。


## 签名 {#signature}


~~~python
get_token_ids(
    self,
    text: str,
) -> list[int]
~~~
