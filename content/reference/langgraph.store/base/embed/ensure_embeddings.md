---
source: https://reference.langchain.com/python/langgraph.store/base/embed/ensure_embeddings
title: ensure_embeddings
kind: function
descriptionZh: 将嵌入实现转换为符合 LangChain Embeddings 接口的对象。
qualifiedName: langgraph.store.base.embed.ensure_embeddings
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L34
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将嵌入实现转换为符合 LangChain Embeddings 接口的对象。

## 签名 {#signature}

```python
ensure_embeddings(
    embed: Embeddings | EmbeddingsFunc | AEmbeddingsFunc | str | None,
) -> Embeddings
```

可传入已实现该接口的对象，或包装同步或异步函数。已有的 `Embeddings` 实例会原样返回。异步函数只能用于异步调用；同步方法会抛出异常。

## 参数 {#parameters}

- <span id="embed"></span>`embed`（`Embeddings | EmbeddingsFunc | AEmbeddingsFunc | str | None`）：已有的 `Embeddings` 对象、同步或异步嵌入函数，或 `provider:model` 格式标识。类型中允许 `None`，但实际传入会抛出 `ValueError`。同步函数可配合两类操作使用；异步函数仅可用于异步操作。

## 示例 {#examples}

包装同步嵌入函数。

```python
def my_embed_fn(texts):
    return [[0.1, 0.2] for _ in texts]

embeddings = ensure_embeddings(my_embed_fn)
result = embeddings.embed_query("hello")  # Returns [0.1, 0.2]
```

包装异步嵌入函数。

```python
async def my_async_fn(texts):
    return [[0.1, 0.2] for _ in texts]

embeddings = ensure_embeddings(my_async_fn)
result = await embeddings.aembed_query("hello")  # Returns [0.1, 0.2]
```

通过提供商和模型标识初始化嵌入实现。

```python
# Requires langchain>=0.3.9 and langgraph-checkpoint>=2.0.11
embeddings = ensure_embeddings("openai:text-embedding-3-small")
result = embeddings.embed_query("hello")
```

## 返回值 {#returns}

`Embeddings`：返回符合 `Embeddings` 接口的对象。传入 `None` 或无法装载指定提供商时，抛出 `ValueError`。
