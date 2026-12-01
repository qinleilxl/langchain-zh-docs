---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/copy
title: copy
kind: method
descriptionZh: 复制节点，并用指定字段覆盖副本的配置。
qualifiedName: langgraph.pregel._read.PregelNode.copy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L201
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

复制节点，并用指定字段覆盖副本的配置。

## 签名 {#signature}

```python
def copy(self, update: dict[str, Any]) -> PregelNode: ...
```

## 参数 {#parameters}

- `update`：要替换的构造字段和值。

## 返回值 {#returns}

新的 `PregelNode`；原节点不变。

## 说明 {#notes}

会丢弃已缓存的 `flat_writers`、`node` 和 `input_cache_key`，由副本按需计算。
