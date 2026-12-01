---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncRootListenersTracer"
title: "AsyncRootListenersTracer"
qualifiedName: "langchain_core.tracers.root_listeners.AsyncRootListenersTracer"
descriptionZh: "在根运行开始、成功结束或出错时调用异步监听器的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/root_listeners.py#L78"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在根运行开始、成功结束或出错时调用异步监听器的追踪器。

第一次收到运行创建事件时记下根运行 ID，并等待开始监听器完成。此后只等待同一个根运行的结束或错误监听器；子运行不会触发这些监听器。

## 签名 {#signature}

~~~python
def __init__(
    self,
    *,
    config: RunnableConfig,
    on_start: AsyncListener | None,
    on_end: AsyncListener | None,
    on_error: AsyncListener | None,
) -> None:
~~~

## 参数 {#parameters}

- <span id="config"></span>`config: RunnableConfig`：此 `Runnable` 的配置。
- <span id="on_start"></span>`on_start: AsyncListener | None`：在根运行开始时调用的监听器；传 `None` 可跳过。
- <span id="on_end"></span>`on_end: AsyncListener | None`：在根运行成功结束时调用的监听器；传 `None` 可跳过。
- <span id="on_error"></span>`on_error: AsyncListener | None`：在根运行出错时调用的监听器；传 `None` 可跳过。

## 基类 {#extends}

[`AsyncBaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer)

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 属性 {#properties}

- <span id="member-log_missing_parent-0"></span>[`log_missing_parent`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncRootListenersTracer/log_missing_parent)：是否在找不到父运行时记录日志。此追踪器将其设为 `False`，不会为缺失的父运行写入这条诊断日志。
- <span id="member-config-1"></span>[`config`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncRootListenersTracer/config)：交给监听器的 `RunnableConfig`。支持第二个参数的监听器可以接收该配置。
- <span id="member-root_id-2"></span>[`root_id`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncRootListenersTracer/root_id)：首次观察到的根运行的 ID。处理器创建时为 `None`。

## 继承自 `AsyncBaseTracer` {#inherited-asyncbasetracer}

- <span id="inherited-AsyncBaseTracer-on_chat_model_start-0"></span>[`on_chat_model_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chat_model_start)：聊天模型开始运行时触发。
- <span id="inherited-AsyncBaseTracer-on_llm_start-1"></span>[`on_llm_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_start)：文本 LLM 开始运行时触发。
- <span id="inherited-AsyncBaseTracer-on_llm_new_token-2"></span>[`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_new_token)：模型产生新的 token 时触发。
- <span id="inherited-AsyncBaseTracer-on_retry-3"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retry)：需要重试时触发。
- <span id="inherited-AsyncBaseTracer-on_llm_end-4"></span>[`on_llm_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_end)：模型成功结束时触发。
- <span id="inherited-AsyncBaseTracer-on_llm_error-5"></span>[`on_llm_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_error)：模型运行出错时触发。
- <span id="inherited-AsyncBaseTracer-on_chain_start-6"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_start)：链开始运行时触发。
- <span id="inherited-AsyncBaseTracer-on_chain_end-7"></span>[`on_chain_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_end)：链成功结束时触发。
- <span id="inherited-AsyncBaseTracer-on_chain_error-8"></span>[`on_chain_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_error)：链发生错误时触发。
- <span id="inherited-AsyncBaseTracer-on_tool_start-9"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_start)：工具开始运行时触发。
- <span id="inherited-AsyncBaseTracer-on_tool_end-10"></span>[`on_tool_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_end)：工具成功结束时触发。
- <span id="inherited-AsyncBaseTracer-on_tool_error-11"></span>[`on_tool_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_error)：工具发生错误时触发。
- <span id="inherited-AsyncBaseTracer-on_retriever_start-12"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_start)：检索器开始运行时触发。
- <span id="inherited-AsyncBaseTracer-on_retriever_error-13"></span>[`on_retriever_error`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_error)：检索器发生错误时触发。
- <span id="inherited-AsyncBaseTracer-on_retriever_end-14"></span>[`on_retriever_end`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_end)：检索器返回结果时触发。

## 继承自 `AsyncCallbackHandler` {#inherited-asynccallbackhandler}

- <span id="inherited-AsyncCallbackHandler-on_llm_start-0"></span>[`on_llm_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_start)：文本 LLM 开始运行时触发。
- <span id="inherited-AsyncCallbackHandler-on_chat_model_start-1"></span>[`on_chat_model_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_chat_model_start)：聊天模型开始运行时触发。
- <span id="inherited-AsyncCallbackHandler-on_llm_new_token-2"></span>[`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_new_token)：模型产生新的 token 时触发。
- <span id="inherited-AsyncCallbackHandler-on_llm_end-3"></span>[`on_llm_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_end)：模型成功结束时触发。
- <span id="inherited-AsyncCallbackHandler-on_llm_error-4"></span>[`on_llm_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_error)：模型运行出错时触发。
- <span id="inherited-AsyncCallbackHandler-on_stream_event-5"></span>[`on_stream_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_stream_event)：收到流式事件时触发。
- <span id="inherited-AsyncCallbackHandler-on_chain_start-6"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_chain_start)：链开始运行时触发。
- <span id="inherited-AsyncCallbackHandler-on_chain_end-7"></span>[`on_chain_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_chain_end)：链成功结束时触发。
- <span id="inherited-AsyncCallbackHandler-on_chain_error-8"></span>[`on_chain_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_chain_error)：链发生错误时触发。
- <span id="inherited-AsyncCallbackHandler-on_tool_start-9"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_tool_start)：工具开始运行时触发。
- <span id="inherited-AsyncCallbackHandler-on_tool_end-10"></span>[`on_tool_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_tool_end)：工具成功结束时触发。
- <span id="inherited-AsyncCallbackHandler-on_tool_error-11"></span>[`on_tool_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_tool_error)：工具发生错误时触发。
- <span id="inherited-AsyncCallbackHandler-on_text-12"></span>[`on_text`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_text)：收到文本时触发。
- <span id="inherited-AsyncCallbackHandler-on_retry-13"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_retry)：需要重试时触发。
- <span id="inherited-AsyncCallbackHandler-on_agent_action-14"></span>[`on_agent_action`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_agent_action)：智能体决定执行某项操作时触发。
- <span id="inherited-AsyncCallbackHandler-on_agent_finish-15"></span>[`on_agent_finish`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_agent_finish)：智能体完成执行时触发。
- <span id="inherited-AsyncCallbackHandler-on_retriever_start-16"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_retriever_start)：检索器开始运行时触发。
- <span id="inherited-AsyncCallbackHandler-on_retriever_end-17"></span>[`on_retriever_end`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_retriever_end)：检索器返回结果时触发。
- <span id="inherited-AsyncCallbackHandler-on_retriever_error-18"></span>[`on_retriever_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_retriever_error)：检索器发生错误时触发。
- <span id="inherited-AsyncCallbackHandler-on_custom_event-19"></span>[`on_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_custom_event)：收到应用派发的自定义事件时触发。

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
