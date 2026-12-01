---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/with_config
title: with_config
kind: method
descriptionZh: 新建一个带合并配置的远程图客户端实例。
qualifiedName: langgraph.pregel.remote.RemoteGraph.with_config
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L229
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

新建一个带合并配置的远程图客户端实例。

## 签名 {#signature}

```python
def with_config(self, config: RunnableConfig | None = None, **kwargs: Any) -> Self: ...
```

## 参数 {#parameters}

- `config`：要与此实例配置合并的 Runnable 配置。
- `**kwargs`：也可通过关键字直接提供要合并的配置项。

## 返回值 {#returns}

应用合并配置后的副本，原实例不变。
