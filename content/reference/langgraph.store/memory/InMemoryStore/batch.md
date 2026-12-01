---
source: https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore/batch
title: batch
kind: method
descriptionZh: 同步执行一批内存存储操作。
qualifiedName: langgraph.store.memory.InMemoryStore.batch
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/memory/__init__.py#L206
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

同步执行一批内存存储操作。

如果存在向量搜索或待索引的内容，同步生成嵌入。应用待写入的数据后，返回与输入操作一一对应的结果列表。通常应通过 `put()`、`search()`、`get()` 等便捷方法操作。

## 签名 {#signature}

```python
batch(self, ops: Iterable[Op]) -> list[Result]
```

## 参数 {#parameters}

- `ops`（`Iterable[Op]`）：要执行的存储操作，可传入任意可迭代序列。

## 返回值 {#returns}

`list[Result]`：返回与输入操作一一对应的结果列表。
