---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/delete"
title: "delete"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.delete"
descriptionZh: "按向量 ID 或其他条件删除。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L109"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按向量 ID 或其他条件删除。

## 签名 {#signature}

```python
def delete(
    self,
    ids: list[str] | None = None,
    **kwargs: Any,
) -> bool | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="ids"></span>`ids` | `list[str] \| None` | 否 | 要删除的 ID 列表。若为 `None`，则删除全部。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 子类可能用到的其他关键字参数。 |

## 返回值 {#returns}

`bool | None`

删除成功时返回 `True`，失败时返回 `False`；未实现时返回 `None`。
