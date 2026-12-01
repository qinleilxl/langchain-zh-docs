---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/retry_policy
title: retry_policy
kind: property
descriptionZh: 调用节点时使用的重试策略。构造时可传入单个策略或策略序列；单个策略会被包装为单元素元组。
qualifiedName: langgraph.pregel._read.PregelNode.retry_policy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L122
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

调用节点时使用的重试策略。构造时可传入单个策略或策略序列；单个策略会被包装为单元素元组。

## 签名 {#signature}

```python
retry_policy: Sequence[RetryPolicy] | None
```
