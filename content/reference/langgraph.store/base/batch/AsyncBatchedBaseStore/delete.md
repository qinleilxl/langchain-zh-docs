---
source: https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/delete
title: delete
kind: method
descriptionZh: 把删除条目的操作调度到存储的事件循环，并同步等待执行完成。
qualifiedName: langgraph.store.base.batch.AsyncBatchedBaseStore.delete
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L257
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

把删除条目的操作调度到存储的事件循环，并同步等待执行完成。

不可从存储自身的事件循环中调用此同步方法。请在同一个事件循环中使用对应的异步方法。

参数含义见 [`BaseStore.delete()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/delete)。

## 签名 {#signature}

```python
delete(
    self,
    namespace: tuple[str, ...],
    key: str,
) -> None
```

## 参数 {#parameters}

- `namespace`（`tuple[str, ...]`）：此条目的分层命名空间，由字符串元组表示，例如 `("documents", "user123")`。
- `key`（`str`）：命名空间内的唯一标识，与命名空间共同确定条目的完整访问路径。

## 返回值 {#returns}

`None`：不返回值。
