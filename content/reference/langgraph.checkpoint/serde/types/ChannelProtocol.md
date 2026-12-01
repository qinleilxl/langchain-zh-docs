---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol
title: ChannelProtocol
kind: protocol
descriptionZh: 定义检查点保存和恢复所需的通道接口，与 BaseChannel 的相应接口一致。
qualifiedName: langgraph.checkpoint.serde.types.ChannelProtocol
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py#L39
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

定义检查点保存和恢复所需的通道接口，与 `BaseChannel` 的相应接口一致。

`Value` 是读取的值类型，`Update` 是传入的更新类型，`C` 是检查点值的类型。

## 签名 {#signature}

```python
class ChannelProtocol(Protocol[Value, Update, C]): ...
```

## 继承关系 {#extends}

`Protocol[Value, Update, C]`

## 属性 {#properties}

- <span id="member-ValueType-0"></span>[`ValueType`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/ValueType)：通道中存储的值的类型。
- <span id="member-UpdateType-1"></span>[`UpdateType`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/UpdateType)：通道接受的更新值的类型。

## 方法 {#methods}

- <span id="member-checkpoint-0"></span>[`checkpoint()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/checkpoint)：获取表示当前通道状态的检查点值；没有可保存的值时可以返回 `None`。
- <span id="member-from_checkpoint-1"></span>[`from_checkpoint()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/from_checkpoint)：根据给定的检查点值创建并返回恢复后的通道实例。
- <span id="member-update-2"></span>[`update()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/update)：把一组更新应用于通道；返回值表示通道状态是否发生变化。
- <span id="member-get-3"></span>[`get()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/get)：读取并返回通道当前的值。
- <span id="member-consume-4"></span>[`consume()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol/consume)：通知通道其值已被消费；如果此操作改变了通道状态，则返回 `True`。
