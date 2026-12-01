---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer"
title: "LangChainTracer"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer"
descriptionZh: "将运行记录发送到 LangSmith 的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L137"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将运行记录发送到 LangSmith 的追踪器。

上游将该类描述为通过 HTTP `POST` 向 LangChain 端点发送记录的 `SharedTracer` 实现；固定源码中的直接基类为 `BaseTracer`。该实现记录调用的开始、结束或错误，并将相关的运行信息传给 LangSmith 客户端。

## 签名 {#signature}

~~~python
def __init__(
    self,
    example_id: UUID | str | None = None,
    project_name: str | None = None,
    client: Client | None = None,
    tags: list[str] | None = None,
    *,
    metadata: Mapping[str, str] | None = None,
    address: AgentAddress | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- <span id="example_id"></span>`example_id: UUID | str | None`：与根运行关联的参考示例 ID。
- <span id="project_name"></span>`project_name: str | None`：LangSmith 项目名称。如果没有显式指定目的地，会从 LangSmith 配置和环境中一并解析项目与 `address`。
- <span id="client"></span>`client: Client | None`：LangSmith 客户端。默认使用全局缓存的客户端。
- <span id="tags"></span>`tags: list[str] | None`：追踪器额外附加的标签。缺省时使用空列表。
- <span id="metadata"></span>`metadata: Mapping[str, str] | None`：为运行中尚未设置的键提供的附加元数据。默认值为 `None`。
- <span id="address"></span>`address: AgentAddress | None`：用于代替项目接收轨迹的 LangSmith Agent 地址。**Beta：**工作区必须启用 Agent 寻址。
- <span id="kwargs"></span>`**kwargs: Any`：转发给基类的其他关键字参数。

## 基类 {#extends}

[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 属性 {#properties}

- <span id="member-run_inline-0"></span>[`run_inline`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/run_inline)：指示回调管理器内联执行此处理器的回调。类属性的值为 `True`。
- <span id="member-example_id-1"></span>[`example_id`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/example_id)：与根运行关联的参考示例 ID。字符串输入会转成 `UUID`，未指定时为 `None`。
- <span id="member-project_name-2"></span>[`project_name`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/project_name)：显式指定的 LangSmith 项目名。为 `None` 时，目的地可由运行树根据继承的地址、LangSmith 配置或环境确定。
- <span id="member-address-3"></span>[`address`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/address)：用于向特定 LangSmith Agent 发送轨迹的地址。若提供，则在初始化时通过 `ensure_agent()` 规范化；未提供时为 `None`。Agent 寻址为 Beta 功能。
- <span id="member-client-4"></span>[`client`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/client)：发送运行记录和获取运行链接的 LangSmith 客户端。未指定时会取全局缓存客户端。
- <span id="member-tags-5"></span>[`tags`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/tags)：此追踪器附加的标签列表。未提供标签时保留空列表，发送时会与运行已有标签合并。
- <span id="member-latest_run-6"></span>[`latest_run`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/latest_run)：最近持久化的根运行。尚未记录根运行时为 `None`，也是 `get_run_url()` 查询的对象。
- <span id="member-run_has_token_event_map-7"></span>[`run_has_token_event_map`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/run_has_token_event_map)：按运行 ID 的字符串记录是否已经收到 token 事件。每个运行只向轨迹写入第一个此类事件。
- <span id="member-tracing_metadata-8"></span>[`tracing_metadata`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/tracing_metadata)：仅用于追踪的默认元数据。提供映射时在构造中复制为字典；一般只补齐运行中缺少的键，但专用允许列表允许就近覆盖。

## 方法 {#methods}

- <span id="member-copy_with_metadata_defaults-0"></span>[`copy_with_metadata_defaults`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/copy_with_metadata_defaults)：返回一个合并了追踪默认值的新追踪器。
- <span id="member-on_chat_model_start-1"></span>[`on_chat_model_start`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/on_chat_model_start)：为聊天模型运行开始一条轨迹。
- <span id="member-get_run_url-2"></span>[`get_run_url`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/get_run_url)：获取最近一次根运行在 LangSmith 中的 URL。
- <span id="member-wait_for_futures-3"></span>[`wait_for_futures`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/wait_for_futures)：等待该追踪器的待发送任务完成。

## 继承自 `BaseTracer` {#inherited-basetracer}

- <span id="inherited-BaseTracer-on_llm_start-0"></span>[`on_llm_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_start)：文本 LLM 开始运行时触发。
- <span id="inherited-BaseTracer-on_llm_new_token-1"></span>[`on_llm_new_token`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_new_token)：模型产生新的 token 时触发。
- <span id="inherited-BaseTracer-on_retry-2"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retry)：需要重试时触发。
- <span id="inherited-BaseTracer-on_llm_end-3"></span>[`on_llm_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_end)：模型成功结束时触发。
- <span id="inherited-BaseTracer-on_llm_error-4"></span>[`on_llm_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_error)：模型运行出错时触发。
- <span id="inherited-BaseTracer-on_chain_start-5"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_start)：链开始运行时触发。
- <span id="inherited-BaseTracer-on_chain_end-6"></span>[`on_chain_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_end)：链成功结束时触发。
- <span id="inherited-BaseTracer-on_chain_error-7"></span>[`on_chain_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_error)：链发生错误时触发。
- <span id="inherited-BaseTracer-on_tool_start-8"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_tool_start)：工具开始运行时触发。
- <span id="inherited-BaseTracer-on_tool_end-9"></span>[`on_tool_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_tool_end)：工具成功结束时触发。
- <span id="inherited-BaseTracer-on_tool_error-10"></span>[`on_tool_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_tool_error)：工具发生错误时触发。
- <span id="inherited-BaseTracer-on_retriever_start-11"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_start)：检索器开始运行时触发。
- <span id="inherited-BaseTracer-on_retriever_error-12"></span>[`on_retriever_error`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_error)：检索器发生错误时触发。
- <span id="inherited-BaseTracer-on_retriever_end-13"></span>[`on_retriever_end`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_end)：检索器返回结果时触发。

## 继承自 `BaseCallbackHandler` {#inherited-basecallbackhandler}

- <span id="inherited-BaseCallbackHandler-raise_error-0"></span>[`raise_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/raise_error)：是否向调用方传播回调异常。
- <span id="inherited-BaseCallbackHandler-ignore_llm-1"></span>[`ignore_llm`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_llm)：是否忽略 LLM 事件。
- <span id="inherited-BaseCallbackHandler-ignore_retry-2"></span>[`ignore_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retry)：是否忽略重试事件。
- <span id="inherited-BaseCallbackHandler-ignore_chain-3"></span>[`ignore_chain`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chain)：是否忽略链事件。
- <span id="inherited-BaseCallbackHandler-ignore_agent-4"></span>[`ignore_agent`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_agent)：是否忽略智能体事件。
- <span id="inherited-BaseCallbackHandler-ignore_retriever-5"></span>[`ignore_retriever`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retriever)：是否忽略检索器事件。
- <span id="inherited-BaseCallbackHandler-ignore_chat_model-6"></span>[`ignore_chat_model`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chat_model)：是否忽略聊天模型事件。
- <span id="inherited-BaseCallbackHandler-ignore_custom_event-7"></span>[`ignore_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_custom_event)：是否忽略自定义事件。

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
- <span id="inherited-CallbackManagerMixin-on_retriever_start-1"></span>[`on_retriever_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)：检索器开始运行时触发。
- <span id="inherited-CallbackManagerMixin-on_chain_start-2"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chain_start)：链开始运行时触发。
- <span id="inherited-CallbackManagerMixin-on_tool_start-3"></span>[`on_tool_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)：工具开始运行时触发。

## 继承自 `RunManagerMixin` {#inherited-runmanagermixin}

- <span id="inherited-RunManagerMixin-on_text-0"></span>[`on_text`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_text)：收到文本时触发。
- <span id="inherited-RunManagerMixin-on_retry-1"></span>[`on_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)：需要重试时触发。
- <span id="inherited-RunManagerMixin-on_custom_event-2"></span>[`on_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)：收到应用派发的自定义事件时触发。

## 相关文档 {#related-docs}

- [使用 LangSmith 观测 LangGraph](https://docs.langchain.com/oss/python/langgraph/observability)
