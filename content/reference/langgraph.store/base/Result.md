---
source: https://reference.langchain.com/python/langgraph.store/base/Result
title: Result
kind: alias
descriptionZh: 存储批量操作中单个操作的结果类型。
qualifiedName: langgraph.store.base.Result
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L538
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

存储批量操作中单个操作的结果类型。

根据操作类型，结果可以是 [`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)、条目列表、[`SearchItem`](https://reference.langchain.com/python/langgraph.store/base/SearchItem) 列表、命名空间路径列表，或 `None`。例如，按键读取时可返回单个条目或 `None`，而列出命名空间时返回由字符串元组构成的列表。批量执行返回的是每个操作的结果所组成的列表，顺序与传入操作一致。

## 定义 {#signature}

```python
Result = Item | list[Item] | list[SearchItem] | list[tuple[str, ...]] | None
```
