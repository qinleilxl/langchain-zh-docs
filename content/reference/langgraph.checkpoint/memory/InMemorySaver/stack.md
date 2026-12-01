---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/stack
title: stack
kind: attribute
descriptionZh: 管理存储映射上下文的 ExitStack 实例。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.stack
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L96
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

管理存储映射上下文的 `ExitStack` 实例。

使用自定义 `factory` 时，会把三个映射的上下文加入这个栈。

## 签名 {#signature}

```python
stack: ExitStack
```
