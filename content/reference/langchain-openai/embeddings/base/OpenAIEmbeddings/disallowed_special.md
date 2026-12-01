---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/disallowed_special"
title: "disallowed_special"
kind: "attribute"
descriptionZh: "传给 tiktoken 的特殊词元禁止列表，可用集合、序列或 `'all'` 指定不允许的词元。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.disallowed_special"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L257"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

传给 tiktoken 的特殊词元禁止列表，可用集合、序列或 `'all'` 指定不允许的词元。


## 签名 {#signature}


~~~python
disallowed_special: Literal['all'] | set[str] | Sequence[str] | None = None
~~~
