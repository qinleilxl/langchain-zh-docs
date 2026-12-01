---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/astream
title: astream
kind: method
descriptionZh: 创建一次远程运行并异步产出结果片段。
qualifiedName: langgraph.pregel.remote.RemoteGraph.astream
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L914
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

创建一次远程运行并异步产出结果片段。

## 签名 {#signature}

```python
async def astream(
    self,
    input: dict[str, Any] | Any,
    config: RunnableConfig | None = None,
    *,
    context: Context | None = None,
    stream_mode: StreamMode | list[StreamMode] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    subgraphs: bool = False,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
    version: Literal["v1", "v2"] = "v1",
    **kwargs: Any,
) -> AsyncIterator[dict[str, Any] | Any]: ...
```

## 类型重载 {#overloads}

以下重载按流式版本区分输出类型。

```python
def astream(
    self,
    input: dict[str, Any] | Any,
    config: RunnableConfig | None = None,
    *,
    context: Context | None = None,
    stream_mode: StreamMode | list[StreamMode] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    subgraphs: bool = False,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
    version: Literal["v2"],
    **kwargs: Any,
) -> AsyncIterator[StreamPart]: ...
```

```python
def astream(
    self,
    input: dict[str, Any] | Any,
    config: RunnableConfig | None = None,
    *,
    context: Context | None = None,
    stream_mode: StreamMode | list[StreamMode] | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    subgraphs: bool = False,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
    version: Literal["v1"] = ...,
    **kwargs: Any,
) -> AsyncIterator[dict[str, Any] | Any]: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入，也可传入 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 以恢复运行或控制后续执行。
- <span id="config"></span>`config`：本次图运行的配置，与实例配置合并。可在 `configurable` 中设置 `thread_id`。
- `context`：这次运行传给远程图的上下文。
- <span id="stream_mode"></span>`stream_mode`：一个流式模式或模式列表；省略时使用 `"updates"`。
- <span id="interrupt_before"></span>`interrupt_before`：在指定节点执行前中断。传入节点名序列，或用 `"*"` 指定全部节点。
- <span id="interrupt_after"></span>`interrupt_after`：在指定节点执行后中断。传入节点名序列，或用 `"*"` 指定全部节点。
- <span id="subgraphs"></span>`subgraphs`：是否产出子图的事件和命名空间。
- <span id="headers"></span>`headers`：要随本次请求发送的可选 HTTP 请求头。
- `params`：要随本次请求发送的可选 URL 查询参数。
- `version`：输出格式版本：默认 `"v1"`，也可用 `"v2"`。
- <span id="kwargs"></span>`**kwargs`：转发给 SDK 的 `runs.stream()` 的其他关键字参数。

## 返回值 {#returns}

在 v1 中，片段形态取决于请求的模式数量和 `subgraphs` 设置。v2 始终产出 [`StreamPart`](https://reference.langchain.com/python/langgraph/types/StreamPart)，统一使用 `type`、`ns`、`data` 和 `interrupts` 字段。

## 异常 {#raises}

远程图报告错误时引发 [`RemoteException`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteException)。作为子图运行时，远程中断可向调用图传播。

## 说明 {#notes}

配置中有 `thread_id` 时调用 `POST /threads/{thread_id}/runs/stream`，否则调用 `POST /runs/stream`。要调用此异步方法，需配置 `client`。
