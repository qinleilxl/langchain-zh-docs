---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream"
title: "event_stream"
qualifiedName: "langchain_core.tracers.event_stream"
descriptionZh: "为流式事件 API 提供支持的内部追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为流式事件 API 提供支持的内部追踪器。

供 `Runnable.astream_events()` 使用，记录运行状态并将标准事件或自定义事件发送到内存流。

## 属性 {#properties}

- <span id="member-Input-0"></span>[`Input`](https://reference.langchain.com/python/langchain-core/runnables/utils/Input)：Runnable 输入的泛型类型变量。
- <span id="member-Output-1"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)：Runnable 输出的泛型类型变量。
- <span id="member-logger-2"></span>[`logger`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/logger)：流式事件模块的 Python 日志记录器。
- <span id="member-T-3"></span>[`T`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/T)：表示同步或异步输出迭代器产出值类型的类型变量。

## 函数 {#functions}

- <span id="member-ensure_config-0"></span>[`ensure_config`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：补齐 Runnable 配置的默认字段。
- <span id="member-uuid7-1"></span>[`uuid7`](https://reference.langchain.com/python/langchain-core/utils/uuid/uuid7)：生成 UUIDv7。

## 类 {#classes}

- <span id="member-AsyncCallbackHandler-0"></span>[`AsyncCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler)：异步回调处理器的基类。
- <span id="member-BaseCallbackManager-1"></span>[`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)：回调管理器的基类。
- <span id="member-AIMessageChunk-2"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)：AI 消息的流式分块。
- <span id="member-BaseMessage-3"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的基类。
- <span id="member-BaseMessageChunk-4"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)：消息分块的基类。
- <span id="member-ChatGenerationChunk-5"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型的一段流式生成结果。
- <span id="member-GenerationChunk-6"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：模型的一段流式文本生成结果。
- <span id="member-LLMResult-7"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：模型生成结果的批量容器。
- <span id="member-CustomStreamEvent-8"></span>[`CustomStreamEvent`](https://reference.langchain.com/python/langchain-core/runnables/schema/CustomStreamEvent)：由应用派发的自定义流式事件。
- <span id="member-EventData-9"></span>[`EventData`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData)：流式事件携带的数据。
- <span id="member-StandardStreamEvent-10"></span>[`StandardStreamEvent`](https://reference.langchain.com/python/langchain-core/runnables/schema/StandardStreamEvent)：Runnable 产生的标准流式事件。
- <span id="member-LogStreamCallbackHandler-11"></span>[`LogStreamCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler)：将运行日志以补丁形式写入流的追踪器。
- <span id="member-RunLog-12"></span>[`RunLog`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLog)：包含运行状态的日志。
- <span id="member-aclosing-13"></span>[`aclosing`](https://reference.langchain.com/python/langchain-core/utils/aiter/aclosing)：在退出上下文时关闭异步迭代对象。
- <span id="member-Document-14"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：包含内容及元数据的文档。
- <span id="member-Runnable-15"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批处理或流式执行的组件接口。
- <span id="member-RunnableConfig-16"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：配置 Runnable 执行的字典类型。
- <span id="member-LogEntry-17"></span>[`LogEntry`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry)：运行日志中的一条子运行记录。
- <span id="member-RunInfo-18"></span>[`RunInfo`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo)：记录运行信息及其元数据的字典类型。

## 类型别名 {#type-aliases}

- <span id="member-StreamEvent-0"></span>[`StreamEvent`](https://reference.langchain.com/python/langchain-core/runnables/schema/StreamEvent)：标准或自定义流式事件的联合类型。

## 相关接口：Runnable {#runnable-preview}

可在 `Runnable` 的完整参考中查看方法、组合与调试说明及其原始示例：

- <span id="key-methods"></span>[常用方法](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#key-methods)
- <span id="composition"></span>[组合](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#composition)
- <span id="standard-methods"></span>[调整行为](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#standard-methods)
- <span id="debugging-and-tracing"></span>[调试和追踪](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#debugging-and-tracing)
