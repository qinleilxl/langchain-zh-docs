---
source: https://reference.langchain.com/python/langgraph/pregel/remote/logger
title: logger
kind: property
descriptionZh: 远程图客户端模块的日志记录器。
qualifiedName: langgraph.pregel.remote.logger
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L75
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

远程图客户端模块的日志记录器。

## 签名 {#signature}

```python
logger = logging.getLogger(__name__)
```

## 说明 {#notes}

图调用结束却没有收到值事件时，客户端通过它记录警告。
