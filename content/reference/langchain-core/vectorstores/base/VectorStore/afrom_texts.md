---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/afrom_texts"
title: "afrom_texts"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.afrom_texts"
descriptionZh: "异步用文本和嵌入函数初始化并返回 `VectorStore`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L871"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步用文本和嵌入函数初始化并返回 `VectorStore`。

## 签名 {#signature}

```python
async def afrom_texts(
    cls,
    texts: list[str],
    embedding: Embeddings,
    metadatas: list[dict[str, Any]] | None = None,
    *,
    ids: list[str] | None = None,
    **kwargs: Any,
) -> Self:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="texts"></span>`texts` | `list[str]` | 是 | 要添加到 `VectorStore` 的文本。 |
| <span id="embedding"></span>`embedding` | `Embeddings` | 是 | 要使用的嵌入函数。 |
| <span id="metadatas"></span>`metadatas` | `list[dict[str, Any]] \| None` | 否 | 与文本关联的可选元数据列表。默认值：`None`。 |
| <span id="ids"></span>`ids` | `list[str] \| None` | 否 | 与文本关联的可选 ID 列表。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`Self`

用文本和嵌入函数初始化的 `VectorStore`。
