---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream
title: chat_model_stream
kind: module
descriptionZh: 用于内容块协议事件的逐消息流式对象。
qualifiedName: langchain_core.language_models.chat_model_stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于内容块协议事件的逐消息流式对象。

`ChatModelStream` 是 `BaseChatModel.stream_events(version="v3")` 返回的同步版本；`AsyncChatModelStream` 是 `BaseChatModel.astream_events(version="v3")` 返回的异步版本。

这两个类均公开带有类型信息的投影属性（`.text`、`.reasoning`、`.tool_calls`、`.usage`、`.output`），随协议事件到达不断累积内容。可以迭代投影读取增量，也可以读取至结束以取得累积的最终值。

直接迭代流对象也可获取原始协议事件。流使用可重放缓冲区，支持多个独立消费者。

## 函数 {#functions}

- <span id="member-finalize_tool_call_chunk-0"></span>[`finalize_tool_call_chunk()`](https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/finalize_tool_call_chunk)：将累积的工具调用分块参数解析为最终内容块。

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：由 AI 生成的消息。
- <span id="member-SyncProjection-1"></span>[`SyncProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection)：可同步迭代增量的对象，以拉取方式实现背压。
- <span id="member-SyncTextProjection-2"></span>[`SyncTextProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncTextProjection)：针对字符串优化的同步投影。
- <span id="member-AsyncProjection-3"></span>[`AsyncProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection)：可异步迭代增量的对象，也可等待取得最终值。
- <span id="member-AsyncTextProjection-4"></span>[`AsyncTextProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncTextProjection)：为 `.text` 和 `.reasoning` 提供的字符串专用异步投影。
- <span id="member-ChatModelStream-5"></span>[`ChatModelStream`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream)：针对单次 LLM 响应、按消息提供的同步流式对象。
- <span id="member-AsyncChatModelStream-6"></span>[`AsyncChatModelStream`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream)：针对单次 LLM 响应、按消息提供的异步流式对象。
