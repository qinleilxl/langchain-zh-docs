---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/subscribe_only
title: subscribe_only
kind: method
descriptionZh: 订阅单个通道并把通道值直接用作节点输入，不将它包装成字典。
qualifiedName: langgraph.pregel.main.NodeBuilder.subscribe_only
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L248
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

订阅单个通道并把通道值直接用作节点输入，不将它包装成字典。

## 签名 {#signature}

```python
def subscribe_only(
    self,
    channel: str,
) -> Self: ...
```

## 参数 {#parameters}

- <span id="channel"></span>`channel`：通道名称。

## 返回值 {#returns}

当前构建器，可继续链式调用。

## 异常 {#raises}

`ValueError`：构建器已经配置了要读取的通道时引发。
