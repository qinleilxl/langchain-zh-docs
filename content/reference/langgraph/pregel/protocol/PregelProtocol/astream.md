---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/astream
title: astream
kind: method
descriptionZh: 以异步流的方式逐步输出图处理单个输入时产生的数据。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.astream
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L181
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

以异步流的方式逐步输出图处理单个输入时产生的数据。

## 签名 {#signature}

```python
def astream(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode | list[StreamMode] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    subgraphs: bool = False,
    version: Literal["v1", "v2"] = "v1",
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
    stream_mode: StreamMode | list[StreamMode] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    subgraphs: bool = False,
    version: Literal["v2"],
) -> AsyncIterator[StreamPart[StateT, OutputT]]: ...
```

```python
def astream(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    stream_mode: StreamMode | list[StreamMode] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    subgraphs: bool = False,
    version: Literal["v1"] = ...,
) -> AsyncIterator[dict[str, Any] | Any]: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入。可以是字典、其他受支持的输入值、用于恢复执行的 `Command` 或 `None`。
- <span id="config"></span>`config`：本次图运行使用的 `RunnableConfig`。
- <span id="context"></span>`context`：供本次运行使用的静态上下文；自 0.6.0 起可用。
- <span id="stream_mode"></span>`stream_mode`：请求的输出模式，也可用列表请求多个模式；`None` 由具体实现处理。
- <span id="interrupt_before"></span>`interrupt_before`：指定在执行哪些节点前中断；传入 `None` 时沿用图的配置。
- <span id="interrupt_after"></span>`interrupt_after`：指定在执行哪些节点后中断；传入 `None` 时沿用图的配置。
- <span id="subgraphs"></span>`subgraphs`：是否同时输出子图的事件，默认不输出。开启后，事件会带上子图的命名空间路径，例如 `("parent_node:<task_id>", "child_node:<task_id>")`。
- <span id="version"></span>`version`：流式输出格式。默认使用 `"v1"`；`"v2"` 对每个片段采用统一的 `StreamPart` 类型化字典。

## 返回值 {#returns}

版本为 `"v2"` 时产出 `StreamPart` 类型化字典。`"v1"` 的具体输出由实现及所选模式决定。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`astream()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/astream) 了解其具体行为。
