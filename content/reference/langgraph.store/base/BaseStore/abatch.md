---
source: https://reference.langchain.com/python/langgraph.store/base/BaseStore/abatch
title: abatch
kind: method
descriptionZh: 异步执行一批存储操作。
qualifiedName: langgraph.store.base.BaseStore.abatch
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L744
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步执行一批存储操作。

## 签名 {#signature}

```python
async abatch(self, ops: Iterable[Op]) -> list[Result]
```

## 参数 {#parameters}

- <span id="ops"></span>`ops`（`Iterable[Op]`）：要执行的存储操作，可传入任意可迭代序列。

## 返回值 {#returns}

`list[Result]`：返回结果列表，每个元素对应输入中的一项操作。
