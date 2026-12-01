---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel
title: Pregel
kind: class
descriptionZh: LangGraph 应用的本地执行引擎，负责调度节点及通道更新。
qualifiedName: langgraph.pregel.main.Pregel
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L456
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

Pregel 管理 LangGraph 应用运行时的行为。

## 概览 {#overview}

Pregel 将[参与者（actor）](https://en.wikipedia.org/wiki/Actor_model)与**通道**组合成一个应用。参与者从通道读取数据，也向通道写入数据。Pregel 遵循 **Pregel 算法**和**批量同步并行**（Bulk Synchronous Parallel）模型，分步执行应用。

每一步分为三个阶段：

- **规划**：决定本步执行哪些参与者。例如第一步会挑选订阅了专用输入通道的参与者；后续步骤会挑选订阅了上一步已更新通道的参与者。
- **执行**：并行运行选中的全部参与者，直到全部完成、某一个失败或发生超时。在此阶段发生的通道更新，要到下一步才对参与者可见。
- **更新**：把参与者在本步写入的值应用到各通道。

重复这三个阶段，直到没有需要执行的参与者，或达到最大步数。

## 参与者 {#actors}

一个参与者就是一个 `PregelNode`。它订阅通道，从通道读数据并向通道写数据，相当于 Pregel 算法中的 actor。`PregelNode` 实现了 LangChain 的 `Runnable` 接口。

## 通道 {#channels}

通道用于在参与者（`PregelNode`）之间传递数据。每个通道都有值类型、更新类型和更新函数；更新函数接收一组更新，并修改已保存的值。可以用通道把数据从一个链传给另一个链，也可以让一个链把数据留给后续步骤中的自己。在这个版本中，可使用下列通道。

### 基础通道：LastValue 和 Topic {#basic-channels-lastvalue-and-topic}

- `LastValue`：默认通道，保存最近一次写入的值。适合保存输入或输出，或将数据传到下一步。
- `Topic`：可配置的发布订阅主题，可在参与者之间传递多个值，或累积输出。默认保留当前步骤写入的各项值，也可以配置为跨步骤累积。

### 高级通道：Context 和 BinaryOperatorAggregate {#advanced-channels-context-and-binaryoperatoraggregate}

- `Context`：原文描述的是通过通道提供上下文管理器返回值的旧接口，例如 `client = Context(httpx.Client)`。LangGraph 1.2.22 不再从 `langgraph.channels` 导出该接口。当前运行时上下文可通过 `context_schema` 声明，再用本次运行的 `context` 传入。
- `BinaryOperatorAggregate`：保存跨步骤持续存在的值。每次收到更新时，对当前值和更新值应用二元运算符，适合跨多步做聚合，例如 `total = BinaryOperatorAggregate(int, operator.add)`。


## 签名 {#signature}

```python
Pregel(
    *,
    nodes: dict[str, PregelNode | NodeBuilder],
    channels: dict[str, BaseChannel | ManagedValueSpec] | None,
    auto_validate: bool = True,
    stream_mode: StreamMode = "values",
    stream_eager: bool = False,
    output_channels: str | Sequence[str],
    stream_channels: str | Sequence[str] | None = None,
    interrupt_after_nodes: All | Sequence[str] = (),
    interrupt_before_nodes: All | Sequence[str] = (),
    input_channels: str | Sequence[str],
    step_timeout: float | None = None,
    debug: bool | None = None,
    checkpointer: Checkpointer = None,
    store: BaseStore | None = None,
    cache: BaseCache | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] = (),
    cache_policy: CachePolicy | None = None,
    context_schema: type[ContextT] | None = None,
    config: RunnableConfig | None = None,
    trigger_to_nodes: Mapping[str, Sequence[str]] | None = None,
    node_error_handler_map: Mapping[str, str] | None = None,
    name: str = "LangGraph",
    stream_transformers: Sequence[Callable[[tuple[str, ...]], Any]] | None = None,
    **deprecated_kwargs: Unpack[DeprecatedKwargs],
)
```

## 继承关系 {#extends}

- [`PregelProtocol[StateT, ContextT, InputT, OutputT]`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol)
- `Generic[StateT, ContextT, InputT, OutputT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>构建图执行引擎。

```python
def __init__(
    self,
    *,
    nodes: dict[str, PregelNode | NodeBuilder],
    channels: dict[str, BaseChannel | ManagedValueSpec] | None,
    auto_validate: bool = True,
    stream_mode: StreamMode = "values",
    stream_eager: bool = False,
    output_channels: str | Sequence[str],
    stream_channels: str | Sequence[str] | None = None,
    interrupt_after_nodes: All | Sequence[str] = (),
    interrupt_before_nodes: All | Sequence[str] = (),
    input_channels: str | Sequence[str],
    step_timeout: float | None = None,
    debug: bool | None = None,
    checkpointer: Checkpointer = None,
    store: BaseStore | None = None,
    cache: BaseCache | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] = (),
    cache_policy: CachePolicy | None = None,
    context_schema: type[ContextT] | None = None,
    config: RunnableConfig | None = None,
    trigger_to_nodes: Mapping[str, Sequence[str]] | None = None,
    node_error_handler_map: Mapping[str, str] | None = None,
    name: str = "LangGraph",
    stream_transformers: Sequence[Callable[[tuple[str, ...]], Any]] | None = None,
    **deprecated_kwargs: Unpack[DeprecatedKwargs],
) -> None: ...
```

## 参数 {#parameters}

- <span id="param-nodes"></span>`nodes`：节点名到 `PregelNode` 的映射；构造时传入的 `NodeBuilder` 会先构建成节点。
- <span id="param-channels"></span>`channels`：通道名到通道定义的映射；传入 `None` 时由内部构造通道映射。
- <span id="param-auto_validate"></span>`auto_validate`：构造后是否立即验证图，默认为 `True`。
- <span id="param-stream_mode"></span>`stream_mode`：默认流式输出模式，初始值为 `"values"`。
- <span id="param-stream_eager"></span>`stream_eager`：是否要求尽快发出流式事件。`"messages"` 和 `"custom"` 模式下会自动启用及时发出事件的行为。
- <span id="param-output_channels"></span>`output_channels`：用作图输出的通道名，一个名称或一个名称序列。
- <span id="param-stream_channels"></span>`stream_channels`：流式输出默认读取的通道。未指定时使用图中的基本通道，由 `stream_channels_asis` 解析。
- <span id="param-interrupt_after_nodes"></span>`interrupt_after_nodes`：默认在哪些节点执行后中断；可传名称序列或 `"*"`。
- <span id="param-interrupt_before_nodes"></span>`interrupt_before_nodes`：默认在哪些节点执行前中断；可传名称序列或 `"*"`。
- <span id="param-input_channels"></span>`input_channels`：接收图输入的通道名，一个名称或一个名称序列。
- <span id="param-step_timeout"></span>`step_timeout`：等待单个图步骤完成的最长时间，以秒计；`None` 表示未设置此限制。
- <span id="param-debug"></span>`debug`：是否在运行时输出调试信息；构造时未提供明确值则读取 LangChain 的全局调试设置。
- <span id="param-checkpointer"></span>`checkpointer`：用于保存和加载图状态的检查点配置。可设置保存器；`False` 禁用检查点，`None` 不指定自己的保存器并允许子图沿用父图保存器，`True` 用于需要独立检查点历史的子图，不能用于根图。
- <span id="param-store"></span>`store`：供 `SharedValue` 等运行时功能使用的存储实例。它与保存图状态的检查点保存器是不同的组件。
- <span id="param-cache"></span>`cache`：用于缓存节点运行结果的缓存实例。
- <span id="param-retry_policy"></span>`retry_policy`：默认任务重试策略，可传一个策略或策略序列。
- <span id="param-cache_policy"></span>`cache_policy`：图中节点默认使用的缓存策略，节点可以设置自己的策略覆盖它。
- <span id="param-context_schema"></span>`context_schema`：传给工作流的运行时上下文对象的模式。
- <span id="param-config"></span>`config`：图的默认 Runnable 配置；部分方法会把调用时提供的配置与它合并。
- <span id="param-trigger_to_nodes"></span>`trigger_to_nodes`：触发通道名到订阅该通道的节点名序列的映射。图验证时会重新生成该映射。
- <span id="param-node_error_handler_map"></span>`node_error_handler_map`：节点名到其错误处理节点名的映射。
- <span id="param-name"></span>`name`：图的名称，默认为 `"LangGraph"`。调试与追踪工具可用它标识图。
- <span id="param-stream_transformers"></span>`stream_transformers`：用于 v3 事件流的转换器工厂序列。构造时转换为元组保存。
- <span id="param-deprecated_kwargs"></span>`**deprecated_kwargs`：旧参数兼容入口。`config_type` 已弃用，请改用 `context_schema`。

## 示例 {#examples}

大多数用户通过 [`StateGraph`（图 API）](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 或 [`entrypoint`（函数式 API）](https://reference.langchain.com/python/langgraph/func/entrypoint) 使用 Pregel。

高级用法可以直接使用 Pregel。如果不确定需要直接调用它，通常优先选图 API 或函数式 API；这两个更高层的接口在底层都会编译为 Pregel。

以下示例演示如何组装节点和通道。


<span id="description"></span>

**只有一个节点的应用：**

```python
from langgraph.channels import EphemeralValue
from langgraph.pregel import Pregel, NodeBuilder

