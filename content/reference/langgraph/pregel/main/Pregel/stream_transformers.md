---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_transformers
title: stream_transformers
kind: property
descriptionZh: 图上预先配置的流式转换器工厂，用于事件协议 "v3"。每个工厂接收一个命名空间元组，创建该命名空间下的转换器。
qualifiedName: langgraph.pregel.main.Pregel.stream_transformers
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L837
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

图上预先配置的流式转换器工厂，用于事件协议 `"v3"`。每个工厂接收一个命名空间元组，创建该命名空间下的转换器。

## 签名 {#signature}

```python
stream_transformers: tuple[Callable[[tuple[str, ...]], Any], ...]
```
