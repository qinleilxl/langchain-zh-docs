---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/ainvoke
title: ainvoke
kind: method
descriptionZh: 创建一次远程运行，异步等待结束并返回最终状态。
qualifiedName: langgraph.pregel.remote.RemoteGraph.ainvoke
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L1246
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

创建一次远程运行，异步等待结束并返回最终状态。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: dict[str, Any] | Any,
    config: RunnableConfig | None = None,
    *,
    context: Context | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
    version: Literal["v1", "v2"] = "v1",
    **kwargs: Any,
) -> dict[str, Any] | Any: ...
```

## 类型重载 {#overloads}

以下重载按流式版本区分输出类型。

```python
async def ainvoke(
    self,
    input: dict[str, Any] | Any,
    config: RunnableConfig | None = None,
    *,
    context: Context | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
    version: Literal["v2"],
    **kwargs: Any,
) -> GraphOutput[dict[str, Any]]: ...
```

```python
async def ainvoke(
    self,
    input: dict[str, Any] | Any,
    config: RunnableConfig | None = None,
    *,
    context: Context | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
    version: Literal["v1"] = ...,
    **kwargs: Any,
) -> dict[str, Any] | Any: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入，也可传入 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 以恢复运行或控制后续执行。
- <span id="config"></span>`config`：本次图运行的配置，与实例配置合并。可在 `configurable` 中设置 `thread_id`。
- `context`：这次运行传给远程图的上下文。
- <span id="interrupt_before"></span>`interrupt_before`：在指定节点执行前中断。传入节点名序列，或用 `"*"` 指定全部节点。
- <span id="interrupt_after"></span>`interrupt_after`：在指定节点执行后中断。传入节点名序列，或用 `"*"` 指定全部节点。
- <span id="headers"></span>`headers`：要随本次请求发送的可选 HTTP 请求头。
- `params`：要随本次请求发送的可选 URL 查询参数。
- <span id="version"></span>`version`：返回格式版本：默认 `"v1"` 返回传统结果；`"v2"` 返回包含结果与中断信息的 `GraphOutput`。
- <span id="kwargs"></span>`**kwargs`：转发给 [`astream()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/astream) 的其他关键字参数。

## 返回值 {#returns}

v1 返回最后一个 `"values"` 片段的值；v2 返回 [`GraphOutput`](https://reference.langchain.com/python/langgraph/types/GraphOutput)，包含最终值和中断信息。没有收到值片段时返回 `None`。

## 说明 {#notes}

内部使用 `stream_mode="values"` 读取远程流并取最后一个片段。要调用此异步方法，需配置 `client`。
