---
source: https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/batch
title: batch
kind: method
descriptionZh: 把一批操作调度到存储的事件循环，并同步等待结果。
qualifiedName: langgraph.store.base.batch.AsyncBatchedBaseStore.batch
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L195
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

把一批操作调度到存储的事件循环，并同步等待结果。

不可从存储自身的事件循环中调用此同步方法。请在同一个事件循环中使用对应的异步方法。

参数含义见 [`BaseStore.batch()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/batch)。

## 签名 {#signature}

```python
batch(self, ops: Iterable[Op]) -> list[Result]
```

## 参数 {#parameters}

- `ops`（`Iterable[Op]`）：要执行的存储操作，可传入任意可迭代序列。

## 返回值 {#returns}

`list[Result]`：返回与输入操作一一对应的结果列表。
