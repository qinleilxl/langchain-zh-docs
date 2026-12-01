---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/timeout
title: timeout
kind: property
descriptionZh: 单次调用的超时策略，仅支持异步节点。超时会引发 NodeTimeoutError；如果配置了重试策略，由该策略决定是否重试。
qualifiedName: langgraph.pregel._read.PregelNode.timeout
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L181
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

单次调用的超时策略，仅支持异步节点。超时会引发 `NodeTimeoutError`；如果配置了重试策略，由该策略决定是否重试。

## 签名 {#signature}

```python
timeout: TimeoutPolicy | None
```
