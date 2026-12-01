---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry/static
title: static
kind: property
descriptionZh: 供静态分析使用的可选写入声明。每项包含通道名、值和可选标签；实际写入由 mapper 的返回值决定。
qualifiedName: langgraph.pregel._write.ChannelWriteTupleEntry.static
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L42
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

供静态分析使用的可选写入声明。每项包含通道名、值和可选标签；实际写入由 `mapper` 的返回值决定。

## 签名 {#signature}

```python
static: Sequence[tuple[str, Any, str | None]] | None = None
```
