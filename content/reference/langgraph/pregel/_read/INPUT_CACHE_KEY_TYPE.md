---
source: https://reference.langchain.com/python/langgraph/pregel/_read/INPUT_CACHE_KEY_TYPE
title: INPUT_CACHE_KEY_TYPE
kind: alias
descriptionZh: 用于复用节点输入的缓存键类型。
qualifiedName: langgraph.pregel._read.INPUT_CACHE_KEY_TYPE
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L22
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

用于复用节点输入的缓存键类型。

## 签名 {#signature}

```python
INPUT_CACHE_KEY_TYPE = tuple[Callable[..., Any], tuple[str, ...]]
```

## 说明 {#notes}

由输入转换函数和通道名元组组成。实际构造键时，未指定转换函数的节点会把 `None` 放在第一项。参见 [`input_cache_key`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/input_cache_key)。
