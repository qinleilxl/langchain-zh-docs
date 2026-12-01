---
source: https://reference.langchain.com/python/langgraph.store/base/SearchItem/dict
title: dict
kind: method
descriptionZh: 将搜索结果转换为字典。
qualifiedName: langgraph.store.base.SearchItem.dict
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L151
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`SearchItem`](https://reference.langchain.com/python/langgraph.store/base/SearchItem#member-dict-0)。

## 签名 {#signature}

```python
dict(
    self,
) -> dict
```

## 返回值 {#description}

将搜索结果转换为字典。在 [`Item.dict()`](https://reference.langchain.com/python/langgraph.store/base/Item/dict) 的结果中添加 `score` 键，值为搜索分数或 `None`。
