---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/channels
title: channels
kind: property
descriptionZh: 通道名到基本通道或受管理值声明的映射。运行时还会设置供 Send 使用的内部任务通道。
qualifiedName: langgraph.pregel.main.Pregel.channels
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L809
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

通道名到基本通道或受管理值声明的映射。运行时还会设置供 `Send` 使用的内部任务通道。

## 签名 {#signature}

```python
channels: dict[str, BaseChannel | ManagedValueSpec]
```
