---
source: https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda
title: EmbeddingsLambda
kind: class
descriptionZh: 将自定义嵌入函数包装成 LangChain 的 Embeddings 接口。
qualifiedName: langgraph.store.base.embed.EmbeddingsLambda
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L109
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将自定义嵌入函数包装成 LangChain 的 Embeddings 接口。

## 签名 {#signature}

```python
class EmbeddingsLambda(Embeddings)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    func: EmbeddingsFunc | AEmbeddingsFunc,
) -> None
```

同步函数可供同步和异步方法使用；异步函数只能供异步方法使用。同步方法在仅有异步函数时抛出异常。每个输入文本应映射到维数一致的向量。

## 参数 {#parameters}

- <span id="func"></span>`func`（`EmbeddingsFunc | AEmbeddingsFunc`）：将一组文本转成向量的同步或异步函数。同步函数可配合两类操作使用；异步函数只能配合异步操作使用。

## 属性 {#properties}

- `func`：包装的同步函数。
- `afunc`：包装的异步函数。

## 方法 {#methods}

- [`embed_documents()`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda/embed_documents)：为一组文本生成嵌入。
- [`embed_query()`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda/embed_query)：为一段查询文本生成嵌入。
- [`aembed_documents()`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda/aembed_documents)：异步为一组文本生成嵌入。
- [`aembed_query()`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda/aembed_query)：异步为一段查询文本生成嵌入。

## 示例 {#examples}

传入同步函数。

```python
def my_embed_fn(texts):
    # Return 2D embeddings for each text
    return [[0.1, 0.2] for _ in texts]

embeddings = EmbeddingsLambda(my_embed_fn)
result = embeddings.embed_query("hello")  # Returns [0.1, 0.2]
await embeddings.aembed_query("hello")  # Also returns [0.1, 0.2]
```

传入异步函数。

```python
async def my_async_fn(texts):
    return [[0.1, 0.2] for _ in texts]

embeddings = EmbeddingsLambda(my_async_fn)
await embeddings.aembed_query("hello")  # Returns [0.1, 0.2]
# Note: embed_query() would raise an error
```
