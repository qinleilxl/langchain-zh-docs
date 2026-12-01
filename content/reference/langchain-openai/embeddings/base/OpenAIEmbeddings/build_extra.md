---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/build_extra"
title: "build_extra"
kind: "method"
descriptionZh: "将传入但未在模型中单独声明的关键字参数收集到 `model_kwargs`。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.build_extra"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L347"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

将传入但未在模型中单独声明的关键字参数收集到 `model_kwargs`。


## 签名 {#signature}


~~~python
build_extra(
    cls,
    values: dict[str, Any],
) -> Any
~~~
