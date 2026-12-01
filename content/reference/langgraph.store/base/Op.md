---
source: https://reference.langchain.com/python/langgraph.store/base/Op
title: Op
kind: alias
descriptionZh: 存储批量操作的联合类型。
qualifiedName: langgraph.store.base.Op
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L537
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

存储批量操作的联合类型。

可执行的操作包括按键读取条目（[`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp)）、搜索条目（[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp)）、写入或删除条目（[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp)），以及列出命名空间（[`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp)）。`batch()` 和 `abatch()` 接收这些操作组成的可迭代对象。

## 定义 {#signature}

```python
Op = GetOp | SearchOp | PutOp | ListNamespacesOp
```
