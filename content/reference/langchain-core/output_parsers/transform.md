---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/transform"
title: "transform"
kind: "module"
descriptionZh: "可处理流式输入的输出解析器基类。"
qualifiedName: "langchain_core.output_parsers.transform"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/transform.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

可处理流式输入的输出解析器基类。

## 属性 {#properties}

- <span id="member-T-0"></span>[`T`](https://reference.langchain.com/python/langchain-core/output_parsers/base/T)

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。

## 类 {#classes}

- <span id="member-BaseMessage-0"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息抽象基类。
- <span id="member-BaseMessageChunk-1"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)：可与其他消息片段拼接的消息片段。
- <span id="member-BaseOutputParser-2"></span>[`BaseOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser)：用于解析大语言模型调用输出的基类。
- <span id="member-ChatGeneration-3"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：单条聊天生成结果。
- <span id="member-ChatGenerationChunk-4"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：`ChatGeneration` 片段。
- <span id="member-Generation-5"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：单条文本生成结果。
- <span id="member-GenerationChunk-6"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：可与其他 `Generation` 片段拼接的 `GenerationChunk`。
- <span id="member-RunnableConfig-7"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：`Runnable` 的配置。
- <span id="member-BaseTransformOutputParser-8"></span>[`BaseTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseTransformOutputParser)：可处理流式输入的输出解析器基类。
- <span id="member-BaseCumulativeTransformOutputParser-9"></span>[`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseCumulativeTransformOutputParser)：可处理流式输入的输出解析器基类。
