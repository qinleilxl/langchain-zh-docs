---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/get_by_ids"
title: "get_by_ids"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.get_by_ids"
descriptionZh: "按 ID 获取文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L255"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按 ID 获取文档。

## 签名 {#signature}

```python
def get_by_ids(
    self,
    ids: Sequence[str],
    /,
) -> list[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="ids"></span>`ids` | `Sequence[str]` | 是 | 要获取的文档 ID。 |

## 返回值 {#returns}

`list[Document]`

`Document` 对象列表。

不存在的 ID 会被跳过。此实现按输入 ID 的顺序处理每一项；已存在的重复 ID 也会重复返回。
