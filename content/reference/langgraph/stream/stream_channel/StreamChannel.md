---
source: https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel
title: StreamChannel
kind: class
descriptionZh: 单消费者事件流队列，可向主协议流自动转发事件。
qualifiedName: langgraph.stream.stream_channel.StreamChannel
version: 1.2.21
codeSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/langgraph/stream/stream_channel.py#L14
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/LICENSE
---

用于流式传递事件的单消费者队列。消费者会逐项取走队列内容，也可以启用协议自动转发。

构造时提供 `name`，`StreamMux` 就会自动连线：每次 `push()` 除了写入通道，还会向主事件流注入一个以通道名称作为方法名的 `ProtocolEvent`。未提供名称时，通道仅在本地可用；只有进程内直接迭代该通道的消费者能看到队列项。

消费者向前推进时，队列项会从队首弹出；不会保留队列以外的历史。每个通道只接受一个订阅者，再次调用 `__iter__` 或 `__aiter__` 会抛出异常。要向多个消费者分发，可使用 `tee(n)` 或 `atee(n)`。

通道初始未绑定，在 `StreamMux` 调用 `_bind(is_async)` 之前，不能使用 `__iter__` 或 `__aiter__`。绑定后，只能使用匹配的迭代协议，调用另一种会引发 `TypeError`。

拉取事件的连接由运行流设置，不由 `_bind` 设置：
- `_request_more`：同步拉取函数，产生一个新事件时返回 `True`。
- `_arequest_more`：异步拉取协程工厂，契约相同。

内存占用受调用方速度约束。同步和异步两种模式都由调用方驱动，每前进一步最多产生一个事件。

采用惰性订阅：只有订阅者已注册时，`push` 才会向本地缓冲区追加内容。`_wire_fn` 的自动转发不受订阅状态影响。

多路复用器负责管理 `close` 和 `fail` 等生命周期操作，转换器无需手动关闭自己的通道。

## 签名 {#signature}

```python
StreamChannel(
    self,
    name: str | None = None,
    *,
    maxlen: int | None = None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `name` | `str \| None` | 否 | 可选的协议通道名称。设置后，`StreamMux` 会让每次 `push()` 同时向主事件流注入一个 `ProtocolEvent`。对于自定义转换器，协议名称格式为 `custom:<name>`；对于由原生转换器（`_native = True`）拥有的通道，则直接使用 `<name>`。为 `None` 时，通道仅在本地可用（默认值：`None`）。 |
| `maxlen` | `int \| None` | 否 | 为保持前向兼容而接受此参数，当前并未使用。单消费者模式下，由调用方驱动的拉取机制自然限制了内存占用（默认值：`None`）。 |

## 继承 {#extends}

- `Generic[T]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    name: str | None = None,
    *,
    maxlen: int | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `name` | `str \| None` |
| `maxlen` | `int \| None` |


## 属性 {#properties}

- `name`

## 方法 {#methods}

- [`push()`](https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel/push)
- [`close()`](https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel/close)
- [`fail()`](https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel/fail)
- [`tee()`](https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel/tee)
- [`atee()`](https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel/atee)
