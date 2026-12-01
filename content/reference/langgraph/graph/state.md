---
source: https://reference.langchain.com/python/langgraph/graph/state
title: state
kind: module
descriptionZh: LangGraph 状态图的构建和执行接口，以及官方索引中的相关类型和辅助函数。
qualifiedName: langgraph.graph.state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

`langgraph.graph.state` 提供状态图的构建器和编译后的可执行图。下列目录也包含官方参考中显示的导入项。这些导入项链接到其定义位置，只有 `StateGraph` 和 `CompiledStateGraph` 列在本模块的 `__all__` 中。

## 属性 {#properties}

<span id="member-INTERRUPT-0"></span>

### [`INTERRUPT`](https://reference.langchain.com/python/langgraph/_internal/_constants/INTERRUPT)

运行时用于标记中断的常量。

<span id="member-NS_END-1"></span>

### [`NS_END`](https://reference.langchain.com/python/langgraph/_internal/_constants/NS_END)

命名空间中的终止分隔符。

<span id="member-NS_SEP-2"></span>

### [`NS_SEP`](https://reference.langchain.com/python/langgraph/_internal/_constants/NS_SEP)

命名空间各部分之间的分隔符。

<span id="member-TASKS-3"></span>

### [`TASKS`](https://reference.langchain.com/python/langgraph/_internal/_constants/TASKS)

运行时内部任务通道使用的标识。

<span id="member-EMPTY_SEQ-4"></span>

### [`EMPTY_SEQ`](https://reference.langchain.com/python/langgraph/_internal/_typing/EMPTY_SEQ)

长度为零的字符串序列。

类型：`tuple[str, ...]`。

<span id="member-MISSING-5"></span>

### [`MISSING`](https://reference.langchain.com/python/langgraph/_internal/_typing/MISSING)

表示值尚未设置的哨兵。

<span id="member-END-6"></span>

### [`END`](https://reference.langchain.com/python/langgraph/constants/END)

图式 Pregel 的最后一个节点，可以是虚拟节点。

<span id="member-START-7"></span>

### [`START`](https://reference.langchain.com/python/langgraph/constants/START)

图式 Pregel 的第一个节点，可以是虚拟节点。

<span id="member-TAG_HIDDEN-8"></span>

### [`TAG_HIDDEN`](https://reference.langchain.com/python/langgraph/constants/TAG_HIDDEN)

标记节点或边，使其不出现在某些追踪或流式输出环境中。

<span id="member-ManagedValueSpec-9"></span>

### [`ManagedValueSpec`](https://reference.langchain.com/python/langgraph/managed/base/ManagedValueSpec)

用于表示托管值实现类型的别名。

类型：`type[ManagedValue]`。

<span id="member-All-10"></span>

### [`All`](https://reference.langchain.com/python/langgraph/types/All)

指定图在所有节点中断的特殊值。

类型：`Literal['*']`。

<span id="member-ContextT-11"></span>

### [`ContextT`](https://reference.langchain.com/python/langgraph/typing/ContextT)

表示单次图运行上下文的类型变量，默认为 `None`。

<span id="member-InputT-12"></span>

### [`InputT`](https://reference.langchain.com/python/langgraph/typing/InputT)

表示 `StateGraph` 输入的类型变量，默认为 `StateT`。

<span id="member-NodeInputT-13"></span>

### [`NodeInputT`](https://reference.langchain.com/python/langgraph/typing/NodeInputT)

表示节点输入的类型变量。

<span id="member-OutputT-14"></span>

### [`OutputT`](https://reference.langchain.com/python/langgraph/typing/OutputT)

表示 `StateGraph` 输出的类型变量，默认为 `StateT`。

<span id="member-StateT-15"></span>

### [`StateT`](https://reference.langchain.com/python/langgraph/typing/StateT)

表示图状态的类型变量。

<span id="member-logger-16"></span>

### [`logger`](https://reference.langchain.com/python/langgraph/graph/state/logger)

此模块使用的日志记录器。

## 函数 {#functions}

<span id="member-get_cached_annotated_keys-0"></span>

### [`get_cached_annotated_keys`](https://reference.langchain.com/python/langgraph/_internal/_fields/get_cached_annotated_keys)

取回某个 Python 类中带类型注解的键，并复用缓存结果。

<span id="member-get_field_default-1"></span>

### [`get_field_default`](https://reference.langchain.com/python/langgraph/_internal/_fields/get_field_default)

确定状态模式中某个字段的默认值。

<span id="member-get_update_as_tuples-2"></span>

### [`get_update_as_tuples`](https://reference.langchain.com/python/langgraph/_internal/_fields/get_update_as_tuples)

