---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler"
title: "EvaluatorCallbackHandler"
qualifiedName: "langchain_core.tracers.evaluation.EvaluatorCallbackHandler"
descriptionZh: "在持久化运行时调用运行评估器的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L38"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在持久化运行时调用运行评估器的追踪器。

基类在根运行结束时触发评估。处理器会复制运行并关联指定的参考示例，再用每个评估器生成结果，并通过 LangSmith 客户端记录反馈。|`max_concurrency` 为 `None` 时使用共享线程池，大于 0 时创建独立线程池，其余情况在当前线程中执行。默认在运行没有输出时跳过评估。

## 签名 {#signature}

~~~python
def __init__(
    self,
    evaluators: Sequence[langsmith.RunEvaluator],
    client: langsmith.Client | None = None,
    example_id: UUID | str | None = None,
    skip_unfinished: bool = True,  # noqa: FBT001,FBT002
    project_name: str | None = "evaluators",
    max_concurrency: int | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- <span id="evaluators"></span>`evaluators: Sequence[langsmith.RunEvaluator]`：要应用于所有顶层运行的评估器序列。
- <span id="client"></span>`client: langsmith.Client | None`：评估所用的 LangSmith 客户端。未指定时使用 `get_client()` 提供的客户端。
- <span id="example_id"></span>`example_id: UUID | str | None`：要与运行关联的参考示例 ID。
- <span id="skip_unfinished"></span>`skip_unfinished: bool`：是否跳过未完成的运行，固定版本以运行没有输出为准。
- <span id="project_name"></span>`project_name: str | None`：用于组织评估链运行的 LangSmith 项目名。
- <span id="max_concurrency"></span>`max_concurrency: int | None`：同时运行的评估的最大数量。`None` 使用共享线程池，正数创建指定大小的线程池，零或负数同步执行。
- `**kwargs: Any`：转发给基类的其他关键字参数。

## 基类 {#extends}

[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/name)：用于标识评估回调处理器的名称，值为 `evaluator_callback_handler`。
- <span id="member-example_id-1"></span>[`example_id`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/example_id)：与待评估运行关联的示例 ID。构造时可传入 UUID 字符串或 `UUID`；未指定时为 `None`。
- <span id="member-client-2"></span>[`client`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/client)：用于评估运行的 LangSmith 客户端实例，例如读取参考示例和提交评估反馈。
- <span id="member-evaluators-3"></span>[`evaluators`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/evaluators)：将要执行的运行评估器序列。持久化根运行时会逐个提交这些评估器。
- <span id="member-executor-4"></span>[`executor`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/executor)：运行评估器的线程池执行器。若为 `None`，评估在调用线程中直接执行。
- <span id="member-futures-5"></span>[`futures`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/futures)：保存正在执行的评估任务的 Future 弱引用集合。
- <span id="member-skip_unfinished-6"></span>[`skip_unfinished`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/skip_unfinished)：控制是否跳过尚未完成或出错的运行。默认启用；固定版本实际以运行是否具有非空输出作为判断依据。
- <span id="member-project_name-7"></span>[`project_name`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/project_name)：保存评估链自身运行记录的 LangSmith 项目名。构造参数的默认值为 `"evaluators"`。
- <span id="member-logged_eval_results-8"></span>[`logged_eval_results`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/logged_eval_results)：已记录的评估结果。以运行 ID 和参考示例 ID 的字符串组成元组作为键，每个键可以累积多个 `EvaluationResult`。
- <span id="member-lock-9"></span>[`lock`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/lock)：用于保护 `logged_eval_results` 写入的线程锁。

## 方法 {#methods}

- <span id="member-wait_for_futures-0"></span>[`wait_for_futures`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/wait_for_futures)：等待此处理器跟踪的所有 Future 完成。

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