node1 = (
    NodeBuilder().subscribe_only("a")
    .do(lambda x: x + x)
    .write_to("b")
)

app = Pregel(
    nodes={"node1": node1},
    channels={
        "a": EphemeralValue(str),
        "b": EphemeralValue(str),
    },
    input_channels=["a"],
    output_channels=["b"],
)

app.invoke({"a": "foo"})
```

```con
{'b': 'foofoo'}
```

**使用多个节点和多个输出通道：**

```python
from langgraph.channels import LastValue, EphemeralValue
from langgraph.pregel import Pregel, NodeBuilder

node1 = (
    NodeBuilder().subscribe_only("a")
    .do(lambda x: x + x)
    .write_to("b")
)

node2 = (
    NodeBuilder().subscribe_to("b")
    .do(lambda x: x["b"] + x["b"])
    .write_to("c")
)

app = Pregel(
    nodes={"node1": node1, "node2": node2},
    channels={
        "a": EphemeralValue(str),
        "b": LastValue(str),
        "c": EphemeralValue(str),
    },
    input_channels=["a"],
    output_channels=["b", "c"],
)

app.invoke({"a": "foo"})
```

```con
{'b': 'foofoo', 'c': 'foofoofoofoo'}
```

**使用 `Topic` 通道：**

```python
from langgraph.channels import LastValue, EphemeralValue, Topic
from langgraph.pregel import Pregel, NodeBuilder