将 Pydantic 状态更新取为 `(键, 值)` 元组列表。

<span id="member-create_model-3"></span>

### [`create_model`](https://reference.langchain.com/python/langgraph/_internal/_pydantic/create_model)

根据给定的字段定义创建 Pydantic 模型。

<span id="member-coerce_to_runnable-4"></span>

### [`coerce_to_runnable`](https://reference.langchain.com/python/langgraph/_internal/_runnable/coerce_to_runnable)

将可按 Runnable 方式调用的对象转换成 `Runnable`。

<span id="member-coerce_timeout_policy-5"></span>

### [`coerce_timeout_policy`](https://reference.langchain.com/python/langgraph/_internal/_timeout/coerce_timeout_policy)

将超时值规范化为以正秒数表示的策略字段。

<span id="member-create_error_message-6"></span>

### [`create_error_message`](https://reference.langchain.com/python/langgraph/errors/create_error_message)

构造 LangGraph 错误消息。

<span id="member-is_managed_value-7"></span>

### [`is_managed_value`](https://reference.langchain.com/python/langgraph/managed/base/is_managed_value)

判断值是否属于托管值定义。

<span id="member-ensure_valid_checkpointer-8"></span>

### [`ensure_valid_checkpointer`](https://reference.langchain.com/python/langgraph/types/ensure_valid_checkpointer)

检查检查点保存器配置是否有效。

## 类 {#classes}

<span id="member-DeprecatedKwargs-0"></span>

### [`DeprecatedKwargs`](https://reference.langchain.com/python/langgraph/_internal/_typing/DeprecatedKwargs)

用于额外关键字参数的 `TypedDict`，让类型检查器可对弃用参数发出警告。

<span id="member-BaseChannel-1"></span>

### [`BaseChannel`](https://reference.langchain.com/python/langgraph/channels/base/BaseChannel)

所有通道的基类。

<span id="member-BinaryOperatorAggregate-2"></span>

### [`BinaryOperatorAggregate`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate)

保存用二元运算符逐项合并当前值和新值所得的结果。

```python
import operator

total = Channels.BinaryOperatorAggregate(int, operator.add)
```

<span id="member-DeltaChannel-3"></span>

### [`DeltaChannel`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel)

使用归约函数合并更新的通道。检查点数据块只记录哨兵；要重建状态，则按归约函数重放先前的写入。

**测试阶段：** `DeltaChannel` 仍处于测试阶段。其 API 和磁盘存储格式可能在后续版本中变化。当前用 `DeltaChannel` 写入的线程数据预计仍能读取，但相关接口和数据结构尚未稳定，包括 `BaseCheckpointSaver.get_delta_channel_history`、`_DeltaSnapshot` 数据块结构和 `counters_since_delta_snapshot` 元数据字段。

归约函数每次调用接收当前累计值和一批写入值，即 `reducer(state, [write1, write2, ...]) -> new_state`。归约函数必须是确定性的，且结果不受写入如何分批影响。换言之，依次应用相邻的两批写入，必须与拼接后一次应用得到的状态相同：

```python
reducer(reducer(state, xs), ys) == reducer(state, xs + ys)
```

这样，LangGraph 重放检查点中的写入时可以增大批次，而不会改变重建的状态。

快照频率由两个计数决定：每个通道的更新次数，以及距上次快照的超步数。更新次数达到 `snapshot_frequency`，或超步数达到全局上限 `DELTA_MAX_SUPERSTEPS_SINCE_SNAPSHOT`（默认为 5000）时，`create_checkpoint` 会写入完整的 `_DeltaSnapshot` 数据块。这确保了即使某个通道不再收到写入，重放深度也有上限。

<span id="member-EphemeralValue-4"></span>

### [`EphemeralValue`](https://reference.langchain.com/python/langgraph/channels/ephemeral_value/EphemeralValue)

只保留紧邻的上一步收到的值，之后清除。

<span id="member-LastValue-5"></span>

### [`LastValue`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue)

保留最后收到的值，每一步最多接收一个值。

<span id="member-LastValueAfterFinish-6"></span>

### [`LastValueAfterFinish`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValueAfterFinish)

保留最后收到的值，调用 `finish()` 后才提供该值，随后清除。

<span id="member-NamedBarrierValue-7"></span>

### [`NamedBarrierValue`](https://reference.langchain.com/python/langgraph/channels/named_barrier_value/NamedBarrierValue)

等待所有指定名称的值都已收到，再提供值。

<span id="member-NamedBarrierValueAfterFinish-8"></span>

### [`NamedBarrierValueAfterFinish`](https://reference.langchain.com/python/langgraph/channels/named_barrier_value/NamedBarrierValueAfterFinish)

