---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/copy
title: copy
kind: method
descriptionZh: 复制此远程图客户端，并覆盖指定字段。
qualifiedName: langgraph.pregel.remote.RemoteGraph.copy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L225
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

复制此远程图客户端，并覆盖指定字段。

## 签名 {#signature}

```python
def copy(self, update: dict[str, Any]) -> Self: ...
```

## 参数 {#parameters}

- `update`：要覆盖的字段及其新值。

## 返回值 {#returns}

同一类型的新实例。没有覆盖的客户端与其余配置沿用原实例。