node1 = (
    NodeBuilder().subscribe_only("a")
    .do(lambda x: x + x)
    .write_to("b", "c")
)

node2 = (
    NodeBuilder().subscribe_only("b")
    .do(lambda x: x + x)
    .write_to("c")
)

app = Pregel(
    nodes={"node1": node1, "node2": node2},
    channels={
        "a": EphemeralValue(str),
        "b": EphemeralValue(str),
        "c": Topic(str, accumulate=True),
    },
    input_channels=["a"],
    output_channels=["c"],
)

app.invoke({"a": "foo"})
```

```pycon
{"c": ["foofoo", "foofoofoofoo"]}
```

**使用 `BinaryOperatorAggregate` 通道：**

```python
from langgraph.channels import EphemeralValue, BinaryOperatorAggregate
from langgraph.pregel import Pregel, NodeBuilder

node1 = (
    NodeBuilder().subscribe_only("a")
    .do(lambda x: x + x)
    .write_to("b", "c")
)

node2 = (
    NodeBuilder().subscribe_only("b")
    .do(lambda x: x + x)
    .write_to("c")
)

def reducer(current, update):
    if current:
        return current + " | " + update
    else:
        return update

app = Pregel(
    nodes={"node1": node1, "node2": node2},
    channels={
        "a": EphemeralValue(str),
        "b": EphemeralValue(str),
        "c": BinaryOperatorAggregate(str, operator=reducer),
    },
    input_channels=["a"],
    output_channels=["c"],
)

app.invoke({"a": "foo"})
```

```con
{'c': 'foofoo | foofoofoofoo'}
```

**引入循环：**

本例让一个链向它自己订阅的通道写入数据，从而在图中形成循环。

执行会持续到该通道收到 `None` 为止。

```python
from langgraph.channels import EphemeralValue
from langgraph.pregel import Pregel, NodeBuilder, ChannelWriteEntry

example_node = (
    NodeBuilder()
    .subscribe_only("value")
    .do(lambda x: x + x if len(x) < 10 else None)
    .write_to(ChannelWriteEntry(channel="value", skip_none=True))
)

app = Pregel(
    nodes={"example_node": example_node},
    channels={
        "value": EphemeralValue(str),
    },
    input_channels=["value"],
    output_channels=["value"],
)

