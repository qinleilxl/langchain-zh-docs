---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/StreamChunk
title: StreamChunk
kind: alias
descriptionZh: 内部流式事件的三元组，依次包含命名空间、输出模式名和数据。
qualifiedName: langgraph.pregel.protocol.StreamChunk
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L272
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

内部流式事件的三元组，依次包含命名空间、输出模式名和数据。

第一项是标识图或子图的命名空间元组，第二项是流式输出模式名，第三项是该模式对应的数据。它是用于运行时回调的内部格式；公开流式接口的 v2 输出为 [`StreamPart`](https://reference.langchain.com/python/langgraph/types/StreamPart)。

## 签名 {#signature}

```python
StreamChunk = tuple[tuple[str, ...], str, Any]
```
