---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/client"
title: "client"
kind: "attribute"
descriptionZh: "供同步嵌入方法调用的客户端。默认值为 `None`，不会写入模型的序列化输出。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.client"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L182"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

供同步嵌入方法调用的客户端。默认值为 `None`，不会写入模型的序列化输出。


## 签名 {#signature}


~~~python
client: Any = Field(default=None, exclude=True)
~~~
