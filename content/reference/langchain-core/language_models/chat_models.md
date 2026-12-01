---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models
title: chat_models
kind: module
descriptionZh: 面向对话 AI 的聊天模型。
qualifiedName: langchain_core.language_models.chat_models
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

面向对话 AI 的聊天模型。

## 属性 {#properties}

- <span id="member-AnyMessage-0"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)：表示任意一种已定义的 `Message` 或 `MessageChunk` 的类型。
- <span id="member-RunnableMap-1"></span>[`RunnableMap: RunnableParallel`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableMap)
- <span id="member-GATEWAY_METADATA_RESPONSE_KEY-2"></span>[`GATEWAY_METADATA_RESPONSE_KEY: str`](https://reference.langchain.com/python/langchain-core/utils/_gateway/GATEWAY_METADATA_RESPONSE_KEY)
- <span id="member-LC_ID_PREFIX-3"></span>[`LC_ID_PREFIX: str`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_ID_PREFIX)：内部跟踪与回调系统使用的标识符。

## 函数 {#functions}

- <span id="member-beta-0"></span>[`beta()`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：将函数、类或属性标记为测试版的装饰器。
- <span id="member-deprecated-1"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-suppress_langchain_deprecation_warning-2"></span>[`suppress_langchain_deprecation_warning()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/suppress_langchain_deprecation_warning)：用于抑制 `LangChainDeprecationWarning` 的上下文管理器。
- <span id="member-get_llm_cache-3"></span>[`get_llm_cache()`](https://reference.langchain.com/python/langchain-core/globals/get_llm_cache)：获取全局设置 `llm_cache` 的值。
- <span id="member-achunks_to_events-4"></span>[`achunks_to_events()`](https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/achunks_to_events)：用于异步流式处理的 `chunks_to_events` 对应版本。
- <span id="member-amessage_to_events-5"></span>[`amessage_to_events()`](https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/amessage_to_events)：用于异步重放消息事件的 `message_to_events` 对应版本。
- <span id="member-chunks_to_events-6"></span>[`chunks_to_events()`](https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/chunks_to_events)：将 `ChatGenerationChunk` 流转换为协议事件。
- <span id="member-message_to_events-7"></span>[`message_to_events()`](https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/message_to_events)：将已完成的消息重放为一组模拟的生命周期事件。
- <span id="member-dumpd-8"></span>[`dumpd()`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：返回此对象的字典表示。
- <span id="member-dumps-9"></span>[`dumps()`](https://reference.langchain.com/python/langchain-core/load/dump/dumps)：返回对象的 JSON 字符串表示。
- <span id="member-convert_to_messages-10"></span>[`convert_to_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_messages)：将一组消息转换为消息对象列表。
- <span id="member-is_data_content_block-11"></span>[`is_data_content_block()`](https://reference.langchain.com/python/langchain-core/messages/content/is_data_content_block)：检查指定的内容块是不是数据内容块。
- <span id="member-message_chunk_to_message-12"></span>[`message_chunk_to_message()`](https://reference.langchain.com/python/langchain-core/messages/utils/message_chunk_to_message)：将消息分块转换为 `Message`。
- <span id="member-convert_to_openai_image_block-13"></span>[`convert_to_openai_image_block()`](https://reference.langchain.com/python/langchain-core/messages/block_translators/openai/convert_to_openai_image_block)：将 `ImageContentBlock` 转换为 OpenAI Chat Completions 所需的格式。
- <span id="member-merge_chat_generation_chunks-14"></span>[`merge_chat_generation_chunks()`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/merge_chat_generation_chunks)：将多个 `ChatGenerationChunk` 合并成一个 `ChatGenerationChunk`。
- <span id="member-ensure_config-15"></span>[`ensure_config()`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：确保配置是包含所有键的字典。
- <span id="member-run_in_executor-16"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。
- <span id="member-convert_to_json_schema-17"></span>[`convert_to_json_schema()`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_json_schema)：将架构表示转换为 JSON Schema。
- <span id="member-convert_to_openai_tool-18"></span>[`convert_to_openai_tool()`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool)：将类似工具的对象转换为 OpenAI 工具架构。
- <span id="member-is_basemodel_subclass-19"></span>[`is_basemodel_subclass()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_subclass)：检查给定类是否是 Pydantic `BaseModel` 的子类。
- <span id="member-from_env-20"></span>[`from_env()`](https://reference.langchain.com/python/langchain-core/utils/utils/from_env)：创建从环境变量取值的工厂方法。
- <span id="member-generate_from_stream-21"></span>[`generate_from_stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/generate_from_stream)：根据流生成结果。
- <span id="member-agenerate_from_stream-22"></span>[`agenerate_from_stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/agenerate_from_stream)：根据流异步生成结果。

## 类 {#classes}

- <span id="member-BaseCache-0"></span>[`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache)：用于 LLM 和聊天模型的缓存层接口。
- <span id="member-AsyncCallbackManager-1"></span>[`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)：处理 LangChain 回调的异步回调管理器。
- <span id="member-AsyncCallbackManagerForLLMRun-2"></span>[`AsyncCallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForLLMRun)：用于 LLM 运行的异步回调管理器。
- <span id="member-CallbackManager-3"></span>[`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)：LangChain 的回调管理器。
- <span id="member-CallbackManagerForLLMRun-4"></span>[`CallbackManagerForLLMRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForLLMRun)：用于 LLM 运行的回调管理器。
- <span id="member-BaseLanguageModel-5"></span>[`BaseLanguageModel`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel)：用于与语言模型交互的抽象基类。
- <span id="member-LangSmithParams-6"></span>[`LangSmithParams`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams)：用于跟踪的 LangSmith 参数。
- <span id="member-AsyncChatModelStream-7"></span>[`AsyncChatModelStream`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream)：针对单次 LLM 响应、按消息提供的异步流式对象。
- <span id="member-ChatModelStream-8"></span>[`ChatModelStream`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream)：针对单次 LLM 响应、按消息提供的同步流式对象。
- <span id="member-ModelProfile-9"></span>[`ModelProfile`](https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile)：聊天模型的能力说明，可通过 `model.profile` 获取。
- <span id="member-AIMessage-10"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：由 AI 生成的消息。
- <span id="member-AIMessageChunk-11"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)：流式传输时产出的 AI 消息分块。
- <span id="member-BaseMessage-12"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。
- <span id="member-JsonOutputKeyToolsParser-13"></span>[`JsonOutputKeyToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser)：从 OpenAI 响应中解析工具。
- <span id="member-JsonOutputToolsParser-14"></span>[`JsonOutputToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser)：从 OpenAI 响应中解析工具。
- <span id="member-PydanticToolsParser-15"></span>[`PydanticToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser)：从 OpenAI 响应中解析工具。
- <span id="member-ChatGeneration-16"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：一条聊天生成输出。
- <span id="member-ChatGenerationChunk-17"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：`ChatGeneration` 的分块。
- <span id="member-ChatResult-18"></span>[`ChatResult`](https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult)：表示单个提示的一次聊天模型调用结果。
- <span id="member-Generation-19"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：一条文本生成输出。
- <span id="member-LLMResult-20"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：保存一次 LLM 调用结果的容器。
- <span id="member-RunInfo-21"></span>[`RunInfo`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo)：运行信息。
- <span id="member-ChatPromptValue-22"></span>[`ChatPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue)：聊天提示值。
- <span id="member-PromptValue-23"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：所有语言模型输入的抽象基类。
- <span id="member-StringPromptValue-24"></span>[`StringPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue)：字符串提示值。
- <span id="member-BaseRateLimiter-25"></span>[`BaseRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter)：速率限制器的基类。
- <span id="member-RunnableBinding-26"></span>[`RunnableBinding`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding)：包装 `Runnable` 以添加附加功能。
- <span id="member-RunnablePassthrough-27"></span>[`RunnablePassthrough`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough)：原样传递输入，或添加键后再传递的 `Runnable`。
- <span id="member-Runnable-28"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批处理、流式处理、转换和组合的工作单元。
- <span id="member-RunnableConfig-29"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：`Runnable` 的配置。
- <span id="member-BaseTool-30"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)：所有 LangChain 工具的基类。
- <span id="member-BaseChatModel-31"></span>[`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel)：聊天模型的基类。
- <span id="member-SimpleChatModel-32"></span>[`SimpleChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/SimpleChatModel)：供聊天模型继承的简化实现。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks: list[BaseCallbackHandler] | BaseCallbackManager | None`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)
- <span id="member-LanguageModelInput-1"></span>[`LanguageModelInput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelInput)：语言模型可接受的输入类型。
- <span id="member-StreamEvent-2"></span>[`StreamEvent`](https://reference.langchain.com/python/langchain-core/runnables/schema/StreamEvent)

## 子模块 {#modules}

- <span id="member-types-0"></span>[`types`](https://reference.langchain.com/python/langchain-core/messages/content)：用于大型语言模型输入和输出的标准多模态内容块。
