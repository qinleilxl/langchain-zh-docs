---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/astream
title: astream
kind: method
descriptionZh: 以异步流的方式逐步输出图处理单个输入时产生的数据。
qualifiedName: langgraph.pregel.main.Pregel.astream
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L3180
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

以异步流的方式逐步输出图处理单个输入时产生的数据。

## 签名 {#signature}

```python
async def astream(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode | Sequence[StreamMode] | None = None,
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    subgraphs: bool = False,
    debug: bool | None = None,
    version: Literal["v1", "v2"] = "v1",
    **kwargs: Unpack[DeprecatedKwargs],
) -> AsyncIterator[dict[str, Any] | Any]: ...
```

## 类型重载 {#overloads}

以下重载按版本或输出模式区分返回类型。

```python
def astream(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode | Sequence[StreamMode] | None = None,
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    subgraphs: bool = False,
    debug: bool | None = None,
    version: Literal["v2"],
    **kwargs: Unpack[DeprecatedKwargs],
) -> AsyncIterator[StreamPart[StateT, OutputT]]: ...
```

```python
def astream(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode | Sequence[StreamMode] | None = None,
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    subgraphs: bool = False,
    debug: bool | None = None,
    version: Literal["v1"] = ...,
    **kwargs: Unpack[DeprecatedKwargs],
) -> AsyncIterator[dict[str, Any] | Any]: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入。可以是字典、其他受支持的输入值、用于恢复执行的 `Command` 或 `None`。
- <span id="config"></span>`config`：本次图运行使用的 `RunnableConfig`。
- <span id="context"></span>`context`：供本次运行使用的静态上下文；自 0.6.0 起可用。
- <span id="stream_mode"></span>`stream_mode`：流式输出的模式。省略时通常采用图的 `stream_mode`；作为其他图中的节点运行时，未显式指定则采用 `"values"`。若要同一次返回多种模式，请传入模式名称列表。
- <span id="print_mode"></span>`print_mode`：与 `stream_mode` 使用相同的模式，只把数据打印到控制台以便调试，不改变图的返回值。
- <span id="output_keys"></span>`output_keys`：要输出的通道名称。省略时使用 `stream_channels_asis`。
- <span id="interrupt_before"></span>`interrupt_before`：指定在执行哪些节点前中断；传入 `None` 时沿用图的配置。
- <span id="interrupt_after"></span>`interrupt_after`：指定在执行哪些节点后中断；传入 `None` 时沿用图的配置。
- <span id="durability"></span>`durability`：检查点持久化模式。若调用及配置均未指定，使用 `"async"`。`"sync"` 在下一步开始前同步保存；`"async"` 在执行下一步期间异步保存；`"exit"` 仅在图退出时保存。
- <span id="control"></span>`control`：可选的 `RunControl`，用于请求图在安全的步骤边界有序停止；调用 `request_drain()` 不会立即取消正在执行的任务。
- <span id="version"></span>`version`：流式输出格式。默认使用 `"v1"`；`"v2"` 对每个片段采用统一的 `StreamPart` 类型化字典。
- <span id="kwargs"></span>`**kwargs`：仅用于兼容已弃用的 `checkpoint_during`，请改用 `durability`；两者不能同时设置。
- <span id="subgraphs"></span>`subgraphs`：是否同时输出子图的事件，默认不输出。开启后，事件会带上子图的命名空间路径，例如 `("parent_node:<task_id>", "child_node:<task_id>")`。
- <span id="debug"></span>`debug`：启用后在控制台打印 `"updates"` 和 `"values"`；图原先已启用调试时，传入 `False` 不会关闭它。

## 返回值 {#returns}

每次迭代产出一个输出片段。采用 `"v1"` 时，以单个字符串指定模式时直接产出数据；以列表指定时产出 `(mode, data)`；开启子图后，分别产出 `(namespace, data)` 或 `(namespace, mode, data)`。采用 `"v2"` 时统一产出 `StreamPart`，通过 `type`、`ns` 和 `data` 区分模式、命名空间和负载；值模式片段另有 `interrupts` 字段。

## 异常 {#raises}

`GraphDrained`：运行响应了 `RunControl` 的停止请求。

`GraphRecursionError`：达到最大运行步数仍未满足终止条件。

## 输出模式 {#stream-modes}

- `"values"`：在每步后输出完整状态，包括中断。函数式 API 只在工作流结束时输出一次状态值。
- `"updates"`：每步后输出节点或任务名及其返回的更新。同一步有多项更新时逐项输出。
- `"custom"`：输出节点或任务使用 `StreamWriter` 发出的自定义数据。
- `"messages"`：逐词元输出大语言模型的消息和相应元数据；在 `"v1"` 中，数据为 `(token, metadata)` 元组。
- `"checkpoints"`：创建检查点时输出事件，事件数据与 `get_state()` 的状态快照对应。
- `"tasks"`：在任务开始和结束时输出事件，其中可包含任务结果和错误。
- `"debug"`：输出用于调试的每步详细信息。

更多说明见[流式输出指南](https://docs.langchain.com/oss/python/langgraph/streaming)。
