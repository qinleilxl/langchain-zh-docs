---
source: https://reference.langchain.com/python/langchain-core/language_models/base
title: base
kind: module
descriptionZh: 语言模型的基础类。
qualifiedName: langchain_core.language_models.base
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

语言模型的基础类。

## 属性 {#properties}

- <span id="member-AnyMessage-0"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)：表示任意一种已定义的 `Message` 或 `MessageChunk` 的类型。
- <span id="member-LanguageModelLike-1"></span>[`LanguageModelLike: Runnable[LanguageModelInput, LanguageModelOutput]`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelLike)：语言模型的输入和输出接口。
- <span id="member-LanguageModelOutputVar-2"></span>[`LanguageModelOutputVar`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelOutputVar)：用于表示语言模型输出的类型变量。

## 函数 {#functions}

- <span id="member-get_verbose-0"></span>[`get_verbose()`](https://reference.langchain.com/python/langchain-core/globals/get_verbose)：获取全局设置 `verbose` 的值。
- <span id="member-get_buffer_string-1"></span>[`get_buffer_string()`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)：将一组消息转为字符串，并拼接为一个字符串。
- <span id="member-get_tokenizer-2"></span>[`get_tokenizer()`](https://reference.langchain.com/python/langchain-core/language_models/base/get_tokenizer)：获取 GPT-2 分词器实例。

## 类 {#classes}

- <span id="member-BaseCache-0"></span>[`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache)：用于 LLM 和聊天模型的缓存层接口。
- <span id="member-AIMessage-1"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：由 AI 生成的消息。
- <span id="member-BaseMessage-2"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。
- <span id="member-ChatPromptValueConcrete-3"></span>[`ChatPromptValueConcrete`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValueConcrete)：显式列出可接受的消息类型的聊天提示值。
- <span id="member-PromptValue-4"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：所有语言模型输入的抽象基类。
- <span id="member-StringPromptValue-5"></span>[`StringPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue)：字符串提示值。
- <span id="member-Runnable-6"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批处理、流式处理、转换和组合的工作单元。
- <span id="member-RunnableSerializable-7"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可以序列化为 JSON 的 `Runnable`。
- <span id="member-LLMResult-8"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：保存一次 LLM 调用结果的容器。
- <span id="member-LangSmithParams-9"></span>[`LangSmithParams`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams)：用于跟踪的 LangSmith 参数。
- <span id="member-BaseLanguageModel-10"></span>[`BaseLanguageModel`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel)：用于与语言模型交互的抽象基类。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks: list[BaseCallbackHandler] | BaseCallbackManager | None`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)
- <span id="member-MessageLikeRepresentation-1"></span>[`MessageLikeRepresentation`](https://reference.langchain.com/python/langchain-core/messages/utils/MessageLikeRepresentation)：表示消息所有可用表示形式的类型。
- <span id="member-LanguageModelInput-2"></span>[`LanguageModelInput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelInput)：语言模型可接受的输入类型。
- <span id="member-LanguageModelOutput-3"></span>[`LanguageModelOutput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelOutput)：语言模型可返回的输出类型。
