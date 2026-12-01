---
source: https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel
title: DeltaChannel
kind: class
descriptionZh: 在检查点重放历史写入，通过归约函数恢复通道状态。
qualifiedName: langgraph.channels.delta.DeltaChannel
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/channels/delta.py#L25
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

一种归约通道：检查点数据块只保存一个哨兵值，恢复时把先前检查点中的写入重新交给归约函数处理，以重建状态。

**注意：测试版**

`DeltaChannel` 目前是测试版。将来的版本可能改变 API 和磁盘存储格式。现有的 `DeltaChannel` 线程预计会保持可读，但周边接口和数据结构尚未稳定，包括 `BaseCheckpointSaver.get_delta_channel_history`、`_DeltaSnapshot` 数据块的结构，以及 `counters_since_delta_snapshot` 元数据字段。

归约函数每次同时接收当前累积值和一批写入：`reducer(state, [write1, write2, ...]) -> new_state`。

归约函数必须具有确定性，且结果不能受到分批方式的影响（也就是多次归约满足结合律）。依次处理两批连续写入，与先拼接再一次处理，必须得到同一状态：

`reducer(reducer(state, xs), ys) == reducer(state, xs + ys)`

因此，LangGraph 可以用比原始写入更大的批次重放检查点中的数据，而不会改变还原的状态。

生成快照的时机由两个计数器决定：此通道收到的更新次数，以及上次快照以来总共执行的超级步数。任一条件达到上限时，`create_checkpoint` 都会写入一份完整的 `_DeltaSnapshot`：通道更新次数达到 `snapshot_frequency`，或超级步数达到系统级的 `DELTA_MAX_SUPERSTEPS_SINCE_SNAPSHOT`（默认 5000）。这样，即使某个通道不再收到写入，重放也不必无限追溯。

## 签名 {#signature}

```python
DeltaChannel(
    self,
    reducer: Callable[[Any, Sequence[Any]], Any],
    typ: type[Value] | None = None,
    *,
    snapshot_frequency: int = 100,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `reducer` | `Callable[[Any, Sequence[Any]], Any]` | 是 | `(state, list[writes]) -> new_state`。如上所述，必须是确定性的，且不受分批方式影响。 |
| `typ` | `type[Value] \| None` | 否 | 值的类型，例如 `list` 或 `dict`。写成 `Annotated[T, DeltaChannel(...)]` 时会从外层类型自动推断（默认值：`None`）。 |
| `snapshot_frequency` | `int` | 否 | 通道每更新 N 次就写入一个快照数据块。必须为正整数（默认值：`100`）。 |

## 继承 {#extends}

- `Generic[Value]`
- `BaseChannel[Any, Any, Any]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    reducer: Callable[[Any, Sequence[Any]], Any],
    typ: type[Value] | None = None,
    *,
    snapshot_frequency: int = 100,
) -> None
```

| 名称 | 类型 |
|------|------|
| `reducer` | `Callable[[Any, Sequence[Any]], Any]` |
| `typ` | `type[Value] \| None` |
| `snapshot_frequency` | `int` |


## 属性 {#properties}

- `value`
- `reducer`
- `snapshot_frequency`
- `typ`
- `ValueType`
- `UpdateType`

## 方法 {#methods}

- [`copy()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/copy)
- [`from_checkpoint()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/from_checkpoint)
- [`replay_writes()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/replay_writes)
- [`update()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/update)
- [`get()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/get)
- [`is_available()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/is_available)
- [`checkpoint()`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel/checkpoint)
