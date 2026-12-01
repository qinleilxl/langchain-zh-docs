---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/check_embedding_ctx_length"
title: "check_embedding_ctx_length"
kind: "attribute"
descriptionZh: "控制是否检查输入的词元数，并自动拆分超过 `embedding_ctx_length` 的文本。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.check_embedding_ctx_length"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L334"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

控制是否检查输入的词元数，并自动拆分超过 `embedding_ctx_length` 的文本。

设为 `False` 时，不做分词，直接把原始字符串发给 API。使用 OpenRouter、Ollama 或 vLLM 等非 OpenAI 提供方时，这一设置可能有用。


## 签名 {#signature}


~~~python
check_embedding_ctx_length: bool = True
~~~
