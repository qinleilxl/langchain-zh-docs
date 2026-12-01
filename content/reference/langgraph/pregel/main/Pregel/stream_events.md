---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/stream_events
title: stream_events
kind: method
descriptionZh: 以流的方式输出图运行事件。
qualifiedName: langgraph.pregel.main.Pregel.stream_events
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L3751
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

以流的方式输出图运行事件。同步入口只实现了 `"v3"`；需要 `"v1"` 或 `"v2"` 时，请使用 [`astream_events()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/astream_events)。

## 签名 {#signature}

```python
def stream_events(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    version: Literal["v1", "v2", "v3"] = "v2",
    transformers: Sequence[Callable[[tuple[str, ...]], Any]] | None = None,
    **kwargs: Any,
) -> Any: ...
```

## 类型重载 {#overloads}

以下重载按版本或输出模式区分返回类型。

```python
def stream_events(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    version: Literal["v1", "v2"] = "v2",
    **kwargs: Any,
) -> Iterator[StreamEvent]: ...
```

```python
def stream_events(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    version: Literal["v3"],
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    control: RunControl | None = None,
    transformers: Sequence[Callable[[tuple[str, ...]], Any]] | None = None,
    **kwargs: Any,
) -> GraphRunStream: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入。
- <span id="config"></span>`config`：可选的 Runnable 运行配置。
- <span id="version"></span>`version`：事件协议版本，默认 `"v2"`。`"v3"` 选择以内容块为中心的事件协议。
- <span id="interrupt_before"></span>`interrupt_before`：指定在哪些节点执行前中断。
- <span id="interrupt_after"></span>`interrupt_after`：指定在哪些节点执行后中断。
- <span id="control"></span>`control`：可选的 `RunControl`，用于请求有序停止。
- <span id="transformers"></span>`transformers`：仅适用于 `"v3"`。在编译时设置的 `stream_transformers` 之后追加的转换器类或工厂。转换器工厂以 `factory(scope)` 形式调用，以便在子图命名空间中创建独立的实例。
- <span id="kwargs"></span>`**kwargs`：在 `"v3"` 下转发给底层流式执行方法，例如 `context`、`durability`、`output_keys`、`print_mode` 和 `debug`。不得传入 `stream_mode` 或 `subgraphs`，这两个参数由协议设置；传入会引发 `TypeError`。

## 返回值 {#returns}

`"v3"` 返回 `GraphRunStream`。按需迭代其类型化事件序列即可推进图的执行，不会启动后台线程。无论注册了哪些流式转换器，都可以访问 `run.output`、`run.interrupted` 和 `run.interrupts`。

## 说明 {#description}

`"v3"` 是实验性 API，可能发生变化。

在 `"v3"` 运行的节点中嵌套 `"v1"` 的 `stream(stream_mode="messages")` 无法完整支持。外层消息处理器会让 `BaseChatModel.invoke()` 使用 v2 事件协议，内层因此收不到 `on_llm_new_token` 事件，但仍可从 `on_llm_end` 得到完整消息。若需要逐词元输出，请让内层图也使用 `stream_events(version="v3")`，或显式调用 `chat_model.stream(...)`。
