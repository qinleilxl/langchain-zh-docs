---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler"
title: "LogStreamCallbackHandler"
qualifiedName: "langchain_core.tracers.log_stream.LogStreamCallbackHandler"
descriptionZh: "将运行日志以补丁形式写入流的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L233"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将运行日志以补丁形式写入流的追踪器。

迭代处理器会得到连续的 `RunLogPatch`。根运行的状态单独记录，不受子运行筛选条件控制。子运行默认全部纳入；指定纳入条件后，至少匹配一项才会被纳入，然后再应用所有排除条件。

## 签名 {#signature}

~~~python
def __init__(
    self,
    *,
    auto_close: bool = True,
    include_names: Sequence[str] | None = None,
    include_types: Sequence[str] | None = None,
    include_tags: Sequence[str] | None = None,
    exclude_names: Sequence[str] | None = None,
    exclude_types: Sequence[str] | None = None,
    exclude_tags: Sequence[str] | None = None,
    # Schema format is for internal use only.
    _schema_format: Literal["original", "streaming_events"] = "streaming_events",
) -> None:
~~~

## 参数 {#parameters}

- <span id="auto_close"></span>`auto_close: bool`：根运行结束时是否关闭日志流。
- <span id="include_names"></span>`include_names: Sequence[str] | None`：只纳入名称匹配的 `Runnable` 运行。
- <span id="include_types"></span>`include_types: Sequence[str] | None`：只纳入类型匹配的 `Runnable` 运行。
- <span id="include_tags"></span>`include_tags: Sequence[str] | None`：只纳入至少有一个标签匹配的 `Runnable` 运行。
- <span id="exclude_names"></span>`exclude_names: Sequence[str] | None`：排除名称匹配的 `Runnable` 运行。
- <span id="exclude_types"></span>`exclude_types: Sequence[str] | None`：排除类型匹配的 `Runnable` 运行。
- <span id="exclude_tags"></span>`exclude_tags: Sequence[str] | None`：排除带有任一匹配标签的 `Runnable` 运行。
- <span id="_schema_format"></span>`_schema_format: Literal['original', 'streaming_events']`：主要改变输入和输出的处理方式。**仅供内部使用，此 API 将来会变更。** 现有追踪器使用的 `'original'` 格式在输入和输出方面并不完全一致。`'streaming_events'` 用于内部支持流式事件，今后可能有调整，也可能被专门的异步事件追踪器取代。

## 基类 {#extends}

