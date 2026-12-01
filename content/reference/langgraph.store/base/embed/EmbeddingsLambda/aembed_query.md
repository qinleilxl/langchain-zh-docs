---
source: https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda/aembed_query
title: aembed_query
kind: method
descriptionZh: 异步为一段文本生成嵌入向量。
qualifiedName: langgraph.store.base.embed.EmbeddingsLambda.aembed_query
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L214
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步为一段文本生成嵌入向量。

相当于把该文本作为唯一元素传给 `aembed_documents()`，然后取第一个结果。

## 签名 {#signature}

```python
async aembed_query(self, text: str) -> list[float]
```

## 参数 {#parameters}

- <span id="text"></span>`text`（`str`）：要生成向量的一段文本。

## 返回值 {#returns}

`list[float]`：返回一个由浮点数组成的向量。
