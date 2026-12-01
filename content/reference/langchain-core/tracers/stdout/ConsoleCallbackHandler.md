---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/stdout/ConsoleCallbackHandler"
title: "ConsoleCallbackHandler"
qualifiedName: "langchain_core.tracers.stdout.ConsoleCallbackHandler"
descriptionZh: "将追踪消息打印到控制台的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/stdout.py#L198"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将追踪消息打印到控制台的追踪器。

它以内置函数 `print` 作为 `FunctionCallbackHandler` 的回调。

## 签名 {#signature}

~~~python
def __init__(self, **kwargs: Any) -> None:
~~~

## 参数 {#parameters}

- `**kwargs: Any`：转发给基类的其他关键字参数。

## 基类 {#extends}

[`FunctionCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler)

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/tracers/stdout/ConsoleCallbackHandler/name)：该控制台追踪器的名称，值为 `console_callback_handler`。

## 继承自 `FunctionCallbackHandler` {#inherited-functioncallbackhandler}

- <span id="inherited-FunctionCallbackHandler-function_callback-0"></span>[`function_callback`](https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler/function_callback)：接收格式化追踪信息的函数。每次调用接收一个 `str` 参数，不需要返回值。
- <span id="inherited-FunctionCallbackHandler-get_parents-0"></span>[`get_parents`](https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler/get_parents)：获取运行的所有可找到的祖先。
- <span id="inherited-FunctionCallbackHandler-get_breadcrumbs-1"></span>[`get_breadcrumbs`](https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler/get_breadcrumbs)：构造运行的层级路径（breadcrumbs）。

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
