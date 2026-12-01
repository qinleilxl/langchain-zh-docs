---
source: https://reference.langchain.com/python/langgraph/pregel/_read/DEFAULT_BOUND
title: DEFAULT_BOUND
kind: property
descriptionZh: 未绑定节点执行逻辑时使用的默认 Runnable。
qualifiedName: langgraph.pregel._read.DEFAULT_BOUND
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L94
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

未绑定节点执行逻辑时使用的默认 Runnable。

## 签名 {#signature}

```python
DEFAULT_BOUND = RunnableCallable(lambda input: input)
```

## 说明 {#notes}

它原样返回输入；节点构建可用此对象判断是否显式绑定了执行逻辑。
