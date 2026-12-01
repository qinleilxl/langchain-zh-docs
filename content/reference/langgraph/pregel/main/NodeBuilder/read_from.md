---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/read_from
title: read_from
kind: method
descriptionZh: 把指定通道加入节点输入，不订阅它们，因此它们的更新本身不会触发该节点。
qualifiedName: langgraph.pregel.main.NodeBuilder.read_from
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L299
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把指定通道加入节点输入，不订阅它们，因此它们的更新本身不会触发该节点。

## 签名 {#signature}

```python
def read_from(
    self,
    *channels: str,
) -> Self: ...
```

## 参数 {#parameters}

- <span id="channels"></span>`*channels`：要读取的通道名。

## 返回值 {#returns}

当前构建器，可继续链式调用。

## 异常 {#raises}

`AssertionError`：在单通道输入模式下不能再添加其他读取通道。
