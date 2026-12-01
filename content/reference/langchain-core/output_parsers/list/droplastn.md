---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/list/droplastn"
title: "droplastn"
kind: "function"
descriptionZh: "丢弃迭代器的最后 `n` 个元素。"
qualifiedName: "langchain_core.output_parsers.list.droplastn"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/list.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

丢弃迭代器的最后 `n` 个元素。

## 签名 {#signature}

```python
def droplastn(iter: Iterator[T], n: int) -> Iterator[T]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="iter"></span>`iter` | `Iterator[T]` | 是 | 要丢弃末尾元素的迭代器。 |
| <span id="n"></span>`n` | `int` | 是 | 要丢弃的元素个数。 |

## 产出值 {#yields}

逐个返回原迭代器的元素，但不返回最后 `n` 个。
