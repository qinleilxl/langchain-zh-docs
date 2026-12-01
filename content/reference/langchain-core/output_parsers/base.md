---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base"
title: "base"
kind: "module"
descriptionZh: "语言模型输出解析器的基础接口。"
qualifiedName: "langchain_core.output_parsers.base"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

语言模型输出解析器的基础接口。

## 属性 {#properties}

- <span id="member-AnyMessage-0"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)：表示任意已定义的 `Message` 或 `MessageChunk` 类型。
- <span id="member-T-1"></span>[`T`](https://reference.langchain.com/python/langchain-core/output_parsers/base/T)
- <span id="member-OutputParserLike-2"></span>[`OutputParserLike: Runnable[LanguageModelOutput, T]`](https://reference.langchain.com/python/langchain-core/output_parsers/base/OutputParserLike)

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-run_in_executor-1"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。

## 类 {#classes}

- <span id="member-BaseMessage-0"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息抽象基类。
- <span id="member-ChatGeneration-1"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：单条聊天生成结果。
- <span id="member-Generation-2"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：单条文本生成结果。
- <span id="member-Runnable-3"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批量执行、流式运行、转换和组合的工作单元。
- <span id="member-RunnableConfig-4"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：`Runnable` 的配置。
- <span id="member-RunnableSerializable-5"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可序列化为 JSON 的 `Runnable`。
- <span id="member-PromptValue-6"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：适用于所有语言模型输入的抽象基类。
- <span id="member-BaseLLMOutputParser-7"></span>[`BaseLLMOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser)：用于解析模型输出的抽象基类。
- <span id="member-BaseGenerationOutputParser-8"></span>[`BaseGenerationOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseGenerationOutputParser)：用于解析大语言模型调用输出的基类。
- <span id="member-BaseOutputParser-9"></span>[`BaseOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser)：用于解析大语言模型调用输出的基类。

## 类型别名 {#type-aliases}

- <span id="member-LanguageModelOutput-0"></span>[`LanguageModelOutput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelOutput)：语言模型的输出。
