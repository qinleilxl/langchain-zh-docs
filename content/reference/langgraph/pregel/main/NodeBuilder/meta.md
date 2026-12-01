---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/meta
title: meta
kind: method
descriptionZh: 为节点追加标签并合并元数据。
qualifiedName: langgraph.pregel.main.NodeBuilder.meta
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L349
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

为节点追加标签并合并元数据。已有的元数据键会被这次传入的同名键覆盖。

## 签名 {#signature}

```python
def meta(self, *tags: str, **metadata: Any) -> Self: ...
```

## 参数 {#parameters}

- <span id="tags"></span>`*tags`：要追加的标签。
- <span id="metadata"></span>`**metadata`：要合并的元数据。

## 返回值 {#returns}

当前构建器，可继续链式调用。
