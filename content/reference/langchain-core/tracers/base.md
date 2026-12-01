---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/base"
title: "base"
qualifiedName: "langchain_core.tracers.base"
descriptionZh: "追踪运行所用的基础接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

追踪运行所用的基础接口。

包含处理同步和异步回调的基类。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain-core/tracers/base/logger)：基础追踪器模块的 Python 日志记录器。

## 类 {#classes}

- <span id="member-AsyncCallbackHandler-0"></span>[`AsyncCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler)：异步回调处理器的基类。
- <span id="member-BaseCallbackHandler-1"></span>[`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)：同步回调处理器基类。
- <span id="member-TracerException-2"></span>[`TracerException`](https://reference.langchain.com/python/langchain-core/exceptions/TracerException)：追踪器发生错误时抛出的异常。
- <span id="member-Document-3"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：包含内容及元数据的文档。
- <span id="member-BaseMessage-4"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的基类。
- <span id="member-ChatGenerationChunk-5"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型的一段流式生成结果。
- <span id="member-GenerationChunk-6"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：模型的一段流式文本生成结果。
- <span id="member-LLMResult-7"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：模型生成结果的批量容器。
- <span id="member-BaseTracer-8"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：同步追踪器的基础接口。
- <span id="member-AsyncBaseTracer-9"></span>[`AsyncBaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer)：异步追踪器的基础接口。