等待所有指定名称的值都已收到，且只在调用 `finish()` 后提供值。

<span id="member-ErrorCode-9"></span>

### [`ErrorCode`](https://reference.langchain.com/python/langgraph/errors/ErrorCode)

LangGraph 的错误代码枚举。

<span id="member-InvalidUpdateError-10"></span>

### [`InvalidUpdateError`](https://reference.langchain.com/python/langgraph/errors/InvalidUpdateError)

尝试用一组无效的更新修改通道时引发的异常。

排查指南：

- [并发更新图状态无效（`INVALID_CONCURRENT_GRAPH_UPDATE`）](https://docs.langchain.com/oss/python/langgraph/INVALID_CONCURRENT_GRAPH_UPDATE)
- [图节点的返回值无效（`INVALID_GRAPH_NODE_RETURN_VALUE`）](https://docs.langchain.com/oss/python/langgraph/INVALID_GRAPH_NODE_RETURN_VALUE)

<span id="member-ParentCommand-11"></span>

### [`ParentCommand`](https://reference.langchain.com/python/langgraph/errors/ParentCommand)

把命令传递给父图时使用的异常。

<span id="member-BranchSpec-12"></span>

### [`BranchSpec`](https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec)

记录条件分支的路由函数、目标映射和输入模式。

<span id="member-StateNodeSpec-13"></span>

### [`StateNodeSpec`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec)

记录状态图节点的实现、输入模式和运行策略。

<span id="member-Pregel-14"></span>

### [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel)

管理 LangGraph 应用的运行时行为。

#### 概览 {#overview}

`Pregel` 将执行单元（actor）与通道组合成应用。执行单元从通道读取数据，也向通道写入数据。应用遵循 Pregel 算法所用的批量同步并行（BSP）模型，分多个步骤执行。

每一步分三个阶段：

1. **规划：** 确定本步执行哪些单元。例如，第一步选中订阅特殊输入通道的单元；此后选择订阅了上一步更新过的通道的单元。
2. **执行：** 并行执行选中的单元，直到全部完成、其中一个失败或达到超时限制。本阶段写入的通道更新要到下一步才对其他执行单元可见。
3. **更新：** 用本步各执行单元写入的值更新通道。

重复上述过程，直到没有可执行的单元或达到步数上限。

#### 执行单元 {#actors}

执行单元对应一个 `PregelNode`。它订阅通道并从中读写数据，相当于 Pregel 算法中的 actor。`PregelNode` 实现了 LangChain 的 `Runnable` 接口。

#### 通道 {#channels}

`PregelNode` 之间通过通道传递数据。每个通道有值类型、更新类型和更新函数。更新函数接收一组更新并修改存储的值。通道可将数据发送到另一条链，也可将数据发送给当前链，供未来步骤使用。LangGraph 提供了多种内置通道。

##### 基础通道：LastValue 与 Topic {#basic-channels-lastvalue-and-topic}

- `LastValue` 是默认通道，保存最近一次发送到通道的值，适合保存输入和输出，或将数据从一个步骤传到下一步。
- `Topic` 是可配置的发布/订阅主题，用于在多个执行单元间传递多个值或汇总输出。可以配置去重，也可以让它跨多个步骤累积数据。

##### 进阶通道：Context 与 BinaryOperatorAggregate {#advanced-channels-context-and-binaryoperatoraggregate}

- `Context` 提供上下文管理器的值并管理其生命周期，适合访问需要初始化或清理的外部资源，例如 `client = Context(httpx.Client)`。
- `BinaryOperatorAggregate` 保存持续累积的值，用二元运算逐项合并当前值与各次更新，适合跨多个步骤计算聚合结果，例如 `total = BinaryOperatorAggregate(int, operator.add)`。

#### 示例 {#examples}

大多数人会通过图 API 的 `StateGraph` 或函数式 API 的 `entrypoint` 使用 Pregel。进阶用法可以直接使用 Pregel；如果不确定是否有这个需要，通常可以使用图 API 或函数式 API。这两种高层接口都会编译为 Pregel。用法和示例见 [Pregel 参考](https://reference.langchain.com/python/langgraph/pregel/main/Pregel)。

<span id="member-ChannelRead-15"></span>

### [`ChannelRead`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead)

从 `CONFIG_KEY_READ` 读取状态。既可作为 Runnable 使用，也可直接调用其静态方法。

<span id="member-PregelNode-16"></span>

### [`PregelNode`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode)

Pregel 图中的节点。图不会把它当作 Runnable 直接运行；它保存为节点构造 `PregelExecutableTask` 所需的组件。

<span id="member-ChannelWrite-17"></span>

### [`ChannelWrite`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite)

通过 `CONFIG_KEY_SEND` 写入。既可作为 Runnable 使用，也可直接调用其静态方法。

<span id="member-ChannelWriteEntry-18"></span>

### [`ChannelWriteEntry`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry)

描述一次通道写入。

<span id="member-ChannelWriteTupleEntry-19"></span>

### [`ChannelWriteTupleEntry`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry)

描述由映射函数转换成通道写入的条目。

<span id="member-CachePolicy-20"></span>

### [`CachePolicy`](https://reference.langchain.com/python/langgraph/types/CachePolicy)

节点缓存配置。

<span id="member-Command-21"></span>

### [`Command`](https://reference.langchain.com/python/langgraph/types/Command)

一条或多条指令，可更新图状态并向节点发送消息。

<span id="member-RetryPolicy-22"></span>

### [`RetryPolicy`](https://reference.langchain.com/python/langgraph/types/RetryPolicy)

节点重试配置。

<span id="member-Send-23"></span>

### [`Send`](https://reference.langchain.com/python/langgraph/types/Send)

发往图中指定节点的消息或数据包。

在 `StateGraph` 的条件边中，`Send` 可在下一步以自定义状态动态调用节点。发送的状态可以与图的共享状态不同。

例如，在 MapReduce 工作流中，图可以用不同的状态多次并行调用同一个节点，再把结果合并回主图的状态。

<span id="member-TimeoutPolicy-24"></span>

### [`TimeoutPolicy`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy)

节点单次执行尝试的超时配置。

**协作式取消：** 超时依赖 `asyncio` 的取消机制。如果节点调用同步的 `time.sleep()`，或执行占用 GIL 的 CPU 密集型工作，超时会等事件循环恢复后才触发。

**内联回调分发：** 设置 `refresh_on="auto"` 时，内部处理器会在节点或其嵌套子操作执行过程中发生任何回调事件时刷新超时计时。

<span id="member-TracePolicy-25"></span>

### [`TracePolicy`](https://reference.langchain.com/python/langgraph/types/TracePolicy)

配置如何记录节点运行的追踪信息。

此配置仅改变节点自身运行的追踪记录，不影响绑定的 Runnable 生成的追踪子运行，也不会影响根图运行。普通函数节点设置 `trace=False`，因此不会生成这类子运行。

此配置不用于遮盖密钥等敏感值。若要从所有运行（包括子运行）中遮盖输入或输出，请使用 LangSmith 客户端的 `hide_inputs`、`hide_outputs` 或 `anonymizer`。

每个处理函数接收节点的原始输入或输出（而非规范化后的关键字参数字典），并返回要记录的值。

<span id="member-LangGraphDeprecatedSinceV05-26"></span>

### [`LangGraphDeprecatedSinceV05`](https://reference.langchain.com/python/langgraph/warnings/LangGraphDeprecatedSinceV05)

`LangGraphDeprecationWarning` 的子类，用于从 LangGraph v0.5.0 起已弃用的功能。

<span id="member-LangGraphDeprecatedSinceV10-27"></span>

### [`LangGraphDeprecatedSinceV10`](https://reference.langchain.com/python/langgraph/warnings/LangGraphDeprecatedSinceV10)

`LangGraphDeprecationWarning` 的子类，用于从 LangGraph v1.0.0 起已弃用的功能。

<span id="member-StateGraph-28"></span>

### [`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph)

图中的节点通过读写共享状态来交换数据。

节点的签名为 `State -> Partial<State>`。状态中的每个键都可选择用归约函数标注，让图合并多个节点对同一状态键的更新。归约函数的签名为 `(Value, Value) -> Value`。

`StateGraph` 是构建器，不能直接运行。先调用 `.compile()` 创建可执行图，便可使用 `invoke()`、`stream()`、`astream()` 或 `ainvoke()`。详见 [CompiledStateGraph](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph)。

<span id="member-CompiledStateGraph-29"></span>

### [`CompiledStateGraph`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph)

编译后的可执行状态图。

## 类型别名 {#type-aliases}

<span id="member-StateNode-0"></span>

### [`StateNode`](https://reference.langchain.com/python/langgraph/graph/_node/StateNode)

描述可注册为状态图节点的可调用对象或 Runnable。

类型：`TypeAlias`。

<span id="member-Checkpointer-1"></span>

### [`Checkpointer`](https://reference.langchain.com/python/langgraph/types/Checkpointer)

用于指定子图的检查点保存配置。

- `True`：为此子图启用持久化检查点。
- `False`：为此子图禁用检查点，即使父图配置了检查点保存器。
- `None`：继承父图的检查点保存器。
