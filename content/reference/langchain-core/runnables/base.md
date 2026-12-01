---
source: https://reference.langchain.com/python/langchain-core/runnables/base
title: base
kind: module
descriptionZh: 提供 `Runnable` 对象的基础类和辅助工具。
qualifiedName: langchain_core.runnables.base
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提供 `Runnable` 对象的基础类和辅助工具。

## 属性 {#properties}

- <span id="member-Input-0"></span>[`Input`](https://reference.langchain.com/python/langchain-core/runnables/utils/Input)
- <span id="member-Output-1"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)
- <span id="member-atee-2"></span>[`atee`](https://reference.langchain.com/python/langchain-core/utils/aiter/atee)
- <span id="member-safetee-3"></span>[`safetee`](https://reference.langchain.com/python/langchain-core/utils/iter/safetee)
- <span id="member-Run-4"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)
- <span id="member-Other-5"></span>[`Other`](https://reference.langchain.com/python/langchain-core/runnables/base/Other)
- <span id="member-RunnableMap-6"></span>[`RunnableMap`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableMap)

## 函数 {#functions}

- <span id="member-warn_deprecated-0"></span>[`warn_deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/warn_deprecated)：以标准格式发出弃用警告。
- <span id="member-acall_func_with_variable_args-1"></span>[`acall_func_with_variable_args`](https://reference.langchain.com/python/langchain-core/runnables/config/acall_func_with_variable_args)：异步调用可接收 `run_manager`、`config` 或两者的函数。
- <span id="member-call_func_with_variable_args-2"></span>[`call_func_with_variable_args`](https://reference.langchain.com/python/langchain-core/runnables/config/call_func_with_variable_args)：调用可接收 `run_manager`、`config` 或两者的函数。
- <span id="member-ensure_config-3"></span>[`ensure_config`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：将配置规范化为字典，并补上默认值。
- <span id="member-get_async_callback_manager_for_config-4"></span>[`get_async_callback_manager_for_config`](https://reference.langchain.com/python/langchain-core/runnables/config/get_async_callback_manager_for_config)：获取配置对应的异步回调管理器。
- <span id="member-get_callback_manager_for_config-5"></span>[`get_callback_manager_for_config`](https://reference.langchain.com/python/langchain-core/runnables/config/get_callback_manager_for_config)：获取配置对应的回调管理器。
- <span id="member-get_config_list-6"></span>[`get_config_list`](https://reference.langchain.com/python/langchain-core/runnables/config/get_config_list)：由单份配置或配置列表得到配置列表。
- <span id="member-get_executor_for_config-7"></span>[`get_executor_for_config`](https://reference.langchain.com/python/langchain-core/runnables/config/get_executor_for_config)：获取配置对应的执行器。
- <span id="member-merge_configs-8"></span>[`merge_configs`](https://reference.langchain.com/python/langchain-core/runnables/config/merge_configs)：将多份配置合并为一份配置。
- <span id="member-patch_config-9"></span>[`patch_config`](https://reference.langchain.com/python/langchain-core/runnables/config/patch_config)：使用新值更新配置。
- <span id="member-run_in_executor-10"></span>[`run_in_executor`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。
- <span id="member-set_config_context-11"></span>[`set_config_context`](https://reference.langchain.com/python/langchain-core/runnables/config/set_config_context)：设置子级 Runnable 的配置和追踪上下文。
- <span id="member-accepts_config-12"></span>[`accepts_config`](https://reference.langchain.com/python/langchain-core/runnables/utils/accepts_config)：检查可调用对象是否接收名为 `config` 的参数。
- <span id="member-accepts_run_manager-13"></span>[`accepts_run_manager`](https://reference.langchain.com/python/langchain-core/runnables/utils/accepts_run_manager)：检查可调用对象是否接收名为 `run_manager` 的参数。
- <span id="member-coro_with_context-14"></span>[`coro_with_context`](https://reference.langchain.com/python/langchain-core/runnables/utils/coro_with_context)：使用指定上下文等待协程执行。
- <span id="member-gated_coro-15"></span>[`gated_coro`](https://reference.langchain.com/python/langchain-core/runnables/utils/gated_coro)：使用信号量控制协程的运行。
- <span id="member-gather_with_concurrency-16"></span>[`gather_with_concurrency`](https://reference.langchain.com/python/langchain-core/runnables/utils/gather_with_concurrency)：等待一组协程，并限制同时运行的协程数量。
- <span id="member-get_function_first_arg_dict_keys-17"></span>[`get_function_first_arg_dict_keys`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_function_first_arg_dict_keys)：如果函数的第一个参数按字典使用，获取访问到的键。
- <span id="member-get_function_nonlocals-18"></span>[`get_function_nonlocals`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_function_nonlocals)：获取函数所访问的非局部变量。
- <span id="member-get_lambda_source-19"></span>[`get_lambda_source`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_lambda_source)：获取 lambda 函数的源代码。
- <span id="member-get_unique_config_specs-20"></span>[`get_unique_config_specs`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_unique_config_specs)：对一组配置字段规范进行去重。
- <span id="member-indent_lines_after_first-21"></span>[`indent_lines_after_first`](https://reference.langchain.com/python/langchain-core/runnables/utils/indent_lines_after_first)：缩进除第一行以外的各行文本。
- <span id="member-is_async_callable-22"></span>[`is_async_callable`](https://reference.langchain.com/python/langchain-core/runnables/utils/is_async_callable)：检查函数是否为异步可调用对象。
- <span id="member-is_async_generator-23"></span>[`is_async_generator`](https://reference.langchain.com/python/langchain-core/runnables/utils/is_async_generator)：检查函数是否为异步生成器函数。
- <span id="member-create_model_v2-24"></span>[`create_model_v2`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model_v2)：使用指定的字段定义创建 Pydantic 模型。
- <span id="member-get_fields-25"></span>[`get_fields`](https://reference.langchain.com/python/langchain-core/utils/pydantic/get_fields)：返回 Pydantic 模型的字段名称。
- <span id="member-model_json_schema-26"></span>[`model_json_schema`](https://reference.langchain.com/python/langchain-core/utils/pydantic/model_json_schema)：返回 Pydantic 模型类的 JSON Schema，兼容两个主版本。
- <span id="member-coerce_to_runnable-27"></span>[`coerce_to_runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/coerce_to_runnable)：将类似 `Runnable` 的对象转换为 `Runnable`。
- <span id="member-chain-28"></span>[`chain`](https://reference.langchain.com/python/langchain-core/runnables/base/chain)：用装饰器将函数转换成 `Runnable`。

## 类 {#classes}

- <span id="member-AsyncCallbackManager-0"></span>[`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)：处理 LangChain 回调的异步回调管理器。
- <span id="member-CallbackManager-1"></span>[`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)：LangChain 的回调管理器。
- <span id="member-Serializable-2"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：支持序列化的基础类。
- <span id="member-SerializedConstructor-3"></span>[`SerializedConstructor`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedConstructor)：序列化后的构造信息。
- <span id="member-SerializedNotImplemented-4"></span>[`SerializedNotImplemented`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedNotImplemented)：表示不支持序列化的结果。
- <span id="member-AIMessageChunk-5"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)：流式输出时生成的 AI 消息片段。
- <span id="member-RunnableConfig-6"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：用于运行 `Runnable` 的配置。
- <span id="member-AddableDict-7"></span>[`AddableDict`](https://reference.langchain.com/python/langchain-core/runnables/utils/AddableDict)：可以与另一个字典相加的字典。
- <span id="member-ConfigurableField-8"></span>[`ConfigurableField`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField)：用户可以设置的可配置字段。
- <span id="member-ConfigurableFieldSpec-9"></span>[`ConfigurableFieldSpec`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec)：描述用户可配置字段的规范。
- <span id="member-LogStreamCallbackHandler-10"></span>[`LogStreamCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler)：将运行日志写入输出流的追踪器。
- <span id="member-AsyncRootListenersTracer-11"></span>[`AsyncRootListenersTracer`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncRootListenersTracer)：在运行开始、结束或出错时调用监听器的异步追踪器。
- <span id="member-RootListenersTracer-12"></span>[`RootListenersTracer`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/RootListenersTracer)：在运行开始、结束或出错时调用监听器的追踪器。
- <span id="member-aclosing-13"></span>[`aclosing`](https://reference.langchain.com/python/langchain-core/utils/aiter/aclosing)：用于包装带有 `aclose()` 方法的 `AsyncGenerator` 的异步上下文管理器。
- <span id="member-AsyncCallbackManagerForChainRun-14"></span>[`AsyncCallbackManagerForChainRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainRun)：用于追踪链运行的异步回调管理器。
- <span id="member-CallbackManagerForChainRun-15"></span>[`CallbackManagerForChainRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainRun)：用于追踪链运行的回调管理器。
- <span id="member-BasePromptTemplate-16"></span>[`BasePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate)：所有提示模板的基类，用于返回一条提示。
- <span id="member-RunnableWithFallbacksT-17"></span>[`RunnableWithFallbacksT`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks)：可在运行失败时尝试其他 `Runnable` 的可运行组件。
- <span id="member-Graph-18"></span>[`Graph`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph)：由节点和边组成的图结构。
- <span id="member-ExponentialJitterParams-19"></span>[`ExponentialJitterParams`](https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams)：用于配置 `tenacity.wait_exponential_jitter` 的参数。
- <span id="member-BaseTool-20"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)：所有 LangChain 工具的基础类。
- <span id="member-RunLog-21"></span>[`RunLog`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLog)：保存一次运行的日志。
- <span id="member-RunLogPatch-22"></span>[`RunLogPatch`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch)：对运行日志应用的补丁。
- <span id="member-Runnable-23"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可以调用、批量运行、流式输出、转换或组合的工作单元。
- <span id="member-RunnableSerializable-24"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可以序列化为 JSON 的可运行组件。
- <span id="member-RunnableSequence-25"></span>[`RunnableSequence`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence)：由多个 `Runnable` 构成的序列，上一步的输出作为下一步的输入。
- <span id="member-RunnableParallel-26"></span>[`RunnableParallel`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel)：并发执行映射中的多个 `Runnable` 的可运行组件。
- <span id="member-RunnableGenerator-27"></span>[`RunnableGenerator`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator)：运行生成器函数的可运行组件。
- <span id="member-RunnableLambda-28"></span>[`RunnableLambda`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda)：`RunnableLambda` 将 Python 可调用对象转换为 `Runnable`。
- <span id="member-RunnableEachBase-29"></span>[`RunnableEachBase`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase)：实现逐项运行逻辑的 `RunnableEachBase` 基类。
- <span id="member-RunnableEach-30"></span>[`RunnableEach`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach)：对一组输入逐项应用所绑定组件的 `RunnableEach` 类。
- <span id="member-RunnableBindingBase-31"></span>[`RunnableBindingBase`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase)：将调用连同一组 `**kwargs` 委托给另一个 `Runnable` 的可运行组件。
- <span id="member-RunnableBinding-32"></span>[`RunnableBinding`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding)：为 `Runnable` 包装额外功能。

## 类型别名 {#type-aliases}

- <span id="member-AnyConfigurableField-0"></span>[`AnyConfigurableField`](https://reference.langchain.com/python/langchain-core/runnables/utils/AnyConfigurableField)
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
- <span id="member-StreamEvent-2"></span>[`StreamEvent`](https://reference.langchain.com/python/langchain-core/runnables/schema/StreamEvent)
- <span id="member-AsyncListener-3"></span>[`AsyncListener`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncListener)
- <span id="member-RunnableLike-4"></span>[`RunnableLike`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLike)

## 子模块 {#modules}

- <span id="member-beta_decorator-0"></span>[`beta_decorator`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator)：用于将 LangChain API 标记为测试版的辅助函数。
