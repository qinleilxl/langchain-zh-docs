---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/subscribe_to
title: subscribe_to
kind: method
descriptionZh: 订阅一个或多个通道。
qualifiedName: langgraph.pregel.main.NodeBuilder.subscribe_to
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L264
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

订阅一个或多个通道。任一通道更新都会触发节点；节点接收以通道名为键的字典。

## 签名 {#signature}

```python
def subscribe_to(
    self,
    *channels: str,
    read: bool = True,
) -> Self: ...
```

## 参数 {#parameters}

- <span id="channels"></span>`*channels`：要订阅的通道名。
- <span id="read"></span>`read`：是否将这些通道的值传给节点。设为 `False` 后，通道仍可触发节点，但不因此加入节点输入。

## 返回值 {#returns}

当前构建器，可继续链式调用。

## 异常 {#raises}

`ValueError`：已通过 `subscribe_only()` 进入单通道输入模式。
