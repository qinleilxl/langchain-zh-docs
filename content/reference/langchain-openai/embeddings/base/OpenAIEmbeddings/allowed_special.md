---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/allowed_special"
title: "allowed_special"
kind: "attribute"
descriptionZh: "传给 tiktoken 的特殊词元允许列表。可用集合指定允许的词元，或用 `'all'` 允许全部特殊词元。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.allowed_special"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L255"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

传给 tiktoken 的特殊词元允许列表。可用集合指定允许的词元，或用 `'all'` 允许全部特殊词元。


## 签名 {#signature}


~~~python
allowed_special: Literal['all'] | set[str] | None = None
~~~
