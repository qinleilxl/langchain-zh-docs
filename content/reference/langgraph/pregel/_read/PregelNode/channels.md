---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/channels
title: channels
kind: property
descriptionZh: 向 bound 提供输入的通道。指定单个名称时，通道非空才调用节点，并传入通道值；指定列表时，节点接收以通道名为键的字典。
qualifiedName: langgraph.pregel._read.PregelNode.channels
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L171
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

向 `bound` 提供输入的通道。指定单个名称时，通道非空才调用节点，并传入通道值；指定列表时，节点接收以通道名为键的字典。

## 签名 {#signature}

```python
channels: str | list[str]
```