[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)、`_StreamingCallbackHandler[Any]`

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 异常 {#raises}

`ValueError`：传入不受支持的内部日志格式。

## 属性 {#properties}

- <span id="member-auto_close-0"></span>[`auto_close`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/auto_close)：是否在根运行结束时自动关闭日志流。构造参数默认开启。
- <span id="member-include_names-1"></span>[`include_names`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/include_names)：要纳入日志的 `Runnable` 的名称。为 `None` 时不限制名称。
- <span id="member-include_types-2"></span>[`include_types`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/include_types)：要纳入日志的运行类型。为 `None` 时不限制类型。
- <span id="member-include_tags-3"></span>[`include_tags`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/include_tags)：用于纳入运行的标签集合。至少一个标签匹配即可满足该项条件。
- <span id="member-exclude_names-4"></span>[`exclude_names`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/exclude_names)：应从日志排除的运行名称。
- <span id="member-exclude_types-5"></span>[`exclude_types`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/exclude_types)：应从日志排除的运行类型。
- <span id="member-exclude_tags-6"></span>[`exclude_tags`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/exclude_tags)：应从日志排除的运行标签。只要存在一个匹配标签，就会排除该运行。
- <span id="member-lock-7"></span>[`lock`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/lock)：处理器用于为同名子运行分配日志键的线程锁。
- <span id="member-send_stream-8"></span>[`send_stream`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/send_stream)：供处理器将 `RunLogPatch` 写入内存队列的发送端。
- <span id="member-receive_stream-9"></span>[`receive_stream`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/receive_stream)：读取运行日志补丁的内存流接收端，供处理器的异步迭代使用。
- <span id="member-root_id-10"></span>[`root_id`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/root_id)：根运行的 UUID。处理器创建时为 `None`，首次收到运行创建事件后设置。

## 方法 {#methods}

- <span id="member-send-0"></span>[`send`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/send)：将一组操作作为一条运行日志补丁发送到流。
- <span id="member-tap_output_aiter-1"></span>[`tap_output_aiter`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/tap_output_aiter)：包装异步输出迭代器，在逐项产出原有输出的同时，将值写入运行日志。
- <span id="member-tap_output_iter-2"></span>[`tap_output_iter`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/tap_output_iter)：包装同步输出迭代器，在逐项产出原有输出的同时，将值写入运行日志。
- <span id="member-include_run-3"></span>[`include_run`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/include_run)：判断是否将某次运行纳入子运行日志。

## 继承自 `BaseTracer` {#inherited-basetracer}

- <span id="inherited-BaseTracer-on_chat_model_start-0"></span>[`on_chat_model_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chat_model_start)：聊天模型开始运行时触发。
- <span id="inherited-BaseTracer-on_llm_start-1"></span>[`on_llm_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_start)：文本 LLM 开始运行时触发。
- <span id="inherited-BaseTracer-on_llm_new_token-2"></span>[`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_new_token)：模型产生新的 token 时触发。
- <span id="inherited-BaseTracer-on_retry-3"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retry)：需要重试时触发。
- <span id="inherited-BaseTracer-on_llm_end-4"></span>[`on_llm_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_end)：模型成功结束时触发。
- <span id="inherited-BaseTracer-on_llm_error-5"></span>[`on_llm_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_error)：模型运行出错时触发。
- <span id="inherited-BaseTracer-on_chain_start-6"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_start)：链开始运行时触发。
- <span id="inherited-BaseTracer-on_chain_end-7"></span>[`on_chain_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_end)：链成功结束时触发。
- <span id="inherited-BaseTracer-on_chain_error-8"></span>[`on_chain_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_error)：链发生错误时触发。
- <span id="inherited-BaseTracer-on_tool_start-9"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_tool_start)：工具开始运行时触发。
- <span id="inherited-BaseTracer-on_tool_end-10"></span>[`on_tool_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_tool_end)：工具成功结束时触发。
- <span id="inherited-BaseTracer-on_tool_error-11"></span>[`on_tool_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_tool_error)：工具发生错误时触发。
- <span id="inherited-BaseTracer-on_retriever_start-12"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_start)：检索器开始运行时触发。
- <span id="inherited-BaseTracer-on_retriever_error-13"></span>[`on_retriever_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_error)：检索器发生错误时触发。
- <span id="inherited-BaseTracer-on_retriever_end-14"></span>[`on_retriever_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_end)：检索器返回结果时触发。

## 继承自 `BaseCallbackHandler` {#inherited-basecallbackhandler}

- <span id="inherited-BaseCallbackHandler-raise_error-0"></span>[`raise_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/raise_error)：是否向调用方传播回调异常。
- <span id="inherited-BaseCallbackHandler-run_inline-1"></span>[`run_inline`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/run_inline)：是否内联执行回调。
- <span id="inherited-BaseCallbackHandler-ignore_llm-2"></span>[`ignore_llm`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_llm)：是否忽略 LLM 事件。
- <span id="inherited-BaseCallbackHandler-ignore_retry-3"></span>[`ignore_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retry)：是否忽略重试事件。
- <span id="inherited-BaseCallbackHandler-ignore_chain-4"></span>[`ignore_chain`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chain)：是否忽略链事件。
- <span id="inherited-BaseCallbackHandler-ignore_agent-5"></span>[`ignore_agent`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_agent)：是否忽略智能体事件。
- <span id="inherited-BaseCallbackHandler-ignore_retriever-6"></span>[`ignore_retriever`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retriever)：是否忽略检索器事件。
- <span id="inherited-BaseCallbackHandler-ignore_chat_model-7"></span>[`ignore_chat_model`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chat_model)：是否忽略聊天模型事件。
- <span id="inherited-BaseCallbackHandler-ignore_custom_event-8"></span>[`ignore_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_custom_event)：是否忽略自定义事件。

## 继承自 `LLMManagerMixin` {#inherited-llmmanagermixin}

- <span id="inherited-LLMManagerMixin-on_llm_new_token-0"></span>[`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_new_token)：模型产生新的 token 时触发。
- <span id="inherited-LLMManagerMixin-on_llm_end-1"></span>[`on_llm_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_end)：模型成功结束时触发。
- <span id="inherited-LLMManagerMixin-on_llm_error-2"></span>[`on_llm_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_error)：模型运行出错时触发。
- <span id="inherited-LLMManagerMixin-on_stream_event-3"></span>[`on_stream_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)：收到流式事件时触发。

## 继承自 `ChainManagerMixin` {#inherited-chainmanagermixin}

- <span id="inherited-ChainManagerMixin-on_chain_end-0"></span>[`on_chain_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_chain_end)：链成功结束时触发。
- <span id="inherited-ChainManagerMixin-on_chain_error-1"></span>[`on_chain_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_chain_error)：链发生错误时触发。
- <span id="inherited-ChainManagerMixin-on_agent_action-2"></span>[`on_agent_action`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_agent_action)：智能体决定执行某项操作时触发。
- <span id="inherited-ChainManagerMixin-on_agent_finish-3"></span>[`on_agent_finish`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_agent_finish)：智能体完成执行时触发。

## 继承自 `ToolManagerMixin` {#inherited-toolmanagermixin}

- <span id="inherited-ToolManagerMixin-on_tool_end-0"></span>[`on_tool_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin/on_tool_end)：工具成功结束时触发。
- <span id="inherited-ToolManagerMixin-on_tool_error-1"></span>[`on_tool_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin/on_tool_error)：工具发生错误时触发。

## 继承自 `RetrieverManagerMixin` {#inherited-retrievermanagermixin}

- <span id="inherited-RetrieverManagerMixin-on_retriever_error-0"></span>[`on_retriever_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_error)：检索器发生错误时触发。
- <span id="inherited-RetrieverManagerMixin-on_retriever_end-1"></span>[`on_retriever_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_end)：检索器返回结果时触发。

## 继承自 `CallbackManagerMixin` {#inherited-callbackmanagermixin}

- <span id="inherited-CallbackManagerMixin-on_llm_start-0"></span>[`on_llm_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_llm_start)：文本 LLM 开始运行时触发。
- <span id="inherited-CallbackManagerMixin-on_chat_model_start-1"></span>[`on_chat_model_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chat_model_start)：聊天模型开始运行时触发。
- <span id="inherited-CallbackManagerMixin-on_retriever_start-2"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)：检索器开始运行时触发。
- <span id="inherited-CallbackManagerMixin-on_chain_start-3"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chain_start)：链开始运行时触发。
- <span id="inherited-CallbackManagerMixin-on_tool_start-4"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)：工具开始运行时触发。

## 继承自 `RunManagerMixin` {#inherited-runmanagermixin}

- <span id="inherited-RunManagerMixin-on_text-0"></span>[`on_text`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_text)：收到文本时触发。
- <span id="inherited-RunManagerMixin-on_retry-1"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)：需要重试时触发。
- <span id="inherited-RunManagerMixin-on_custom_event-2"></span>[`on_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)：收到应用派发的自定义事件时触发。
