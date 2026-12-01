---
source: https://reference.langchain.com/python/langchain-core/language_models/llms
title: llms
kind: module
descriptionZh: 传统大型语言模型（LLM）应实现的基础接口。
qualifiedName: langchain_core.language_models.llms
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

传统大型语言模型（LLM）应实现的基础接口。

这些通常是较早的模型；新模型一般采用聊天模型接口。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/language_models/llms/logger)

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-suppress_langchain_deprecation_warning-1"></span>[`suppress_langchain_deprecation_warning()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/suppress_langchain_deprecation_warning)：用于抑制 `LangChainDeprecationWarning` 的上下文管理器。
- <span id="member-get_llm_cache-2"></span>[`get_llm_cache()`](https://reference.langchain.com/python/langchain-core/globals/get_llm_cache)：获取全局设置 `llm_cache` 的值。
- <span id="member-dumpd-3"></span>[`dumpd()`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：返回此对象的字典表示。
- <span id="member-convert_to_messages-4"></span>[`convert_to_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_messages)：将一组消息转换为消息对象列表。
- <span id="member-ensure_config-5"></span>[`ensure_config()`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：确保配置是包含所有键的字典。
- <span id="member-get_config_list-6"></span>[`get_config_list()`](https://reference.langchain.com/python/langchain-core/runnables/config/get_config_list)：从单个配置或配置列表生成配置列表。
- <span id="member-run_in_executor-7"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。
- <span id="member-create_base_retry_decorator-8"></span>[`create_base_retry_decorator()`](https://reference.langchain.com/python/langchain-core/language_models/llms/create_base_retry_decorator)：为给定 LLM 和一组错误类型创建重试装饰器。
- <span id="member-get_prompts-9"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/language_models/llms/get_prompts)：获取已缓存的提示。
- <span id="member-aget_prompts-10"></span>[`aget_prompts()`](https://reference.langchain.com/python/langchain-core/language_models/llms/aget_prompts)：获取已缓存的提示。此为异步版本。
- <span id="member-update_cache-11"></span>[`update_cache()`](https://reference.langchain.com/python/langchain-core/language_models/llms/update_cache)：更新缓存并获取 LLM 输出。
- <span id="member-aupdate_cache-12"></span>[`aupdate_cache()`](https://reference.langchain.com/python/langchain-core/language_models/llms/aupdate_cache)：更新缓存并获取 LLM 输出。此为异步版本。

## 类 {#classes}

- <span id="member-BaseCache-0"></span>[`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache)：用于 LLM 和聊天模型的缓存层接口。
- <span id="member-AsyncCallbackManager-1"></span>[`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)：处理 LangChain 回调的异步回调管理器。
- <span id="member-AsyncCallbackManagerForLLMRun-2"></span>[`AsyncCallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForLLMRun)：用于 LLM 运行的异步回调管理器。
- <span id="member-BaseCallbackManager-3"></span>[`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)：基础回调管理器。
- <span id="member-CallbackManager-4"></span>[`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)：LangChain 的回调管理器。
- <span id="member-CallbackManagerForLLMRun-5"></span>[`CallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForLLMRun)：用于 LLM 运行的回调管理器。
- <span id="member-BaseLanguageModel-6"></span>[`BaseLanguageModel`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel)：用于与语言模型交互的抽象基类。
- <span id="member-LangSmithParams-7"></span>[`LangSmithParams`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams)：用于跟踪的 LangSmith 参数。
- <span id="member-Generation-8"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：一条文本生成输出。
- <span id="member-GenerationChunk-9"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：可与其他 `Generation` 分块拼接的 `GenerationChunk`。
- <span id="member-LLMResult-10"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：保存一次 LLM 调用结果的容器。
- <span id="member-RunInfo-11"></span>[`RunInfo`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo)：运行信息。
- <span id="member-ChatPromptValue-12"></span>[`ChatPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue)：聊天提示值。
- <span id="member-PromptValue-13"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：所有语言模型输入的抽象基类。
- <span id="member-StringPromptValue-14"></span>[`StringPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue)：字符串提示值。
- <span id="member-RunnableConfig-15"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：`Runnable` 的配置。
- <span id="member-BaseLLM-16"></span>[`BaseLLM`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM)：LLM 的基础抽象接口。
- <span id="member-LLM-17"></span>[`LLM`](https://reference.langchain.com/python/langchain-core/language_models/llms/LLM)：实现自定义 LLM 的简明接口。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks: list[BaseCallbackHandler] | BaseCallbackManager | None`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)
- <span id="member-LanguageModelInput-1"></span>[`LanguageModelInput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelInput)：语言模型可接受的输入类型。
