---
source: https://reference.langchain.com/python/langgraph.store/base/embed/AEmbeddingsFunc
title: AEmbeddingsFunc
kind: type
descriptionZh: 异步嵌入函数的类型。
qualifiedName: langgraph.store.base.embed.AEmbeddingsFunc
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L27
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步嵌入函数的类型。

与 `EmbeddingsFunc` 类似，但其返回值可等待，等待完成后得到向量列表。

## 签名 {#signature}

```python
AEmbeddingsFunc = Callable[[Sequence[str]], Awaitable[list[list[float]]]]
```
