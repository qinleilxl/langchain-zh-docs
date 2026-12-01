---
source: https://reference.langchain.com/python/langgraph/pregel/main
title: main
kind: module
descriptionZh: LangGraph 本地 Pregel 执行引擎及节点构建器。
qualifiedName: langgraph.pregel.main
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

LangGraph 本地 Pregel 执行引擎及节点构建器。

## 运行概览 {#overview}

[`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel) 按照 Pregel 的批量同步并行模型推进图：先选择被触发的节点，再并行执行这些节点，最后统一应用它们写入通道的值。写入只会在下一步对其他节点可见。直到没有可执行节点或触及执行限制，才结束运行。

## 参与者 {#actors}

[`PregelNode`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode) 是模型中的参与者。用 [`NodeBuilder`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder) 指定节点订阅的通道、执行的 Runnable 以及节点要写入的通道。

## 通道 {#channels}

通道负责在节点之间传递数据。每个通道定义自己的值类型、更新类型和应用更新的方式。

### 基础通道：LastValue 和 Topic {#basic-channels-lastvalue-and-topic}

`LastValue` 只保存最新写入的值。`Topic` 可传递多项值，也可设为跨步骤累积。

### 高级用法：上下文与聚合 {#advanced-channels-context-and-binaryoperatoraggregate}

`BinaryOperatorAggregate` 对当前值和收到的更新应用二元运算。运行时上下文通过 `context_schema` 声明并按次传入。

## 示例 {#examples}

参见 [`Pregel 示例`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel#examples)，包括单节点、多节点、主题通道、聚合与反馈循环。

此模块定义了 `NodeBuilder` 和 `Pregel`。目录中还列出供运行时使用的导入名称；链接指向其定义模块。

## 类 {#classes}

- <span id="member-AsyncQueue-0"></span>[`AsyncQueue`](https://reference.langchain.com/python/langgraph/_internal/_queue/AsyncQueue)
- <span id="member-SyncQueue-1"></span>[`SyncQueue`](https://reference.langchain.com/python/langgraph/_internal/_queue/SyncQueue)
- <span id="member-RunnableSeq-2"></span>[`RunnableSeq`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableSeq)
- <span id="member-DeprecatedKwargs-3"></span>[`DeprecatedKwargs`](https://reference.langchain.com/python/langgraph/_internal/_typing/DeprecatedKwargs)
- <span id="member-GraphInterruptEvent-4"></span>[`GraphInterruptEvent`](https://reference.langchain.com/python/langgraph/callbacks/GraphInterruptEvent)
- <span id="member-GraphResumeEvent-5"></span>[`GraphResumeEvent`](https://reference.langchain.com/python/langgraph/callbacks/GraphResumeEvent)
- <span id="member-BaseChannel-6"></span>[`BaseChannel`](https://reference.langchain.com/python/langgraph/channels/base/BaseChannel)
- <span id="member-DeltaChannel-7"></span>[`DeltaChannel`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel)
- <span id="member-Topic-8"></span>[`Topic`](https://reference.langchain.com/python/langgraph/channels/topic/Topic)
- <span id="member-ErrorCode-9"></span>[`ErrorCode`](https://reference.langchain.com/python/langgraph/errors/ErrorCode)
- <span id="member-GraphDrained-10"></span>[`GraphDrained`](https://reference.langchain.com/python/langgraph/errors/GraphDrained)
- <span id="member-GraphRecursionError-11"></span>[`GraphRecursionError`](https://reference.langchain.com/python/langgraph/errors/GraphRecursionError)
- <span id="member-InvalidUpdateError-12"></span>[`InvalidUpdateError`](https://reference.langchain.com/python/langgraph/errors/InvalidUpdateError)
- <span id="member-PregelTaskWrites-13"></span>[`PregelTaskWrites`](https://reference.langchain.com/python/langgraph/pregel/_algo/PregelTaskWrites)
- <span id="member-AsyncPregelLoop-14"></span>[`AsyncPregelLoop`](https://reference.langchain.com/python/langgraph/pregel/_loop/AsyncPregelLoop)
- <span id="member-SyncPregelLoop-15"></span>[`SyncPregelLoop`](https://reference.langchain.com/python/langgraph/pregel/_loop/SyncPregelLoop)
- <span id="member-StreamMessagesHandler-16"></span>[`StreamMessagesHandler`](https://reference.langchain.com/python/langgraph/pregel/_messages/StreamMessagesHandler)
- <span id="member-StreamMessagesHandlerV2-17"></span>[`StreamMessagesHandlerV2`](https://reference.langchain.com/python/langgraph/pregel/_messages/StreamMessagesHandlerV2)
- <span id="member-PregelNode-18"></span>[`PregelNode`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode)
- <span id="member-RetryPolicy-19"></span>[`RetryPolicy`](https://reference.langchain.com/python/langgraph/types/RetryPolicy)
- <span id="member-PregelRunner-20"></span>[`PregelRunner`](https://reference.langchain.com/python/langgraph/pregel/_runner/PregelRunner)
- <span id="member-StreamToolCallHandler-21"></span>[`StreamToolCallHandler`](https://reference.langchain.com/python/langgraph/pregel/_tools/StreamToolCallHandler)
- <span id="member-ChannelWrite-22"></span>[`ChannelWrite`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite)
- <span id="member-ChannelWriteEntry-23"></span>[`ChannelWriteEntry`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry)
- <span id="member-PregelProtocol-24"></span>[`PregelProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol)：描述 Pregel 类执行引擎应实现的同步、异步和状态操作的抽象基类。
- <span id="member-StreamProtocol-25"></span>[`StreamProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamProtocol)：把流式事件回调与它接收的输出模式组合在一起。
- <span id="member-RunControl-26"></span>[`RunControl`](https://reference.langchain.com/python/langgraph/runtime/RunControl)：请求单次图运行在安全边界有序停止。
- <span id="member-Runtime-27"></span>[`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime)
- <span id="member-ServerInfo-28"></span>[`ServerInfo`](https://reference.langchain.com/python/langgraph/runtime/ServerInfo)
- <span id="member-StreamMux-29"></span>[`StreamMux`](https://reference.langchain.com/python/langgraph/stream/_mux/StreamMux)
- <span id="member-StreamTransformer-30"></span>[`StreamTransformer`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer)
- <span id="member-AsyncGraphRunStream-31"></span>[`AsyncGraphRunStream`](https://reference.langchain.com/python/langgraph/stream/run_stream/AsyncGraphRunStream)
- <span id="member-GraphRunStream-32"></span>[`GraphRunStream`](https://reference.langchain.com/python/langgraph/stream/run_stream/GraphRunStream)
- <span id="member-LifecycleTransformer-33"></span>[`LifecycleTransformer`](https://reference.langchain.com/python/langgraph/stream/transformers/LifecycleTransformer)
- <span id="member-MessagesTransformer-34"></span>[`MessagesTransformer`](https://reference.langchain.com/python/langgraph/stream/transformers/MessagesTransformer)
- <span id="member-SubgraphTransformer-35"></span>[`SubgraphTransformer`](https://reference.langchain.com/python/langgraph/stream/transformers/SubgraphTransformer)
- <span id="member-ValuesTransformer-36"></span>[`ValuesTransformer`](https://reference.langchain.com/python/langgraph/stream/transformers/ValuesTransformer)
- <span id="member-CachePolicy-37"></span>[`CachePolicy`](https://reference.langchain.com/python/langgraph/types/CachePolicy)
- <span id="member-Command-38"></span>[`Command`](https://reference.langchain.com/python/langgraph/types/Command)：控制状态更新、后续路由或中断后恢复。
- <span id="member-GraphOutput-39"></span>[`GraphOutput`](https://reference.langchain.com/python/langgraph/types/GraphOutput)：包含最终输出及中断信息的 v2 返回对象。
- <span id="member-Interrupt-40"></span>[`Interrupt`](https://reference.langchain.com/python/langgraph/types/Interrupt)
- <span id="member-Send-41"></span>[`Send`](https://reference.langchain.com/python/langgraph/types/Send)
- <span id="member-StateSnapshot-42"></span>[`StateSnapshot`](https://reference.langchain.com/python/langgraph/types/StateSnapshot)：图在某个时刻保存的状态快照。
- <span id="member-StateUpdate-43"></span>[`StateUpdate`](https://reference.langchain.com/python/langgraph/types/StateUpdate)：一条按节点归属的图状态更新。
- <span id="member-TimeoutPolicy-44"></span>[`TimeoutPolicy`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy)
- <span id="member-LangGraphDeprecatedSinceV10-45"></span>[`LangGraphDeprecatedSinceV10`](https://reference.langchain.com/python/langgraph/warnings/LangGraphDeprecatedSinceV10)
- <span id="member-NodeBuilder-46"></span>[`NodeBuilder`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder)：用链式方法构建底层 Pregel 节点。
- <span id="member-Pregel-47"></span>[`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel)：LangGraph 应用的本地执行引擎，负责调度节点及通道更新。

## 引用的函数 {#functions}

- <span id="member-ensure_config-0"></span>[`ensure_config()`](https://reference.langchain.com/python/langgraph/_internal/_config/ensure_config)
- <span id="member-merge_configs-1"></span>[`merge_configs()`](https://reference.langchain.com/python/langgraph/_internal/_config/merge_configs)
- <span id="member-patch_checkpoint_map-2"></span>[`patch_checkpoint_map()`](https://reference.langchain.com/python/langgraph/_internal/_config/patch_checkpoint_map)
- <span id="member-patch_config-3"></span>[`patch_config()`](https://reference.langchain.com/python/langgraph/_internal/_config/patch_config)
- <span id="member-patch_configurable-4"></span>[`patch_configurable()`](https://reference.langchain.com/python/langgraph/_internal/_config/patch_configurable)
- <span id="member-recast_checkpoint_ns-5"></span>[`recast_checkpoint_ns()`](https://reference.langchain.com/python/langgraph/_internal/_config/recast_checkpoint_ns)
- <span id="member-create_model-6"></span>[`create_model()`](https://reference.langchain.com/python/langgraph/_internal/_pydantic/create_model)
- <span id="member-coerce_to_runnable-7"></span>[`coerce_to_runnable()`](https://reference.langchain.com/python/langgraph/_internal/_runnable/coerce_to_runnable)
- <span id="member-coerce_timeout_policy-8"></span>[`coerce_timeout_policy()`](https://reference.langchain.com/python/langgraph/_internal/_timeout/coerce_timeout_policy)
- <span id="member-get_async_graph_callback_manager_for_config-9"></span>[`get_async_graph_callback_manager_for_config()`](https://reference.langchain.com/python/langgraph/callbacks/get_async_graph_callback_manager_for_config)
- <span id="member-get_sync_graph_callback_manager_for_config-10"></span>[`get_sync_graph_callback_manager_for_config()`](https://reference.langchain.com/python/langgraph/callbacks/get_sync_graph_callback_manager_for_config)
- <span id="member-get_config-11"></span>[`get_config()`](https://reference.langchain.com/python/langgraph/config/get_config)
- <span id="member-create_error_message-12"></span>[`create_error_message()`](https://reference.langchain.com/python/langgraph/errors/create_error_message)
- <span id="member-apply_writes-13"></span>[`apply_writes()`](https://reference.langchain.com/python/langgraph/pregel/_algo/apply_writes)
- <span id="member-local_read-14"></span>[`local_read()`](https://reference.langchain.com/python/langgraph/pregel/_algo/local_read)
- <span id="member-prepare_next_tasks-15"></span>[`prepare_next_tasks()`](https://reference.langchain.com/python/langgraph/pregel/_algo/prepare_next_tasks)
- <span id="member-task_path_str-16"></span>[`task_path_str()`](https://reference.langchain.com/python/langgraph/pregel/_algo/task_path_str)
- <span id="member-identifier-17"></span>[`identifier()`](https://reference.langchain.com/python/langgraph/pregel/_call/identifier)
- <span id="member-achannels_from_checkpoint-18"></span>[`achannels_from_checkpoint()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/achannels_from_checkpoint)
- <span id="member-acheckpoint_superseded-19"></span>[`acheckpoint_superseded()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/acheckpoint_superseded)
- <span id="member-channels_from_checkpoint-20"></span>[`channels_from_checkpoint()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/channels_from_checkpoint)
- <span id="member-checkpoint_superseded-21"></span>[`checkpoint_superseded()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/checkpoint_superseded)
- <span id="member-copy_checkpoint-22"></span>[`copy_checkpoint()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/copy_checkpoint)
- <span id="member-create_checkpoint-23"></span>[`create_checkpoint()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/create_checkpoint)
- <span id="member-create_checkpoint_plan_for_update_state_api-24"></span>[`create_checkpoint_plan_for_update_state_api()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/create_checkpoint_plan_for_update_state_api)
- <span id="member-delta_channels_overwritten-25"></span>[`delta_channels_overwritten()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/delta_channels_overwritten)
- <span id="member-delta_channels_with_pending_writes-26"></span>[`delta_channels_with_pending_writes()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/delta_channels_with_pending_writes)
- <span id="member-empty_checkpoint-27"></span>[`empty_checkpoint()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/empty_checkpoint)
- <span id="member-get_updated_channels_from_tasks-28"></span>[`get_updated_channels_from_tasks()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/get_updated_channels_from_tasks)
- <span id="member-put_writes_accepts_task_path-29"></span>[`put_writes_accepts_task_path()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/put_writes_accepts_task_path)
- <span id="member-versions_seen_without_bumps-30"></span>[`versions_seen_without_bumps()`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/versions_seen_without_bumps)
- <span id="member-draw_graph-31"></span>[`draw_graph()`](https://reference.langchain.com/python/langgraph/pregel/_draw/draw_graph)
- <span id="member-map_input-32"></span>[`map_input()`](https://reference.langchain.com/python/langgraph/pregel/_io/map_input)
- <span id="member-read_channels-33"></span>[`read_channels()`](https://reference.langchain.com/python/langgraph/pregel/_io/read_channels)
- <span id="member-ensure_message_ids-34"></span>[`ensure_message_ids()`](https://reference.langchain.com/python/langgraph/pregel/_messages/ensure_message_ids)
- <span id="member-read_task_statuses-35"></span>[`read_task_statuses()`](https://reference.langchain.com/python/langgraph/pregel/_task_status/read_task_statuses)
- <span id="member-get_new_channel_versions-36"></span>[`get_new_channel_versions()`](https://reference.langchain.com/python/langgraph/pregel/_utils/get_new_channel_versions)
- <span id="member-validate_timeout_supported-37"></span>[`validate_timeout_supported()`](https://reference.langchain.com/python/langgraph/pregel/_utils/validate_timeout_supported)
- <span id="member-validate_graph-38"></span>[`validate_graph()`](https://reference.langchain.com/python/langgraph/pregel/_validate/validate_graph)
- <span id="member-validate_keys-39"></span>[`validate_keys()`](https://reference.langchain.com/python/langgraph/pregel/_validate/validate_keys)
- <span id="member-get_bolded_text-40"></span>[`get_bolded_text()`](https://reference.langchain.com/python/langgraph/pregel/debug/get_bolded_text)
- <span id="member-get_colored_text-41"></span>[`get_colored_text()`](https://reference.langchain.com/python/langgraph/pregel/debug/get_colored_text)
- <span id="member-tasks_w_writes-42"></span>[`tasks_w_writes()`](https://reference.langchain.com/python/langgraph/pregel/debug/tasks_w_writes)
- <span id="member-ensure_valid_checkpointer-43"></span>[`ensure_valid_checkpointer()`](https://reference.langchain.com/python/langgraph/types/ensure_valid_checkpointer)

## 属性与类型 {#properties}

- <span id="member-CACHE_NS_WRITES-0"></span>[`CACHE_NS_WRITES`](https://reference.langchain.com/python/langgraph/_internal/_constants/CACHE_NS_WRITES)
- <span id="member-CONF-1"></span>[`CONF`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONF)
- <span id="member-CONFIG_KEY_CACHE-2"></span>[`CONFIG_KEY_CACHE`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CACHE)
- <span id="member-CONFIG_KEY_CHECKPOINT_ID-3"></span>[`CONFIG_KEY_CHECKPOINT_ID`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CHECKPOINT_ID)
- <span id="member-CONFIG_KEY_CHECKPOINT_NS-4"></span>[`CONFIG_KEY_CHECKPOINT_NS`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CHECKPOINT_NS)
- <span id="member-CONFIG_KEY_CHECKPOINTER-5"></span>[`CONFIG_KEY_CHECKPOINTER`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CHECKPOINTER)
- <span id="member-CONFIG_KEY_DURABILITY-6"></span>[`CONFIG_KEY_DURABILITY`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_DURABILITY)
- <span id="member-CONFIG_KEY_NODE_FINISHED-7"></span>[`CONFIG_KEY_NODE_FINISHED`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_NODE_FINISHED)
- <span id="member-CONFIG_KEY_READ-8"></span>[`CONFIG_KEY_READ`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_READ)
- <span id="member-CONFIG_KEY_RUNNER_SUBMIT-9"></span>[`CONFIG_KEY_RUNNER_SUBMIT`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_RUNNER_SUBMIT)
- <span id="member-CONFIG_KEY_RUNTIME-10"></span>[`CONFIG_KEY_RUNTIME`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_RUNTIME)
- <span id="member-CONFIG_KEY_SEND-11"></span>[`CONFIG_KEY_SEND`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_SEND)
- <span id="member-CONFIG_KEY_STREAM-12"></span>[`CONFIG_KEY_STREAM`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_STREAM)
- <span id="member-CONFIG_KEY_STREAM_MESSAGES_V2-13"></span>[`CONFIG_KEY_STREAM_MESSAGES_V2`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_STREAM_MESSAGES_V2)
- <span id="member-CONFIG_KEY_TASK_ID-14"></span>[`CONFIG_KEY_TASK_ID`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_TASK_ID)
- <span id="member-CONFIG_KEY_THREAD_ID-15"></span>[`CONFIG_KEY_THREAD_ID`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_THREAD_ID)
- <span id="member-INPUT-16"></span>[`INPUT`](https://reference.langchain.com/python/langgraph/_internal/_constants/INPUT)
- <span id="member-INTERRUPT-17"></span>[`INTERRUPT`](https://reference.langchain.com/python/langgraph/_internal/_constants/INTERRUPT)
- <span id="member-NS_END-18"></span>[`NS_END`](https://reference.langchain.com/python/langgraph/_internal/_constants/NS_END)
- <span id="member-NS_SEP-19"></span>[`NS_SEP`](https://reference.langchain.com/python/langgraph/_internal/_constants/NS_SEP)
- <span id="member-NULL_TASK_ID-20"></span>[`NULL_TASK_ID`](https://reference.langchain.com/python/langgraph/_internal/_constants/NULL_TASK_ID)
- <span id="member-PUSH-21"></span>[`PUSH`](https://reference.langchain.com/python/langgraph/_internal/_constants/PUSH)
- <span id="member-TASKS-22"></span>[`TASKS`](https://reference.langchain.com/python/langgraph/_internal/_constants/TASKS)
- <span id="member-MISSING-23"></span>[`MISSING`](https://reference.langchain.com/python/langgraph/_internal/_typing/MISSING)
- <span id="member-END-24"></span>[`END`](https://reference.langchain.com/python/langgraph/constants/END)
- <span id="member-ManagedValueSpec-25"></span>[`ManagedValueSpec`](https://reference.langchain.com/python/langgraph/managed/base/ManagedValueSpec)
- <span id="member-DEFAULT_BOUND-26"></span>[`DEFAULT_BOUND`](https://reference.langchain.com/python/langgraph/pregel/_read/DEFAULT_BOUND)
- <span id="member-StreamChunk-27"></span>[`StreamChunk`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamChunk)：内部流式事件的三元组，依次包含命名空间、输出模式名和数据。
- <span id="member-DEFAULT_RUNTIME-28"></span>[`DEFAULT_RUNTIME`](https://reference.langchain.com/python/langgraph/runtime/DEFAULT_RUNTIME)
- <span id="member-All-29"></span>[`All`](https://reference.langchain.com/python/langgraph/types/All)：在相关配置中用 `"*"` 代表所有节点。
- <span id="member-Durability-30"></span>[`Durability`](https://reference.langchain.com/python/langgraph/types/Durability)：检查点持久化模式：`"sync"`、`"async"` 或 `"exit"`。
- <span id="member-StreamMode-31"></span>[`StreamMode`](https://reference.langchain.com/python/langgraph/types/StreamMode)：用于选择图运行中的输出类型。
- <span id="member-StreamPart-32"></span>[`StreamPart`](https://reference.langchain.com/python/langgraph/types/StreamPart)：统一的 v2 流式片段类型。
- <span id="member-ContextT-33"></span>[`ContextT`](https://reference.langchain.com/python/langgraph/typing/ContextT)：运行时上下文的类型参数。
- <span id="member-InputT-34"></span>[`InputT`](https://reference.langchain.com/python/langgraph/typing/InputT)：图输入的类型参数。
- <span id="member-OutputT-35"></span>[`OutputT`](https://reference.langchain.com/python/langgraph/typing/OutputT)：图输出的类型参数。
- <span id="member-StateT-36"></span>[`StateT`](https://reference.langchain.com/python/langgraph/typing/StateT)：图状态的类型参数。

## 类型别名 {#type-aliases}

- <span id="member-RunnableLike-0"></span>[`RunnableLike`](https://reference.langchain.com/python/langgraph/_internal/_runnable/RunnableLike)
- <span id="member-Checkpointer-1"></span>[`Checkpointer`](https://reference.langchain.com/python/langgraph/types/Checkpointer)：设置检查点保存器或其继承、禁用行为的类型。