app.invoke({"value": "a"})
```

```con
{'value': 'aaaaaaaaaaaaaaaa'}
```

## 属性 {#properties}

- <span id="member-nodes-0"></span>[`nodes`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/nodes)：节点名到 `PregelNode` 的映射；构造时传入的 `NodeBuilder` 会先构建成节点。
- <span id="member-channels-1"></span>[`channels`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/channels)：通道名到基本通道或受管理值声明的映射。运行时还会设置供 `Send` 使用的内部任务通道。
- <span id="member-stream_mode-2"></span>[`stream_mode`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_mode)：默认流式输出模式，初始值为 `"values"`。
- <span id="member-stream_eager-3"></span>[`stream_eager`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_eager)：是否要求尽快发出流式事件。`"messages"` 和 `"custom"` 模式下会自动启用及时发出事件的行为。
- <span id="member-output_channels-4"></span>[`output_channels`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/output_channels)：用作图输出的通道名，一个名称或一个名称序列。
- <span id="member-stream_channels-5"></span>[`stream_channels`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_channels)：流式输出默认读取的通道。未指定时使用图中的基本通道，由 `stream_channels_asis` 解析。
- <span id="member-interrupt_after_nodes-6"></span>[`interrupt_after_nodes`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/interrupt_after_nodes)：默认在哪些节点执行后中断；可传名称序列或 `"*"`。
- <span id="member-interrupt_before_nodes-7"></span>[`interrupt_before_nodes`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/interrupt_before_nodes)：默认在哪些节点执行前中断；可传名称序列或 `"*"`。
- <span id="member-input_channels-8"></span>[`input_channels`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/input_channels)：接收图输入的通道名，一个名称或一个名称序列。
- <span id="member-step_timeout-9"></span>[`step_timeout`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/step_timeout)：等待单个图步骤完成的最长时间，以秒计；`None` 表示未设置此限制。
- <span id="member-debug-10"></span>[`debug`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/debug)：是否在运行时输出调试信息；构造时未提供明确值则读取 LangChain 的全局调试设置。
- <span id="member-checkpointer-11"></span>[`checkpointer`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/checkpointer)：用于保存和加载图状态的检查点配置。可设置保存器；`False` 禁用检查点，`None` 不指定自己的保存器并允许子图沿用父图保存器，`True` 用于需要独立检查点历史的子图，不能用于根图。
- <span id="member-store-12"></span>[`store`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/store)：供 `SharedValue` 等运行时功能使用的存储实例。它与保存图状态的检查点保存器是不同的组件。
- <span id="member-cache-13"></span>[`cache`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/cache)：用于缓存节点运行结果的缓存实例。
- <span id="member-retry_policy-14"></span>[`retry_policy`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/retry_policy)：执行任务时使用的重试策略序列；空序列表示图级别未配置重试策略。
- <span id="member-cache_policy-15"></span>[`cache_policy`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/cache_policy)：图中节点默认使用的缓存策略，节点可以设置自己的策略覆盖它。
- <span id="member-context_schema-16"></span>[`context_schema`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/context_schema)：传给工作流的运行时上下文对象的模式。
- <span id="member-config-17"></span>[`config`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/config)：图的默认 Runnable 配置；部分方法会把调用时提供的配置与它合并。
- <span id="member-name-18"></span>[`name`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/name)：图的名称，默认为 `"LangGraph"`。调试与追踪工具可用它标识图。
- <span id="member-trigger_to_nodes-19"></span>[`trigger_to_nodes`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/trigger_to_nodes)：触发通道名到订阅该通道的节点名序列的映射。图验证时会重新生成该映射。
- <span id="member-node_error_handler_map-20"></span>[`node_error_handler_map`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/node_error_handler_map)：节点名到其错误处理节点名的映射。
- <span id="member-stream_transformers-21"></span>[`stream_transformers`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_transformers)：图上预先配置的流式转换器工厂，用于事件协议 `"v3"`。每个工厂接收一个命名空间元组，创建该命名空间下的转换器。
- <span id="member-InputType-22"></span>[`InputType`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/InputType)：当 `input_channels` 为单个基本通道名时，返回该通道的 `UpdateType`。其他情形下不返回一个具体类型。
- <span id="member-OutputType-23"></span>[`OutputType`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/OutputType)：当 `output_channels` 为单个基本通道名时，返回该通道的 `ValueType`。其他情形下不返回一个具体类型。
- <span id="member-stream_channels_list-24"></span>[`stream_channels_list`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_channels_list)：返回名称序列。若流式输出通道是单个字符串，则包装为只含该名称的列表。
- <span id="member-stream_channels_asis-25"></span>[`stream_channels_asis`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_channels_asis)：返回流式输出通道名，保留单个字符串或序列的形态。未指定通道时，返回所有基本通道的名称列表。
- <span id="member-config_schema-28"></span>[`config_schema`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/config_schema)：返回旧版运行配置的 Pydantic 模型。
- <span id="member-get_config_jsonschema-29"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_config_jsonschema)：把旧版运行配置模式转换为 JSON Schema。

## 方法 {#methods}

- <span id="member-get_graph-0"></span>[`get_graph()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_graph)：获取计算图的可绘制表示。
- <span id="member-aget_graph-1"></span>[`aget_graph()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_graph)：异步获取计算图的可绘制表示。
- <span id="member-copy-2"></span>[`copy()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/copy)：按当前实例的构造配置创建同类型的图实例，并应用指定的覆盖值。
- <span id="member-with_config-3"></span>[`with_config()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/with_config)：返回使用更新后配置的图副本，不修改当前图实例。
- <span id="member-validate-4"></span>[`validate()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/validate)：验证节点、通道和中断配置，并重建通道到触发节点的映射。
- <span id="member-get_context_jsonschema-5"></span>[`get_context_jsonschema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_context_jsonschema)：返回图运行时上下文的 JSON Schema。
- <span id="member-get_input_schema-6"></span>[`get_input_schema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_input_schema)：获取描述图输入结构的 Pydantic 模型。
- <span id="member-get_input_jsonschema-7"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_input_jsonschema)：把图的输入模式导出为 JSON Schema。
- <span id="member-get_output_schema-8"></span>[`get_output_schema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_output_schema)：获取描述图输出结构的 Pydantic 模型。
- <span id="member-get_output_jsonschema-9"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_output_jsonschema)：把图的输出模式导出为 JSON Schema。
- <span id="member-get_subgraphs-10"></span>[`get_subgraphs()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_subgraphs)：遍历图中的子图。
- <span id="member-aget_subgraphs-11"></span>[`aget_subgraphs()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_subgraphs)：异步遍历图中的子图。
- <span id="member-get_state-12"></span>[`get_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_state)：读取图的状态快照。
- <span id="member-aget_state-13"></span>[`aget_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_state)：异步读取图的状态快照。
- <span id="member-get_state_history-14"></span>[`get_state_history()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_state_history)：遍历图的状态历史。
- <span id="member-aget_state_history-15"></span>[`aget_state_history()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_state_history)：异步遍历图的状态历史。
- <span id="member-bulk_update_state-16"></span>[`bulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/bulk_update_state)：批量更新图状态。
- <span id="member-abulk_update_state-17"></span>[`abulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/abulk_update_state)：异步批量更新图状态。
- <span id="member-update_state-18"></span>[`update_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/update_state)：更新图状态，把这次写入视作指定节点的输出。
- <span id="member-aupdate_state-19"></span>[`aupdate_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aupdate_state)：异步更新图状态，把这次写入视作指定节点的输出。
- <span id="member-stream-20"></span>[`stream()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream)：以流的方式逐步输出图处理单个输入时产生的数据。
- <span id="member-astream-21"></span>[`astream()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/astream)：以异步流的方式逐步输出图处理单个输入时产生的数据。
- <span id="member-stream_events-22"></span>[`stream_events()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_events)：以流的方式输出图运行事件。
- <span id="member-astream_events-23"></span>[`astream_events()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/astream_events)：异步输出图运行事件，与 [`stream_events()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_events) 对应。
- <span id="member-invoke-24"></span>[`invoke()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/invoke)：同步运行图一次，收集一个输入在指定配置下产生的结果。
- <span id="member-ainvoke-25"></span>[`ainvoke()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/ainvoke)：异步运行图一次，收集一个输入在指定配置下产生的结果。
- <span id="member-clear_cache-26"></span>[`clear_cache()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/clear_cache)：清除指定节点的结果缓存。
- <span id="member-aclear_cache-27"></span>[`aclear_cache()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aclear_cache)：异步清除指定节点的结果缓存。

## 继承自 Runnable 的成员 {#inherited}

- <span id="inherited-Runnable-input_schema-0"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-1"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-2"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_prompts-1"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-2"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-3"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-4"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-batch-5"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-6"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-7"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-8"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-astream_log-9"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-transform-10"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-11"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-12"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_listeners-13"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-14"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-15"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-16"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-17"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-18"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-19"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)
