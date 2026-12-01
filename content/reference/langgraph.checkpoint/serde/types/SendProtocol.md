---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SendProtocol
title: SendProtocol
kind: protocol
descriptionZh: 描述向指定节点发送数据时所需的结构，与 Send 的相应接口一致。
qualifiedName: langgraph.checkpoint.serde.types.SendProtocol
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L58
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

描述向指定节点发送数据时所需的结构，与 `Send` 的相应接口一致。

实现需要提供目标节点和参数，并支持计算哈希、生成文本表示及判断相等。

## 签名 {#signature}

```python
@runtime_checkable
class SendProtocol(Protocol): ...
```

## 继承关系 {#extends}

`Protocol`

## 属性 {#properties}

- <span id="member-node-0"></span>[`node`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SendProtocol/node)：接收数据的目标节点名称。
- <span id="member-arg-1"></span>[`arg`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SendProtocol/arg)：发送给目标节点的参数，可为任意类型。
