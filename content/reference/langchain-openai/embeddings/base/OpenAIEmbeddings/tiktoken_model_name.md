---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/tiktoken_model_name"
title: "tiktoken_model_name"
kind: "attribute"
descriptionZh: "使用此类时传给 tiktoken 的模型名。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.tiktoken_model_name"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L283"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

使用此类时传给 tiktoken 的模型名。

tiktoken 会计算文档的词元数，以免超过上限。

此项为 `None` 时，默认使用嵌入模型名。Azure 嵌入或其他提供 OpenAI 兼容 API 的模型，其模型名可能不被 tiktoken 支持。可在此指定一个 tiktoken 识别的模型名，以避免分词时报错。


## 签名 {#signature}


~~~python
tiktoken_model_name: str | None = None
~~~
