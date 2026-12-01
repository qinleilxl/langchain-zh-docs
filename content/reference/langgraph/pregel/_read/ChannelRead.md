---
source: https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead
title: ChannelRead
kind: class
descriptionZh: 通过 Pregel 运行配置中的 CONFIG_KEY_READ 回调读取通道状态。
qualifiedName: langgraph.pregel._read.ChannelRead
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L25
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

通过 Pregel 运行配置中的 `CONFIG_KEY_READ` 回调读取通道状态。

可以把实例作为 Runnable 接入图，也可以在 Pregel 运行上下文中直接调用 [`do_read()`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/do_read)。

## 签名 {#signature}

```python
class ChannelRead(RunnableCallable): ...
```

## 继承关系 {#extends}

[`RunnableCallable`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable)。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    channel: str | list[str],
    *,
    fresh: bool = False,
    mapper: Callable[[Any], Any] | None = None,
    tags: list[str] | None = None,
) -> None: ...
```

## 参数 {#parameters}

- `channel`：要读取的通道名或通道名列表。指定一个名称时读取该通道的值；指定多个名称时按通道名组织返回结果。
- `fresh`：是否在读取时计入当前任务尚未提交的写入。默认使用本步骤的通道快照。
- `mapper`：可选的转换函数。读取通道后，先用它转换读到的值，再返回结果。
- `tags`：附加到此 Runnable 的追踪标签。

## 属性 {#properties}

- <span id="member-channel-0"></span>[`channel`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/channel)：要读取的通道名或通道名列表。
- <span id="member-fresh-1"></span>[`fresh`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/fresh)：是否在读取时计入当前任务尚未提交的写入。
- <span id="member-mapper-2"></span>[`mapper`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/mapper)：可选的转换函数。

## 方法 {#methods}

- <span id="member-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/get_name)：返回通道读取器的 Runnable 名称。
- <span id="member-do_read-1"></span>[`do_read()`](https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/do_read)：调用 Pregel 运行上下文提供的通道读取函数。

## 继承成员 {#inherited}

- <span id="inherited-RunnableCallable-name-0"></span>[`RunnableCallable.name`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/name)
- <span id="inherited-RunnableCallable-func-1"></span>[`RunnableCallable.func`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/func)
- <span id="inherited-RunnableCallable-afunc-2"></span>[`RunnableCallable.afunc`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/afunc)
- <span id="inherited-RunnableCallable-tags-3"></span>[`RunnableCallable.tags`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/tags)
- <span id="inherited-RunnableCallable-kwargs-4"></span>[`RunnableCallable.kwargs`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/kwargs)
- <span id="inherited-RunnableCallable-trace-5"></span>[`RunnableCallable.trace`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/trace)
- <span id="inherited-RunnableCallable-recurse-6"></span>[`RunnableCallable.recurse`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/recurse)
- <span id="inherited-RunnableCallable-explode_args-7"></span>[`RunnableCallable.explode_args`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/explode_args)
- <span id="inherited-RunnableCallable-func_accepts-8"></span>[`RunnableCallable.func_accepts`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/func_accepts)
- <span id="inherited-RunnableCallable-invoke-0"></span>[`RunnableCallable.invoke`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/invoke)
- <span id="inherited-RunnableCallable-ainvoke-1"></span>[`RunnableCallable.ainvoke`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableCallable/ainvoke)
- <span id="inherited-Runnable-name-0"></span>[`Runnable.name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)
- <span id="inherited-Runnable-InputType-1"></span>[`Runnable.InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-2"></span>[`Runnable.OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-3"></span>[`Runnable.input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-4"></span>[`Runnable.output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-5"></span>[`Runnable.config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_input_schema-0"></span>[`Runnable.get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`Runnable.get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-2"></span>[`Runnable.get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-3"></span>[`Runnable.get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-4"></span>[`Runnable.config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_config_jsonschema-5"></span>[`Runnable.get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_graph-6"></span>[`Runnable.get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- <span id="inherited-Runnable-get_prompts-7"></span>[`Runnable.get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-8"></span>[`Runnable.pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-9"></span>[`Runnable.pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-10"></span>[`Runnable.assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-invoke-11"></span>[`Runnable.invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)
- <span id="inherited-Runnable-ainvoke-12"></span>[`Runnable.ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)
- <span id="inherited-Runnable-batch-13"></span>[`Runnable.batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-14"></span>[`Runnable.batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-15"></span>[`Runnable.abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-16"></span>[`Runnable.abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-stream-17"></span>[`Runnable.stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- <span id="inherited-Runnable-astream-18"></span>[`Runnable.astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- <span id="inherited-Runnable-astream_log-19"></span>[`Runnable.astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-20"></span>[`Runnable.astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-21"></span>[`Runnable.stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-22"></span>[`Runnable.transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-23"></span>[`Runnable.atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-24"></span>[`Runnable.bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_config-25"></span>[`Runnable.with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- <span id="inherited-Runnable-with_listeners-26"></span>[`Runnable.with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-27"></span>[`Runnable.with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-28"></span>[`Runnable.with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-29"></span>[`Runnable.with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-30"></span>[`Runnable.map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-31"></span>[`Runnable.with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-32"></span>[`Runnable.as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)
