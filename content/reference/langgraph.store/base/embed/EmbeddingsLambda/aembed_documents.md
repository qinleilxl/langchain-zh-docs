---
source: https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda/aembed_documents
title: aembed_documents
kind: method
descriptionZh: 异步为一组文本生成嵌入向量。
qualifiedName: langgraph.store.base.embed.EmbeddingsLambda.aembed_documents
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L197
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步为一组文本生成嵌入向量。

如果没有提供异步函数，此方法会使用同步实现。

## 签名 {#signature}

```python
async aembed_documents(self, texts: list[str]) -> list[list[float]]
```

## 参数 {#parameters}

- <span id="texts"></span>`texts`（`list[str]`）：要生成向量的文本列表。

## 返回值 {#returns}

`list[list[float]]`：按输入顺序返回嵌入列表，每条向量由浮点数组成。
