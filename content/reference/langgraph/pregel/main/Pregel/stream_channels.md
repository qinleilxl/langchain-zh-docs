---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_channels
title: stream_channels
kind: property
descriptionZh: 流式输出默认读取的通道。未指定时使用图中的基本通道，由 stream_channels_asis 解析。
qualifiedName: langgraph.pregel.main.Pregel.stream_channels
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L819
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

流式输出默认读取的通道。未指定时使用图中的基本通道，由 `stream_channels_asis` 解析。

## 签名 {#signature}

```python
stream_channels: str | Sequence[str] | None = None
```
