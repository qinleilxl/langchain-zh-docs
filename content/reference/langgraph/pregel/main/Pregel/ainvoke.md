---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步运行图一次，收集一个输入在指定配置下产生的结果。
qualifiedName: langgraph.pregel.main.Pregel.ainvoke
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L4125
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步运行图一次，收集一个输入在指定配置下产生的结果。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode = "values",
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    version: Literal["v1", "v2"] = "v1",
    **kwargs: Any,
) -> dict[str, Any] | Any: ...
```

## 类型重载 {#overloads}

以下重载按版本或输出模式区分返回类型。

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: Literal["values"] = ...,
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    version: Literal["v2"],
    **kwargs: Any,
) -> GraphOutput[OutputT]: ...
```

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode,
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    version: Literal["v2"],
    **kwargs: Any,
) -> list[StreamPart[StateT, OutputT]]: ...
```

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode = "values",
    print_mode: StreamMode | Sequence[StreamMode] = (),
    output_keys: str | Sequence[str] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    durability: Durability | None = None,
    control: RunControl | None = None,
    version: Literal["v1"] = ...,
    **kwargs: Any,
) -> dict[str, Any] | Any: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入。可以是字典、其他受支持的输入值、用于恢复执行的 `Command` 或 `None`。
- <span id="config"></span>`config`：本次图运行使用的 `RunnableConfig`。
- <span id="context"></span>`context`：供本次运行使用的静态上下文；自 0.6.0 起可用。
- <span id="stream_mode"></span>`stream_mode`：控制此次运行如何收集输出。默认值为 `"values"`。
- <span id="print_mode"></span>`print_mode`：与 `stream_mode` 使用相同的模式，只把数据打印到控制台以便调试，不改变图的返回值。
- <span id="output_keys"></span>`output_keys`：要读取的输出通道名称；省略时使用图的 `output_channels`。
- <span id="interrupt_before"></span>`interrupt_before`：指定在执行哪些节点前中断；传入 `None` 时沿用图的配置。
- <span id="interrupt_after"></span>`interrupt_after`：指定在执行哪些节点后中断；传入 `None` 时沿用图的配置。
- <span id="durability"></span>`durability`：检查点持久化模式。若调用及配置均未指定，使用 `"async"`。`"sync"` 在下一步开始前同步保存；`"async"` 在执行下一步期间异步保存；`"exit"` 仅在图退出时保存。
- <span id="control"></span>`control`：可选的 `RunControl`，用于请求图在安全的步骤边界有序停止；调用 `request_drain()` 不会立即取消正在执行的任务。
- <span id="version"></span>`version`：输出格式。默认使用 `"v1"`；`"v2"` 在值模式下返回 `GraphOutput`，在其他模式下返回由 `StreamPart` 类型化字典组成的列表。
- <span id="kwargs"></span>`**kwargs`：转交给底层流式执行方法的其他关键字参数。

## 返回值 {#returns}

当 `stream_mode="values"` 时，`"v1"` 返回最新输出，发生中断时用 `__interrupt__` 报告；`"v2"` 返回 `GraphOutput`，包含最新输出和中断元组。其他模式返回此次运行生成的输出片段列表。

## 异常 {#raises}

`GraphDrained`：运行响应了 `RunControl` 的停止请求。

`GraphRecursionError`：达到最大运行步数仍未满足终止条件。
