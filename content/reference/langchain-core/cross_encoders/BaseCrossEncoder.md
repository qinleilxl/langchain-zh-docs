---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/cross_encoders/BaseCrossEncoder"
title: "BaseCrossEncoder"
qualifiedName: "langchain_core.cross_encoders.BaseCrossEncoder"
descriptionZh: "交叉编码器（cross-encoder）模型的抽象接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/cross_encoders.py#L6"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

交叉编码器（cross-encoder）模型的抽象接口。

## 签名 {#signature}

~~~python
BaseCrossEncoder()
~~~

继承自 `ABC`。实现类通过 [`score`](https://reference.langchain.com/python/langchain-core/cross_encoders/BaseCrossEncoder/score) 接收成对的文本，并返回每对文本的相似度分数。
