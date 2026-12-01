---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager"
title: "manager"
qualifiedName: "langchain_core.callbacks.manager"
descriptionZh: "运行管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

运行管理器。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain-core/callbacks/manager/logger)：回调管理器模块的日志记录器，使用当前模块名。
- <span id="member-Func-2"></span>[`Func`](https://reference.langchain.com/python/langchain-core/callbacks/manager/Func)：约束为可调用对象的类型变量，用于保留 `shielded` 所装饰函数的类型。
- <span id="member-T-3"></span>[`T`](https://reference.langchain.com/python/langchain-core/callbacks/manager/T)：以 `CallbackManager` 和 `AsyncCallbackManager` 为约束的类型变量。

## 函数 {#functions}

- <span id="member-get_debug-0"></span>[`get_debug()`](https://reference.langchain.com/python/langchain-core/globals/get_debug)
- <span id="member-get_buffer_string-1"></span>[`get_buffer_string()`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)：将消息序列转换为字符串，再拼接成一个字符串。
- <span id="member-env_var_is_set-2"></span>[`env_var_is_set()`](https://reference.langchain.com/python/langchain-core/utils/env/env_var_is_set)
- <span id="member-uuid7-3"></span>[`uuid7()`](https://reference.langchain.com/python/langchain-core/utils/uuid/uuid7)
- <span id="member-trace_as_chain_group-4"></span>[`trace_as_chain_group()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/trace_as_chain_group)：在上下文管理器内取得链组的回调管理器。
- <span id="member-atrace_as_chain_group-5"></span>[`atrace_as_chain_group()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/atrace_as_chain_group)：在上下文管理器内取得链组的异步回调管理器。
- <span id="member-shielded-6"></span>[`shielded()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/shielded)：保护可等待方法，使其不受等待方取消操作的影响。
- <span id="member-handle_event-7"></span>[`handle_event()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/handle_event)：供 `CallbackManager` 使用的通用事件处理函数。
- <span id="member-ahandle_event-8"></span>[`ahandle_event()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/ahandle_event)：供 `AsyncCallbackManager` 使用的通用异步事件处理函数。
- <span id="member-adispatch_custom_event-9"></span>[`adispatch_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/adispatch_custom_event)：向处理器分发自定义事件。
- <span id="member-dispatch_custom_event-10"></span>[`dispatch_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/dispatch_custom_event)：分发自定义事件。

## 类 {#classes}

- <span id="member-BaseCallbackHandler-0"></span>[`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)：回调处理器的基类。
- <span id="member-BaseCallbackManager-1"></span>[`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)：回调管理器的基类。
- <span id="member-ChainManagerMixin-2"></span>[`ChainManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin)：提供链回调的混入类。
- <span id="member-LLMManagerMixin-3"></span>[`LLMManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin)：提供 LLM 回调的混入类。
- <span id="member-RetrieverManagerMixin-4"></span>[`RetrieverManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin)：提供 `Retriever` 回调的混入类。
- <span id="member-RunManagerMixin-5"></span>[`RunManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin)：供运行管理器使用的混入类。
- <span id="member-ToolManagerMixin-6"></span>[`ToolManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin)：提供工具回调的混入类。
- <span id="member-StdOutCallbackHandler-7"></span>[`StdOutCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler)：将内容写到标准输出的回调处理器。
- <span id="member-BaseMessage-8"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：聊天模型输入和输出消息的抽象基类。
- <span id="member-AgentAction-9"></span>[`AgentAction`](https://reference.langchain.com/python/langchain-core/agents/AgentAction)
- <span id="member-AgentFinish-10"></span>[`AgentFinish`](https://reference.langchain.com/python/langchain-core/agents/AgentFinish)
- <span id="member-Document-11"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：保存一段文本及其元数据。
- <span id="member-ChatGenerationChunk-12"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)
- <span id="member-GenerationChunk-13"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)
- <span id="member-LLMResult-14"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)
- <span id="member-RunnableConfig-15"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：承载 Runnable 的运行选项、追踪信息和可配置值。
- <span id="member-BaseRunManager-16"></span>[`BaseRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager)：运行管理器的基类。它是与一次具体运行绑定的回调管理器。
- <span id="member-RunManager-17"></span>[`RunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/RunManager)：同步运行管理器。
- <span id="member-ParentRunManager-18"></span>[`ParentRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/ParentRunManager)：同步父级运行管理器。
- <span id="member-AsyncRunManager-19"></span>[`AsyncRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager)：异步运行管理器。
- <span id="member-AsyncParentRunManager-20"></span>[`AsyncParentRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncParentRunManager)：异步父级运行管理器。
- <span id="member-CallbackManagerForLLMRun-21"></span>[`CallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForLLMRun)：LLM 运行的同步回调管理器。
- <span id="member-AsyncCallbackManagerForLLMRun-22"></span>[`AsyncCallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForLLMRun)：LLM 运行的异步回调管理器。
- <span id="member-CallbackManagerForChainRun-23"></span>[`CallbackManagerForChainRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainRun)：链运行的同步回调管理器。
- <span id="member-AsyncCallbackManagerForChainRun-24"></span>[`AsyncCallbackManagerForChainRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainRun)：链运行的异步回调管理器。
- <span id="member-CallbackManagerForToolRun-25"></span>[`CallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForToolRun)：工具运行的同步回调管理器。
- <span id="member-AsyncCallbackManagerForToolRun-26"></span>[`AsyncCallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForToolRun)：工具运行的异步回调管理器。
- <span id="member-CallbackManagerForRetrieverRun-27"></span>[`CallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForRetrieverRun)：检索器运行的同步回调管理器。
- <span id="member-AsyncCallbackManagerForRetrieverRun-28"></span>[`AsyncCallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForRetrieverRun)：检索器运行的异步回调管理器。
- <span id="member-CallbackManager-29"></span>[`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)：LangChain 的同步回调管理器。
- <span id="member-CallbackManagerForChainGroup-30"></span>[`CallbackManagerForChainGroup`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup)：链组的同步回调管理器。
- <span id="member-AsyncCallbackManager-31"></span>[`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)：处理 LangChain 回调的异步回调管理器。
- <span id="member-AsyncCallbackManagerForChainGroup-32"></span>[`AsyncCallbackManagerForChainGroup`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainGroup)：链组的异步回调管理器。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)：用于配置回调的类型别名。可传入处理器列表、回调管理器或 `None`。
