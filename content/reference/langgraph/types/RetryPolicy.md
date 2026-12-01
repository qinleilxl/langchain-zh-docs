---
source: https://reference.langchain.com/python/langgraph/types/RetryPolicy
title: RetryPolicy
kind: class
descriptionZh: 配置节点失败后的重试行为。
qualifiedName: langgraph.types.RetryPolicy
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L428
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

配置如何重试节点。

自 v0.2.24 起提供。

## 签名 {#signature}

```python
RetryPolicy()
```

## 继承 {#extends}

- `NamedTuple`

## 属性 {#properties}

- `initial_interval`
- `backoff_factor`
- `max_interval`
- `max_attempts`
- `jitter`
- `retry_on`
