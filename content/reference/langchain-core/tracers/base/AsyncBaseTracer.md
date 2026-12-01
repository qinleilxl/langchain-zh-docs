---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer"
title: "AsyncBaseTracer"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer"
descriptionZh: "异步追踪器的基础接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L551"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步追踪器的基础接口。

负责异步回调的运行生命周期。启动或结束追踪时，内部生命周期处理与对应类型的回调钩子并行执行，钩子不应依赖其完成顺序。子类需实现异步的 `_persist_run()`。

## 签名 {#signature}

~~~python
def __init__(
    self,
    *,
    _schema_format: Literal[
        "original", "streaming_events", "original+chat"
    ] = "original",
    run_map: dict[str, Run] | None = None,
    order_map: dict[UUID, tuple[UUID, str]] | None = None,
    _external_run_ids: dict[str, int] | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `_schema_format: Literal['original', 'streaming_events', 'original+chat']`：内部输入和输出格式，将来可能改动。`original` 是旧式追踪格式，输入和输出处理并不完全一致。`streaming_events` 用于内部支持流式事件，未来可能调整或被专用异步追踪器取代。`original+chat` 与 `original` 相同，但不会因调用 `on_chat_model_start` 抛出属性错误。
- `run_map: dict[str, Run] | None`：可选的共享运行映射，按运行 ID 字符串索引。
- `order_map: dict[UUID, tuple[UUID, str]] | None`：可选的共享排序映射，按运行 UUID 保存追踪 ID 与层级顺序。
- `_external_run_ids: dict[str, int] | None`：供内部使用的共享字典，按外部注入的运行 ID 记录活跃子运行数量。
- `**kwargs: Any`：转发给回调基类的其他关键字参数。

## 基类 {#extends}

`_TracerCore`、[`AsyncCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler)、`ABC`

## 构造方式 {#constructors}

上方是从 `_TracerCore` 继承的构造方法签名。抽象基类应通过子类实例使用。

## 方法 {#methods}

- <span id="member-on_chat_model_start-0"></span>[`on_chat_model_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chat_model_start)：为聊天模型运行启动追踪。
- <span id="member-on_llm_start-1"></span>[`on_llm_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_start)：为文本 LLM 运行启动追踪。
- <span id="member-on_llm_new_token-2"></span>[`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_new_token)：模型输出新的 token 时更新运行。
- <span id="member-on_retry-3"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retry)：重试回调触发时更新运行。
- <span id="member-on_llm_end-4"></span>[`on_llm_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_end)：结束 LLM 或聊天模型的追踪。
- <span id="member-on_llm_error-5"></span>[`on_llm_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_error)：处理模型运行中的异常。
- <span id="member-on_chain_start-6"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_start)：为链运行启动追踪。
- <span id="member-on_chain_end-7"></span>[`on_chain_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_end)：完成链运行的追踪。
- <span id="member-on_chain_error-8"></span>[`on_chain_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_error)：处理链运行中的异常。
- <span id="member-on_tool_start-9"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_start)：为工具运行启动追踪。
- <span id="member-on_tool_end-10"></span>[`on_tool_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_end)：完成工具运行的追踪。
- <span id="member-on_tool_error-11"></span>[`on_tool_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_error)：处理工具运行中的异常。
- <span id="member-on_retriever_start-12"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_start)：检索器开始运行时建立追踪。
- <span id="member-on_retriever_error-13"></span>[`on_retriever_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_error)：检索器出错时处理追踪。
- <span id="member-on_retriever_end-14"></span>[`on_retriever_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_end)：检索器完成时结束追踪。

## 继承自 `AsyncCallbackHandler` {#inherited-asynccallbackhandler}

- <span id="inherited-AsyncCallbackHandler-on_stream_event-0"></span>[`on_stream_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_stream_event)：收到流式事件时触发。
- <span id="inherited-AsyncCallbackHandler-on_text-1"></span>[`on_text`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_text)：收到文本时触发。
- <span id="inherited-AsyncCallbackHandler-on_agent_action-2"></span>[`on_agent_action`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_agent_action)：智能体决定执行某项操作时触发。
- <span id="inherited-AsyncCallbackHandler-on_agent_finish-3"></span>[`on_agent_finish`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_agent_finish)：智能体完成执行时触发。
- <span id="inherited-AsyncCallbackHandler-on_custom_event-4"></span>[`on_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_custom_event)：收到应用派发的自定义事件时触发。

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

- <span id="inherited-LLMManagerMixin-on_stream_event-0"></span>[`on_stream_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)：收到流式事件时触发。

## 继承自 `ChainManagerMixin` {#inherited-chainmanagermixin}

- <span id="inherited-ChainManagerMixin-on_agent_action-0"></span>[`on_agent_action`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_agent_action)：智能体决定执行某项操作时触发。
- <span id="inherited-ChainManagerMixin-on_agent_finish-1"></span>[`on_agent_finish`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_agent_finish)：智能体完成执行时触发。

## 继承自 `RunManagerMixin` {#inherited-runmanagermixin}

- <span id="inherited-RunManagerMixin-on_text-0"></span>[`on_text`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_text)：收到文本时触发。
- <span id="inherited-RunManagerMixin-on_custom_event-1"></span>[`on_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)：收到应用派发的自定义事件时触发。
