---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/build
title: build
kind: method
descriptionZh: 根据已配置的输入通道、触发条件、执行逻辑和写入策略构建节点。
qualifiedName: langgraph.pregel.main.NodeBuilder.build
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L370
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

根据已配置的输入通道、触发条件、执行逻辑和写入策略构建节点。

## 签名 {#signature}

```python
def build(self) -> PregelNode: ...
```

## 返回值 {#returns}

一个可交给 `Pregel` 的 `PregelNode`。
