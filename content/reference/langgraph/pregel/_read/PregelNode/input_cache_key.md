---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/input_cache_key
title: input_cache_key
kind: property
descriptionZh: 用于缓存节点输入的键，由输入转换函数和通道名元组组成。运行时借此避免重复计算相同的输入；它与节点执行结果的缓存策略不同。
qualifiedName: langgraph.pregel._read.PregelNode.input_cache_key
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L242
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

用于缓存节点输入的键，由输入转换函数和通道名元组组成。运行时借此避免重复计算相同的输入；它与节点执行结果的缓存策略不同。

## 签名 {#signature}

```python
input_cache_key: INPUT_CACHE_KEY_TYPE
```
