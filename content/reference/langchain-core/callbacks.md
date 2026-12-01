---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/callbacks"
title: "callbacks"
qualifiedName: "langchain_core.callbacks"
descriptionZh: "通过回调处理器可以监听 LangChain 中的事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

通过回调处理器可以监听 LangChain 中的事件。

## 类 {#section-classes}

- [`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)：回调处理器的基类。
- [`AsyncCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler)：异步回调处理器的基类。
- [`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)：回调管理器的基类。
- [`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)：LangChain 的同步回调管理器。
- [`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)：处理 LangChain 回调的异步回调管理器。
- [`UsageMetadataCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/usage/UsageMetadataCallbackHandler)：跟踪 `AIMessage.usage_metadata` 的回调处理器。

## 函数 {#section-functions}

- [`get_usage_metadata_callback`](https://reference.langchain.com/python/langchain-core/callbacks/usage/get_usage_metadata_callback)：获取用于跟踪用量元数据的回调。

## 模块 {#modules}

- [`base`](https://reference.langchain.com/python/langchain-core/callbacks/base)：LangChain 回调处理器的基础接口。
- [`file`](https://reference.langchain.com/python/langchain-core/callbacks/file)：将回调输出写入文件的处理器。
- [`manager`](https://reference.langchain.com/python/langchain-core/callbacks/manager)：运行管理器。
- [`stdout`](https://reference.langchain.com/python/langchain-core/callbacks/stdout)：将内容写到标准输出的回调处理器。
- [`streaming_stdout`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout)：LLM 生成新词元时，将其流式写到标准输出的回调处理模块。
- [`usage`](https://reference.langchain.com/python/langchain-core/callbacks/usage)：跟踪 `AIMessage.usage_metadata` 的回调处理器。

## 其他符号 {#additional-symbols}

- [`CallbackManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin)：供回调管理器使用的混入类。
- [`Callbacks`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)：用于配置回调的类型别名。可传入处理器列表、回调管理器或 `None`。
- [`ChainManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin)：提供链回调的混入类。
- [`LLMManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin)：提供 LLM 回调的混入类。
- [`RetrieverManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin)：提供 `Retriever` 回调的混入类。
- [`RunManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin)：供运行管理器使用的混入类。
- [`ToolManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin)：提供工具回调的混入类。
- [`FileCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler)：将回调输出写入文件的处理器。
- [`AsyncCallbackManagerForChainGroup`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainGroup)：链组的异步回调管理器。
- [`AsyncCallbackManagerForChainRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainRun)：链运行的异步回调管理器。
- [`AsyncCallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForLLMRun)：LLM 运行的异步回调管理器。
- [`AsyncCallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForRetrieverRun)：检索器运行的异步回调管理器。
- [`AsyncCallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForToolRun)：工具运行的异步回调管理器。
- [`AsyncParentRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncParentRunManager)：异步父级运行管理器。
- [`AsyncRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager)：异步运行管理器。
- [`BaseRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager)：运行管理器的基类。它是与一次具体运行绑定的回调管理器。
- [`CallbackManagerForChainGroup`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup)：链组的同步回调管理器。
- [`CallbackManagerForChainRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainRun)：链运行的同步回调管理器。
- [`CallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForLLMRun)：LLM 运行的同步回调管理器。
- [`CallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForRetrieverRun)：检索器运行的同步回调管理器。
- [`CallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForToolRun)：工具运行的同步回调管理器。
- [`Func`](https://reference.langchain.com/python/langchain-core/callbacks/manager/Func)：约束为可调用对象的类型变量，用于保留 `shielded` 所装饰函数的类型。
- [`ParentRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/ParentRunManager)：同步父级运行管理器。
- [`RunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/RunManager)：同步运行管理器。
- [`T`](https://reference.langchain.com/python/langchain-core/callbacks/manager/T)：以 `CallbackManager` 和 `AsyncCallbackManager` 为约束的类型变量。
- [`adispatch_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/manager/adispatch_custom_event)：向处理器分发自定义事件。
- [`ahandle_event`](https://reference.langchain.com/python/langchain-core/callbacks/manager/ahandle_event)：供 `AsyncCallbackManager` 使用的通用异步事件处理函数。
- [`atrace_as_chain_group`](https://reference.langchain.com/python/langchain-core/callbacks/manager/atrace_as_chain_group)：在上下文管理器内取得链组的异步回调管理器。
- [`dispatch_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/manager/dispatch_custom_event)：分发自定义事件。
- [`handle_event`](https://reference.langchain.com/python/langchain-core/callbacks/manager/handle_event)：供 `CallbackManager` 使用的通用事件处理函数。
- [`logger`](https://reference.langchain.com/python/langchain-core/callbacks/manager/logger)：回调管理器模块的日志记录器，使用当前模块名。
- [`shielded`](https://reference.langchain.com/python/langchain-core/callbacks/manager/shielded)：保护可等待方法，使其不受等待方取消操作的影响。
- [`trace_as_chain_group`](https://reference.langchain.com/python/langchain-core/callbacks/manager/trace_as_chain_group)：在上下文管理器内取得链组的回调管理器。
- [`StdOutCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler)：将内容写到标准输出的回调处理器。
- [`StreamingStdOutCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler)：用于流式输出的回调处理器。
