---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteException
title: RemoteException
kind: class
descriptionZh: 远程图报告运行错误时引发的异常。
qualifiedName: langgraph.pregel.remote.RemoteException
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L114
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

远程图报告运行错误时引发的异常。

在常规流式运行中，远程服务发来错误事件时，[`RemoteGraph`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph) 会用事件数据构造此异常。

## 签名 {#signature}

```python
class RemoteException(Exception): ...
```

## 继承关系 {#extends}

`Exception`。
