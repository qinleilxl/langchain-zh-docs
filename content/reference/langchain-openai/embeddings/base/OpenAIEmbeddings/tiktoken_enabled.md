---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/tiktoken_enabled"
title: "tiktoken_enabled"
kind: "attribute"
descriptionZh: "设为 `False` 后，改用 Hugging Face `transformers` 分词。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.tiktoken_enabled"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L275"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

设为 `False` 后，改用 Hugging Face `transformers` 分词。

使用 OpenRouter、Ollama 或 vLLM 等非 OpenAI 提供方时，可以考虑改设 `check_embedding_ctx_length=False`，从而完全跳过分词。


## 签名 {#signature}


~~~python
tiktoken_enabled: bool = True
~~~
