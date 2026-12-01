---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/astream_events
title: astream_events
kind: method
descriptionZh: 异步订阅远程图的运行事件。
qualifiedName: langgraph.pregel.remote.RemoteGraph.astream_events
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L1082
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步订阅远程图的运行事件。

## 签名 {#signature}

```python
async def astream_events(
    self,
    input: Any,
    config: RunnableConfig | None = None,
    *,
    version: Literal["v1", "v2", "v3"] = "v2",
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    control: Any = None,
    transformers: Sequence[Any] | None = None,
    headers: dict[str, str] | None = None,
    **kwargs: Any,
) -> Any: ...
```

## 参数 {#parameters}

- `input`：传给远程图的输入。
- `config`：本次图运行的配置，与实例配置合并。可在 `configurable` 中设置 `thread_id`。
- `version`：必须显式指定 `"v3"`；`"v1"` 和默认的 `"v2"` 在此异步方法中都未实现。
- `interrupt_before`：v3 远程流不支持指定执行前中断节点。
- `interrupt_after`：v3 远程流不支持指定执行后中断节点。
- `control`：v3 远程流不支持传入本地运行控制对象。
- `transformers`：v3 远程流不支持在此传入本地事件转换器。
- `headers`：为 v3 远程事件请求附加的 HTTP 请求头。
- `**kwargs`：v3 只使用可选的 `metadata`。其他版本按所委托的接口处理；此方法的异步实现不支持 v1/v2。

## 返回值 {#returns}

等待后得到 `_AsyncRemoteGraphRunStream`，与本地 v3 接口一样通过 `async with await rg.astream_events(..., version="v3") as run` 打开。

## 异常 {#raises}

调用 v1/v2 时引发 `NotImplementedError`，如需这两个版本请使用 [`astream()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/astream)。在 v3 中，传入有效的 `control`、`transformers`、中断节点设置，或未识别的额外关键字参数会引发 `NotImplementedError`。

## 说明 {#notes}

要调用此异步方法，需配置 `client`。
