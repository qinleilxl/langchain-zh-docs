---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol
title: PregelProtocol
kind: class
descriptionZh: 描述 Pregel 类执行引擎应实现的同步、异步和状态操作的抽象基类。
qualifiedName: langgraph.pregel.protocol.PregelProtocol
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L25
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

描述 Pregel 类执行引擎应实现的同步、异步和状态操作的抽象基类。

## 签名 {#signature}

```python
class PregelProtocol(Runnable[InputT, Any], Generic[StateT, ContextT, InputT, OutputT]): ...
```

## 继承关系 {#extends}

继承 `Runnable[InputT, Any]`，并以 `StateT`、`ContextT`、`InputT`、`OutputT` 参数化状态、上下文、输入和输出。它不是 Python 的 `typing.Protocol`。[`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel) 和 [`RemoteGraph`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph) 分别提供本地和远程实现。各实现可以增加额外的参数；下列页面展示的是抽象接口的签名。

## 方法 {#methods}

- <span id="member-with_config-0"></span>[`with_config()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/with_config)：返回使用更新后配置的图副本，不修改当前图实例。
- <span id="member-get_graph-1"></span>[`get_graph()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/get_graph)：获取计算图的可绘制表示。
- <span id="member-aget_graph-2"></span>[`aget_graph()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aget_graph)：异步获取计算图的可绘制表示。
- <span id="member-get_state-3"></span>[`get_state()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/get_state)：读取图的状态快照。
- <span id="member-aget_state-4"></span>[`aget_state()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aget_state)：异步读取图的状态快照。
- <span id="member-get_state_history-5"></span>[`get_state_history()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/get_state_history)：遍历图的状态历史。
- <span id="member-aget_state_history-6"></span>[`aget_state_history()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aget_state_history)：异步遍历图的状态历史。
- <span id="member-bulk_update_state-7"></span>[`bulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/bulk_update_state)：批量更新图状态的抽象接口。
- <span id="member-abulk_update_state-8"></span>[`abulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/abulk_update_state)：异步批量更新图状态的抽象接口。
- <span id="member-update_state-9"></span>[`update_state()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/update_state)：更新图状态，把这次写入视作指定节点的输出。
- <span id="member-aupdate_state-10"></span>[`aupdate_state()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aupdate_state)：异步更新图状态，把这次写入视作指定节点的输出。
- <span id="member-stream-11"></span>[`stream()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/stream)：以流的方式逐步输出图处理单个输入时产生的数据。
- <span id="member-astream-12"></span>[`astream()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/astream)：以异步流的方式逐步输出图处理单个输入时产生的数据。
- <span id="member-invoke-13"></span>[`invoke()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/invoke)：同步运行图一次，收集一个输入在指定配置下产生的结果。
- <span id="member-ainvoke-14"></span>[`ainvoke()`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/ainvoke)：异步运行图一次，收集一个输入在指定配置下产生的结果。

## 继承自 Runnable 的成员 {#inherited}

- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_prompts-7"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-8"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-9"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-10"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-batch-11"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-12"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-13"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-14"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-astream_log-15"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-16"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-17"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-18"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-19"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-20"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_listeners-21"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-22"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-23"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-24"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-25"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-26"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-27"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)
