---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/checkpointer
title: checkpointer
kind: property
descriptionZh: 用于保存和加载图状态的检查点配置。可设置保存器；False 禁用检查点，None 不指定自己的保存器并允许子图沿用父图保存器，True 用于需要独立检查点历史的子图，不能用于根图。
qualifiedName: langgraph.pregel.main.Pregel.checkpointer
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L825
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

用于保存和加载图状态的检查点配置。可设置保存器；`False` 禁用检查点，`None` 不指定自己的保存器并允许子图沿用父图保存器，`True` 用于需要独立检查点历史的子图，不能用于根图。

## 签名 {#signature}

```python
checkpointer: Checkpointer = None
```
