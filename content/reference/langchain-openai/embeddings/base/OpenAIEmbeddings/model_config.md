---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model_config"
title: "model_config"
kind: "attribute"
descriptionZh: "该 Pydantic 模型的配置：禁止未声明的字段、允许按字段名传值，并清空受保护的命名空间列表。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.model_config"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L343"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

该 Pydantic 模型的配置：禁止未声明的字段、允许按字段名传值，并清空受保护的命名空间列表。


## 签名 {#signature}


~~~python
model_config = ConfigDict(extra='forbid', populate_by_name=True, protected_namespaces=())
~~~
