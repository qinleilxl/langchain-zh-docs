---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/iter/batch_iterate"
title: "batch_iterate"
qualifiedName: "langchain_core.utils.iter.batch_iterate"
descriptionZh: "将同步可迭代对象分成若干批次。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/iter.py#L206"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将同步可迭代对象分成若干批次。

## 签名 {#signature}

~~~python
batch_iterate(size: int | None, iterable: Iterable[T]) -> Iterator[list[T]]
~~~

## 参数 {#parameters}

- <span id="size"></span>`size`（`int | None`）：批次大小。传入 `None` 时，将全部元素收集为一个批次。
- <span id="iterable"></span>`iterable`（`Iterable[T]`）：要分批的同步可迭代对象。

## 返回值 {#returns}

`Iterator[list[T]]`：按原顺序逐批生成元素列表。最后一批可以比指定大小短；空输入不产生批次。

## 异常 {#raises}

指定非正数大小会抛出 `ValueError`。
