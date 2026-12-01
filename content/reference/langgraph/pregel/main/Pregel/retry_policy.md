---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/retry_policy
title: retry_policy
kind: property
descriptionZh: 执行任务时使用的重试策略序列；空序列表示图级别未配置重试策略。
qualifiedName: langgraph.pregel.main.Pregel.retry_policy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L828
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

执行任务时使用的重试策略序列；空序列表示图级别未配置重试策略。

## 签名 {#signature}

```python
retry_policy: Sequence[RetryPolicy] = ()
```
