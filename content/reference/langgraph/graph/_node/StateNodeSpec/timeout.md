---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/timeout
title: timeout
kind: attribute
descriptionZh: 指定节点单次执行尝试的超时策略。
qualifiedName: langgraph.graph._node.StateNodeSpec.timeout
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L101
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

适用于节点每次执行尝试的超时策略。`None` 表示此节点规格没有指定超时策略。

## 定义 {#signature}

```python
timeout: TimeoutPolicy | None = None
```
