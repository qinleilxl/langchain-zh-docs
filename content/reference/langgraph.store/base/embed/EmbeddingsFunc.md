---
source: https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsFunc
title: EmbeddingsFunc
kind: type
descriptionZh: 同步嵌入函数的类型。
qualifiedName: langgraph.store.base.embed.EmbeddingsFunc
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L19
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

同步嵌入函数的类型。

接收字符串序列并返回向量列表。每个向量是浮点数列表，所有输入的向量维数应一致。

## 签名 {#signature}

```python
EmbeddingsFunc = Callable[[Sequence[str]], list[list[float]]]
```
