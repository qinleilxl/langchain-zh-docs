---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/write_to
title: write_to
kind: method
descriptionZh: 配置节点的通道写入。
qualifiedName: langgraph.pregel.main.NodeBuilder.write_to
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L323
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

配置节点的通道写入。可以直接传通道名、传入写入条目，或用关键字参数指定固定值或映射函数。

## 签名 {#signature}

```python
def write_to(
    self,
    *channels: str | ChannelWriteEntry,
    **kwargs: _WriteValue,
) -> Self: ...
```

## 参数 {#parameters}

- <span id="channels"></span>`*channels`：目标通道名或 `ChannelWriteEntry`。只传名称时把节点当前输出直接写入该通道。
- <span id="kwargs"></span>`**kwargs`：键为通道名。值若可调用，则把它作为写入前的映射函数；否则直接作为要写入的固定值。

## 返回值 {#returns}

当前构建器，可继续链式调用。
