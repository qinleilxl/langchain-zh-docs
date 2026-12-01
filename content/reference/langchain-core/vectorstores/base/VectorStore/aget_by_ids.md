---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/aget_by_ids"
title: "aget_by_ids"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.aget_by_ids"
descriptionZh: "按 ID 异步获取文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L149"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按 ID 异步获取文档。

返回文档的 ID 字段应为该文档在向量存储中的 ID。

如果部分 ID 不存在或出现重复，返回的文档数可能少于请求数。

不要假定返回文档的顺序与输入 ID 的顺序一致。请通过返回文档的 ID 字段进行匹配。

即使某些 ID 找不到对应文档，此方法也**不应**抛出异常。

## 签名 {#signature}

```python
async def aget_by_ids(
    self,
    ids: Sequence[str],
    /,
) -> list[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="ids"></span>`ids` | `Sequence[str]` | 是 | 要检索的 ID 列表。 |

## 返回值 {#returns}

`list[Document]`

`Document` 对象列表。
