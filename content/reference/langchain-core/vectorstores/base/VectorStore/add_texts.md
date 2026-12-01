---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/add_texts"
title: "add_texts"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.add_texts"
descriptionZh: "将新文本转换为嵌入向量，并添加到 `VectorStore`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将新文本转换为嵌入向量，并添加到 `VectorStore`。

## 签名 {#signature}

```python
def add_texts(
    self,
    texts: Iterable[str],
    metadatas: list[dict[str, Any]] | None = None,
    *,
    ids: list[str] | None = None,
    **kwargs: Any,
) -> list[str]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="texts"></span>`texts` | `Iterable[str]` | 是 | 要添加到 `VectorStore` 的字符串可迭代对象。 |
| <span id="metadatas"></span>`metadatas` | `list[dict[str, Any]] \| None` | 否 | 与文本关联的可选元数据列表。默认值：`None`。 |
| <span id="ids"></span>`ids` | `list[str] \| None` | 否 | 与文本关联的可选 ID 列表。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 特定于 `VectorStore` 实现的参数。可以通过其中的 `ids` 传入与文本关联的 ID 列表。 |

## 返回值 {#returns}

`list[str]`

将文本添加到 `VectorStore` 后得到的 ID 列表。

## 异常 {#raises}

- `ValueError`：当元数据条数与文本条数不一致时抛出。
- `ValueError`：当 ID 数量与文本条数不一致时抛出。
