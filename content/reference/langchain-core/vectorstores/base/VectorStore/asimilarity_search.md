---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search"
title: "asimilarity_search"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.asimilarity_search"
descriptionZh: "异步返回与查询最相似的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L607"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步返回与查询最相似的文档。

## 签名 {#signature}

```python
async def asimilarity_search(
    self,
    query: str,
    k: int = 4,
    **kwargs: Any,
) -> list[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="query"></span>`query` | `str` | 是 | 输入文本。 |
| <span id="k"></span>`k` | `int` | 否 | 要返回的 `Document` 对象数量。默认值：`4`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给搜索方法的参数。 |

## 返回值 {#returns}

`list[Document]`

与查询最相似的 `Document` 对象列表。
