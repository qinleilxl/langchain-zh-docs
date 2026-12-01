---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/retry_policy
title: retry_policy
kind: attribute
descriptionZh: 节点失败后使用的重试策略。
qualifiedName: langgraph.graph._node.StateNodeSpec.retry_policy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L95
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

节点的重试策略。可以指定一项 `RetryPolicy`、多项策略组成的序列，或用 `None` 表示此节点规格没有指定策略。

## 定义 {#signature}

```python
retry_policy: RetryPolicy | Sequence[RetryPolicy] | None
```
