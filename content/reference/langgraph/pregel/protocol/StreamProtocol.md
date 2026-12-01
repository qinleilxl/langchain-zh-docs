---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/StreamProtocol
title: StreamProtocol
kind: class
descriptionZh: 把流式事件回调与它接收的输出模式组合在一起。
qualifiedName: langgraph.pregel.protocol.StreamProtocol
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L275
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把流式事件回调与它接收的输出模式组合在一起。

Pregel 将事件交给这个可调用对象；每个事件都是一个 [`StreamChunk`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamChunk)。

## 签名 {#signature}

```python
StreamProtocol(
    __call__: Callable[[StreamChunk], None],
    modes: set[StreamMode],
)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>设置用于处理事件的回调及其输出模式。

## 参数 {#parameters}

- <span id="__call__"></span>`__call__`：收到流式事件时调用的函数。
- <span id="modes"></span>`modes`：函数要接收的流式输出模式集合。

## 属性 {#properties}

- <span id="member-modes-0"></span>[`modes`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamProtocol/modes)：要接收的流式输出模式集合。
