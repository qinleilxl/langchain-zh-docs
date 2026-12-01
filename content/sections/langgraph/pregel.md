---
title: "LangGraph runtime"
titleZh: "LangGraph 运行时"
source: "https://docs.langchain.com/oss/python/langgraph/pregel"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# LangGraph 运行时

[`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel) 实现了 LangGraph 的运行时，负责管理 LangGraph 应用的执行。

编译 [StateGraph](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 或创建 [`@entrypoint`](https://reference.langchain.com/python/langgraph/func/entrypoint) 时，会得到一个 [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel) 实例。你可以给该实例传入输入并调用它。

本指南概述运行时的工作原理，并介绍如何直接使用 Pregel 来实现应用。

> **说明：** [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel) 运行时得名于 [Google 的 Pregel 算法](https://research.google/pubs/pub37252/)。该算法描述了如何用图高效地执行大规模并行计算。

## 概览 {#overview}

在 LangGraph 中，Pregel 把[**行动者（actor）**](https://en.wikipedia.org/wiki/Actor_model)与**通道**组成一个应用。行动者从通道读取数据，再向通道写入数据。Pregel 按照 **Pregel 算法**，也就是**整体同步并行**模型，将应用的执行分成多个步骤。

每个步骤包含三个阶段：

* **计划**：确定当前步要执行哪些行动者。第一步会选择订阅特殊**输入**通道的行动者，后续各步则选择订阅上一步有更新的通道的行动者。
* **执行**：并行执行所有选中的行动者，直到全部完成、其中一个失败，或达到超时。此阶段对通道的更新要到下一步才对行动者可见。
* **更新**：用行动者在本步写入的值更新通道。

重复上述过程，直到没有选中任何要执行的行动者，或达到最大步数。

## 行动者 {#actors}

**行动者**是一个 `PregelNode`。它订阅通道、从中读取数据，并向通道写入数据。它对应于 Pregel 算法中的 actor。`PregelNodes` 实现 LangChain 的 Runnable 接口。

## 通道 {#channels}

行动者（PregelNodes）通过通道通信。每个通道有值类型、更新类型和更新函数。更新函数接收一系列更新，并修改已存储的值。通道可将数据从一条链发送给另一条链，也可让一条链给后续步骤中的自己发送数据。

### LastValue {#lastvalue}

[`LastValue`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue) 是默认通道类型。它只保存最后一次写入的值，覆盖原值。可用于输入值、输出值，或将数据从上一步传到下一步。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.channels import LastValue

channel: LastValue[int] = LastValue(int)
```

### Topic {#topic}

[`Topic`](https://reference.langchain.com/python/langgraph/channels/topic/Topic) 是可配置的发布订阅通道，适合在行动者之间传递多个值，或跨步骤累积输出。可以配置它对值去重，或保留一次运行中写入的全部值。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.channels import Topic

# Accumulate all values written across steps
channel: Topic[str] = Topic(str, accumulate=True)
```

### BinaryOperatorAggregate {#binaryoperatoraggregate}

[`BinaryOperatorAggregate`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate) 保留一个持久值，对当前值和每次新更新应用二元运算来更新它。可用于跨步骤计算逐步累积的结果。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from langgraph.channels import BinaryOperatorAggregate

# Running total: each write adds to the current value
total = BinaryOperatorAggregate(int, operator.add)
```

### DeltaChannel {#deltachannel}

> [!WARNING]
>
> `DeltaChannel` 需要 `langgraph>=1.2`，目前处于 **beta** 阶段。未来版本可能调整 API。

[`DeltaChannel`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel) 只保存每一步产生的增量，不保存完整的累积值。它最适合写入频繁且数据随时间大量增长的通道，例如持续运行的线程中的对话消息列表。不使用增量存储时，每个检查点都会重新序列化完整列表；使用 `DeltaChannel` 后，只存储每一步新写入的消息。

> [!TIP]
>
> 如果通道写入频繁，且值会越积越大，可以考虑使用 `DeltaChannel`。例如，如果某个通道的检查点大小随线程长度线性增长，`DeltaChannel` 可能适合它。

在 `Annotated` 类型注解中使用 `DeltaChannel`，与使用普通归约器的方法相同：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Annotated, Sequence
from typing_extensions import TypedDict
from langgraph.channels import DeltaChannel


def my_reducer(state: list[str], writes: Sequence[list[str]]) -> list[str]:
    result = list(state)
    for write in writes:
        result.extend(write)
    return result


class State(TypedDict):
    messages: Annotated[list[str], DeltaChannel(my_reducer)]
```

#### 批量归约器的要求 {#bulk-reducer-requirement}

传给 `DeltaChannel` 的 `reducer` 是一个**批量归约器**：一次调用会收到当前状态，以及本步所有写入组成的*序列*，而不是像标准归约器那样逐对处理。在 `StateGraph` 中，与 `Annotated` 配合使用的按键归约器则是每次更新调用一次。

> [!WARNING]
>
> 批量归约器**必须满足结合律**，即结果不受分批方式影响：
>
> ```
> reducer(reducer(state, [xs]), [ys]) == reducer(state, [xs, ys])
> ```
>
> 如果归约器不满足结合律，重建出的状态可能因 LangGraph 跨步骤分组写入的方式而不同，导致行为不一致。

> [!WARNING]
>
> **归约器在重建时运行，不在写入时运行。** [`BinaryOperatorAggregate`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate) 在写入时调用归约器，将合并后的值序列化到检查点。`DeltaChannel` 则从持久化写入中*重建*通道值时才调用归约器。序列化的是每一步的原始写入；只有在真正生成通道值时，例如下一次读取、下一步的行动者读取，或重放历史记录时，才调用归约器。
>
> 设计归约器时，请注意：
>
> * **确保它是 `(state, writes)` 的纯函数。** 副作用、随机操作和当前时间读取，例如 `uuid.uuid4()` 或 `datetime.now()`，都会在每次重建值时重新执行，每次重放可能得到不同结果。这些结果*不会*固化在持久化的写入里。
> * **不要依赖归约器对传入写入对象的修改能被持久化。** 如果归约器修改了写入对象，例如给没有 ID 的项设定稳定 ID，这项改动只存在于重建出的值中。保存的写入仍保持原状，因此下次重建看到的仍是未经修改的输入。
> * **在上游附加标识和其他稳定的元数据。** 如果下游代码需要在不同轮次按 ID 引用某个数据项，例如稍后更新或删除它，请在向通道写入该值前设置 ID，不要在归约器中设置。

下面是两种最常用的批量归约器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any, Sequence


# List: append all writes in order
def list_reducer(state: list[Any], writes: Sequence[list[Any]]) -> list[Any]:
    result = list(state)
    for write in writes:
        result.extend(write)
    return result


# Dict: merge all writes, last write wins on key conflicts
def dict_reducer(
    state: dict[str, Any], writes: Sequence[dict[str, Any]]
) -> dict[str, Any]:
    result = dict(state)
    for write in writes:
        result.update(write)
    return result
```

两者都满足结合律：逐批处理与把所有批次合在一起处理，结果相同。

#### 用 snapshot\_frequency 限制读取延迟 {#use-snapshot_frequency-for-bounded-read-latency}

没有快照时，读取 `DeltaChannel` 的值需要重放完整写入历史。对于 N 步的线程，这项操作的复杂度为 O(N)。设置 `snapshot_frequency=K` 后，每 K 个 Pregel 步骤都会写入完整快照，因此一次读取最多需要回放 K 步：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
class State(TypedDict):
    messages: Annotated[
        list[str],
        DeltaChannel(my_reducer, snapshot_frequency=5),
    ]
```

较高的 `snapshot_frequency` 值减少存储开销，但增加读取延迟。较低的值可将读取延迟限制得更紧，代价是检查点更大。默认值 `None` 完全不创建快照，适合读取较少或线程较短的情况。

#### 版本兼容性和回退 {#version-compatibility-and-rollbacks}

> [!WARNING]
>
> 不建议将已持久化的通道从 `DeltaChannel` 改成非增量通道。检查点对这两类通道的编码方式不同。对现有线程更改类型，可能导致状态重建不完整或有误。请在线程的整个生命周期内保持通道定义不变。更改类型前，先将受影响的线程迁移到新的表示方式，或者舍弃旧线程并启动新线程。
>
> **不支持回退到没有 `DeltaChannel` 的版本。** `langgraph>=1.2` 使用旧版本无法读取的新格式写入增量通道检查点。线程一旦使用了 `DeltaChannel`，降级后就无法读取这些检查点；旧版运行时不理解增量格式，无法重建通道状态。确需回退时，请先用 [delta-channel-dump 恢复脚本](https://github.com/langchain-ai/langgraph/tree/main/examples/delta-channel-dump)迁移受影响的线程，或先舍弃这些线程，再进行降级。

## 示例 {#examples}

多数用户通过 [StateGraph](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) API 或 [`@entrypoint`](https://reference.langchain.com/python/langgraph/func/entrypoint) 装饰器使用 Pregel，但也可以直接使用 Pregel。

下面用几个不同的示例介绍 Pregel API。

> [tab] 单个节点
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.channels import EphemeralValue
> from langgraph.pregel import Pregel, NodeBuilder
>
> node1 = (
>     NodeBuilder().subscribe_only("a")
>     .do(lambda x: x + x)
>     .write_to("b")
> )
>
> app = Pregel(
>     nodes={"node1": node1},
>     channels={
>         "a": EphemeralValue(str),
>         "b": EphemeralValue(str),
>     },
>     input_channels=["a"],
>     output_channels=["b"],
> )
>
> app.invoke({"a": "foo"})
> ```
>
> ```con theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {'b': 'foofoo'}
> ```

> [tab] 多个节点
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.channels import LastValue, EphemeralValue
> from langgraph.pregel import Pregel, NodeBuilder
>
> node1 = (
>     NodeBuilder().subscribe_only("a")
>     .do(lambda x: x + x)
>     .write_to("b")
> )
>
> node2 = (
>     NodeBuilder().subscribe_only("b")
>     .do(lambda x: x + x)
>     .write_to("c")
> )
>
>
> app = Pregel(
>     nodes={"node1": node1, "node2": node2},
>     channels={
>         "a": EphemeralValue(str),
>         "b": LastValue(str),
>         "c": EphemeralValue(str),
>     },
>     input_channels=["a"],
>     output_channels=["b", "c"],
> )
>
> app.invoke({"a": "foo"})
> ```
>
> ```con theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {'b': 'foofoo', 'c': 'foofoofoofoo'}
> ```

> [tab] Topic
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.channels import EphemeralValue, Topic
> from langgraph.pregel import Pregel, NodeBuilder
>
> node1 = (
>     NodeBuilder().subscribe_only("a")
>     .do(lambda x: x + x)
>     .write_to("b", "c")
> )
>
> node2 = (
>     NodeBuilder().subscribe_to("b")
>     .do(lambda x: x["b"] + x["b"])
>     .write_to("c")
> )
>
> app = Pregel(
>     nodes={"node1": node1, "node2": node2},
>     channels={
>         "a": EphemeralValue(str),
>         "b": EphemeralValue(str),
>         "c": Topic(str, accumulate=True),
>     },
>     input_channels=["a"],
>     output_channels=["c"],
> )
>
> app.invoke({"a": "foo"})
> ```
>
> ```pycon theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {'c': ['foofoo', 'foofoofoofoo']}
> ```

> [tab] BinaryOperatorAggregate
>
> 本例演示用 [`BinaryOperatorAggregate`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate) 通道实现归约器。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.channels import EphemeralValue, BinaryOperatorAggregate
> from langgraph.pregel import Pregel, NodeBuilder
>
>
> node1 = (
>     NodeBuilder().subscribe_only("a")
>     .do(lambda x: x + x)
>     .write_to("b", "c")
> )
>
> node2 = (
>     NodeBuilder().subscribe_only("b")
>     .do(lambda x: x + x)
>     .write_to("c")
> )
>
> def reducer(current, update):
>     if current:
>         return current + " | " + update
>     else:
>         return update
>
> app = Pregel(
>     nodes={"node1": node1, "node2": node2},
>     channels={
>         "a": EphemeralValue(str),
>         "b": EphemeralValue(str),
>         "c": BinaryOperatorAggregate(str, operator=reducer),
>     },
>     input_channels=["a"],
>     output_channels=["c"],
> )
>
> app.invoke({"a": "foo"})
> ```
>
> ```console theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> { 'c': 'foofoo | foofoofoofoo' }
> ```

> [tab] 循环
>
> 本例演示如何在图中引入循环：让
> 一条链写入自己订阅的通道。节点把字符串加倍，
> 直到长度达到 10 或更多，然后写入空列表。
> `Topic` 在没有收到新值时会在步骤之间清空，
> 因此通道最终变为空，循环就会结束。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.channels import Topic
> from langgraph.pregel import Pregel, NodeBuilder
>
> example_node = (
>     NodeBuilder().subscribe_only("value")
>     .do(lambda xs: xs[0] + xs[0] if len(xs[0]) < 10 else [])
>     .write_to("value")
> )
>
> app = Pregel(
>     nodes={"example_node": example_node},
>     channels={
>         "value": Topic(str, accumulate=False),
>     },
>     input_channels=["value"],
>     output_channels=["value"],
> )
>
> app.invoke({"value": "a"})
> ```
>
> ```pycon theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {'value': ['aaaaaaaaaaaaaaaa']}
> ```

## 高层 API {#high-level-api}

LangGraph 提供两套用于创建 Pregel 应用的高层 API：[StateGraph（图 API）](https://docs.langchain.com/oss/python/langgraph/graph-api.md)和[函数式 API](https://docs.langchain.com/oss/python/langgraph/functional-api.md)。

> [tab] StateGraph（图 API）
>
> [StateGraph（图 API）](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 是简化 Pregel 应用创建过程的高层抽象。使用它可以定义由节点和边组成的图。编译图时，StateGraph API 会自动创建 Pregel 应用。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
>
> from langgraph.constants import START
> from langgraph.graph import StateGraph
>
> class Essay(TypedDict):
>     topic: str
>     content: str | None
>     score: float | None
>
> def write_essay(essay: Essay):
>     return {
>         "content": f"Essay about {essay['topic']}",
>     }
>
> def score_essay(essay: Essay):
>     return {
>         "score": 10
>     }
>
> builder = StateGraph(Essay)
> builder.add_node(write_essay)
> builder.add_node(score_essay)
> builder.add_edge(START, "write_essay")
> builder.add_edge("write_essay", "score_essay")
>
> # Compile the graph.
> # This will return a Pregel instance.
> graph = builder.compile()
> ```
>
> 编译出的 Pregel 实例关联一组节点和通道。可以将它们打印出来查看。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> print(graph.nodes)
> ```
>
> 输出大致如下：
>
> ```pycon theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {'__start__': <langgraph.pregel.read.PregelNode at 0x7d05e3ba1810>,
>  'write_essay': <langgraph.pregel.read.PregelNode at 0x7d05e3ba14d0>,
>  'score_essay': <langgraph.pregel.read.PregelNode at 0x7d05e3ba1710>}
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> print(graph.channels)
> ```
>
> 输出大致如下：
>
> ```pycon theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {'topic': <langgraph.channels.last_value.LastValue at 0x7d05e3294d80>,
>  'content': <langgraph.channels.last_value.LastValue at 0x7d05e3295040>,
>  'score': <langgraph.channels.last_value.LastValue at 0x7d05e3295980>,
>  '__start__': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e3297e00>,
>  'write_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e32960c0>,
>  'score_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e2d8ab80>,
>  'branch:__start__:__self__:write_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e32941c0>,
>  'branch:__start__:__self__:score_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e2d88800>,
>  'branch:write_essay:__self__:write_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e3295ec0>,
>  'branch:write_essay:__self__:score_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e2d8ac00>,
>  'branch:score_essay:__self__:write_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e2d89700>,
>  'branch:score_essay:__self__:score_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e2d8b400>,
>  'start:write_essay': <langgraph.channels.ephemeral_value.EphemeralValue at 0x7d05e2d8b280>}
> ```

> [tab] 函数式 API
>
> 在[函数式 API](https://docs.langchain.com/oss/python/langgraph/functional-api.md) 中，可用 [`@entrypoint`](https://reference.langchain.com/python/langgraph/func/entrypoint) 创建 Pregel 应用。`entrypoint` 装饰器用于定义接收输入并返回输出的函数。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
>
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint
>
> class Essay(TypedDict):
>     topic: str
>     content: str | None
>     score: float | None
>
>
> checkpointer = InMemorySaver()
>
> @entrypoint(checkpointer=checkpointer)
> def write_essay(essay: Essay):
>     return {
>         "content": f"Essay about {essay['topic']}",
>     }
>
> print("Nodes: ")
> print(write_essay.nodes)
> print("Channels: ")
> print(write_essay.channels)
> ```
>
> ```pycon theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Nodes:
> {'write_essay': <langgraph.pregel.read.PregelNode object at 0x7d05e2f9aad0>}
> Channels:
> {'__start__': <langgraph.channels.ephemeral_value.EphemeralValue object at 0x7d05e2c906c0>, '__end__': <langgraph.channels.last_value.LastValue object at 0x7d05e2c90c40>, '__previous__': <langgraph.channels.last_value.LastValue object at 0x7d05e1007280>}
> ```

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/pregel.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
