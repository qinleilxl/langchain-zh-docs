---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph
title: RemoteGraph
kind: class
descriptionZh: 通过 LangGraph Server API 调用远程图的客户端。
qualifiedName: langgraph.pregel.remote.RemoteGraph
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L120
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

通过 LangGraph Server API 调用远程图的客户端。

可用于调用 LangSmith Deployment 上的远程图，也可作为节点加入另一个图。该类实现 [`PregelProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol)。请提供 `url`、`client`、`sync_client` 中至少一项：有 `url` 时，为尚未提供的同步或异步客户端创建默认实例；否则只能使用已配置客户端对应的方法。

## 签名 {#signature}

```python
class RemoteGraph(PregelProtocol): ...
```

## 继承关系 {#extends}

[`PregelProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol)。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    assistant_id: str,  # graph_id
    /,
    *,
    url: str | None = None,
    api_key: str | None = None,
    headers: dict[str, str] | None = None,
    client: LangGraphClient | None = None,
    sync_client: SyncLangGraphClient | None = None,
    config: RunnableConfig | None = None,
    name: str | None = None,
    distributed_tracing: bool = False,
): ...
```

## 参数 {#parameters}

- <span id="assistant_id"></span>`assistant_id`：远程图的助手 ID 或图名称。发出服务端请求时会用这个标识选择目标图。
- <span id="url"></span>`url`：远程 API 的地址。
- <span id="api_key"></span>`api_key`：用于认证的 API 密钥。未传入时，默认客户端可从 `LANGGRAPH_API_KEY`、`LANGSMITH_API_KEY` 或 `LANGCHAIN_API_KEY` 读取。
- <span id="headers"></span>`headers`：创建默认客户端时，为请求附加的 HTTP 请求头。
- <span id="client"></span>`client`：异步 LangGraph SDK 客户端。显式传入的客户端优先；如果未传入客户端且给了 `url`，则据此创建。异步方法要求该客户端已配置。
- <span id="sync_client"></span>`sync_client`：同步 LangGraph SDK 客户端。显式传入的客户端优先；如果未传入客户端且给了 `url`，则据此创建。同步方法要求该客户端已配置。
- <span id="config"></span>`config`：此实例保存的默认 Runnable 配置。运行时可以与调用传入的配置合并。
- <span id="name"></span>`name`：此实例的可读名称，可用作其他图中的节点名。未指定时使用 `assistant_id`。 例如，可通过 `graph.add_node(remote_graph)` 添加为节点。
- <span id="distributed_tracing"></span>`distributed_tracing`：是否在支持的远程运行请求中附加 LangSmith 分布式追踪请求头。默认关闭。

## 属性 {#properties}

- <span id="member-assistant_id-0"></span>[`assistant_id`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/assistant_id)：远程图的助手 ID 或图名称。
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/name)：此实例的可读名称，可用作其他图中的节点名。
- <span id="member-config-2"></span>[`config`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/config)：此实例保存的默认 Runnable 配置。
- <span id="member-distributed_tracing-3"></span>[`distributed_tracing`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/distributed_tracing)：是否在支持的远程运行请求中附加 LangSmith 分布式追踪请求头。
- <span id="member-client-4"></span>[`client`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/client)：异步 LangGraph SDK 客户端。
- <span id="member-sync_client-5"></span>[`sync_client`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/sync_client)：同步 LangGraph SDK 客户端。

## 方法 {#methods}

- <span id="member-copy-0"></span>[`copy()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/copy)：复制此远程图客户端，并覆盖指定字段。
- <span id="member-with_config-1"></span>[`with_config()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/with_config)：新建一个带合并配置的远程图客户端实例。
- <span id="member-get_graph-2"></span>[`get_graph()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/get_graph)：同步获取远程助手的图结构。
- <span id="member-aget_graph-3"></span>[`aget_graph()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aget_graph)：异步获取远程助手的图结构。
- <span id="member-get_state-4"></span>[`get_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/get_state)：同步获取线程状态。
- <span id="member-aget_state-5"></span>[`aget_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aget_state)：异步获取线程状态。
- <span id="member-get_state_history-6"></span>[`get_state_history()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/get_state_history)：同步遍历线程的历史状态快照。
- <span id="member-aget_state_history-7"></span>[`aget_state_history()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aget_state_history)：异步遍历线程的历史状态快照。
- <span id="member-bulk_update_state-8"></span>[`bulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/bulk_update_state)：此远程实现不支持同步批量更新线程状态。
- <span id="member-abulk_update_state-9"></span>[`abulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/abulk_update_state)：此远程实现不支持异步批量更新线程状态。
- <span id="member-update_state-10"></span>[`update_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/update_state)：同步更新线程状态。
- <span id="member-aupdate_state-11"></span>[`aupdate_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aupdate_state)：异步更新线程状态。
- <span id="member-stream-12"></span>[`stream()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/stream)：创建一次远程运行并同步产出结果片段。
- <span id="member-astream-13"></span>[`astream()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/astream)：创建一次远程运行并异步产出结果片段。
- <span id="member-stream_events-14"></span>[`stream_events()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/stream_events)：同步订阅远程图的运行事件。
- <span id="member-astream_events-15"></span>[`astream_events()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/astream_events)：异步订阅远程图的运行事件。
- <span id="member-invoke-16"></span>[`invoke()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/invoke)：创建一次远程运行，等待结束并返回最终状态。
- <span id="member-ainvoke-17"></span>[`ainvoke()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/ainvoke)：创建一次远程运行，异步等待结束并返回最终状态。

## 继承成员 {#inherited}

- <span id="inherited-Runnable-InputType-0"></span>[`Runnable.InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-1"></span>[`Runnable.OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-2"></span>[`Runnable.input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-3"></span>[`Runnable.output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-4"></span>[`Runnable.config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`Runnable.get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_input_schema-1"></span>[`Runnable.get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`Runnable.get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-3"></span>[`Runnable.get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`Runnable.get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`Runnable.config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`Runnable.get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_prompts-7"></span>[`Runnable.get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-8"></span>[`Runnable.pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-9"></span>[`Runnable.pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-10"></span>[`Runnable.assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-batch-11"></span>[`Runnable.batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-12"></span>[`Runnable.batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-13"></span>[`Runnable.abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-14"></span>[`Runnable.abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-astream_log-15"></span>[`Runnable.astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-transform-16"></span>[`Runnable.transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-17"></span>[`Runnable.atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-18"></span>[`Runnable.bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_listeners-19"></span>[`Runnable.with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-20"></span>[`Runnable.with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-21"></span>[`Runnable.with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-22"></span>[`Runnable.with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-23"></span>[`Runnable.map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-24"></span>[`Runnable.with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-25"></span>[`Runnable.as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)
