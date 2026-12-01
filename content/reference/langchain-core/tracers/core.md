---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/core"
title: "core"
qualifiedName: "langchain_core.tracers.core"
descriptionZh: "为追踪器提供公共的内部工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/core.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为追踪器提供公共的内部工具。

记录父子关系、排序、输入和输出等运行信息，供基类及根运行监听器使用。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。
- <span id="member-GATEWAY_METADATA_RESPONSE_KEY-1"></span>[`GATEWAY_METADATA_RESPONSE_KEY`](https://reference.langchain.com/python/langchain-core/utils/_gateway/GATEWAY_METADATA_RESPONSE_KEY)：模型响应中保存网关元数据的键。
- <span id="member-logger-2"></span>[`logger`](https://reference.langchain.com/python/langchain-core/tracers/core/logger)：追踪核心模块的 Python 日志记录器，也用于记录找不到父运行的诊断信息。
- <span id="member-SCHEMA_FORMAT_TYPE-3"></span>[`SCHEMA_FORMAT_TYPE`](https://reference.langchain.com/python/langchain-core/tracers/core/SCHEMA_FORMAT_TYPE)：声明两种内部追踪数据格式的类型别名。

## 函数 {#functions}

- <span id="member-dumpd-0"></span>[`dumpd`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：将对象序列化为 Python 字典。

## 类 {#classes}

- <span id="member-TracerException-0"></span>[`TracerException`](https://reference.langchain.com/python/langchain-core/exceptions/TracerException)：追踪器发生错误时抛出的异常。
- <span id="member-Document-1"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：包含内容及元数据的文档。
- <span id="member-BaseMessage-2"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的基类。
- <span id="member-ChatGeneration-3"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：聊天模型的一次生成结果。
- <span id="member-ChatGenerationChunk-4"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型的一段流式生成结果。
- <span id="member-GenerationChunk-5"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：模型的一段流式文本生成结果。
- <span id="member-LLMResult-6"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：模型生成结果的批量容器。
